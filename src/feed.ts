/* tslint:disable */
/* eslint-disable */
/**
 * Streaming client for the CS2Cap real-time feeds.
 *
 * The generated `FeedApi` methods read the whole response body before they
 * resolve. A feed response never ends, so calling them directly hangs forever.
 * `FeedStream` wraps those methods, consumes the response incrementally, and
 * yields decoded Server-Sent Events as they arrive.
 *
 * ```typescript
 * import { Configuration, FeedStream } from "cs2cap";
 *
 * const feed = new FeedStream(new Configuration({ accessToken: process.env.CS2C_API_KEY }));
 *
 * for await (const event of feed.streamPrices({ providers: ["steam"], itemIds: [17464] })) {
 *   for (const item of event.items) {
 *     console.log(item.itemId, item.change, item.price);
 *   }
 * }
 * ```
 *
 * This module is maintained by hand in the CS2Cap API repository and injected
 * into the generated SDK at build time; openapi-generator cannot emit
 * streaming clients.
 */

import { Configuration } from './runtime';
import {
    FeedApi,
    SubscribeToBidChangesRequest,
    SubscribeToPriceChangesRequest,
} from './apis/FeedApi';

/**
 * How an item changed: it was newly listed, repriced, or withdrawn.
 */
export type FeedChangeKind = 'added' | 'updated' | 'removed';

/**
 * One item-level change carried by a feed event.
 */
export interface FeedItemChange {
    /** Exact catalog item ID. Unique per phase — key your local state on this. */
    itemId: number;
    /** Full item name. Shared across every phase of a phased item. */
    marketHashName: string | null;
    /** Whether the item was added, updated, or removed. */
    change: FeedChangeKind;
    /** Price in USD minor units (`2550` = `$25.50`). `null` when removed. */
    price: number | null;
    /** Listing count (prices feed) or open buy orders (bids feed). `0` when removed. */
    qty: number | null;
    /** Doppler phase, or `null` for non-phased items. */
    phase: string | null;
}

/**
 * A single decoded event from a feed connection.
 */
export interface FeedEvent {
    /** Event name: `ready`, `prices.changed`, or `bids.changed`. */
    event: string;
    /** Provider the change came from. `null` on the `ready` event. */
    provider: string | null;
    /** When the change was detected, ISO 8601. `null` on the `ready` event. */
    seenAt: string | null;
    /** Item changes in this event. Empty on the `ready` event. */
    items: Array<FeedItemChange>;
    /** Raw decoded payload, for anything the typed fields above do not cover. */
    data: Record<string, any>;
}

function toItemChange(payload: Record<string, any>): FeedItemChange {
    return {
        itemId: payload['item_id'],
        marketHashName: payload['market_hash_name'] ?? null,
        change: payload['change'],
        price: payload['price'] ?? null,
        qty: payload['qty'] ?? null,
        phase: payload['phase'] ?? null,
    };
}

/**
 * Decode one SSE frame. Returns null for frames that carry no event, such as
 * the `: ping` heartbeat comments sent while the stream is idle.
 */
function decodeFrame(frame: string): FeedEvent | null {
    let event: string | null = null;
    const dataLines: Array<string> = [];

    for (const rawLine of frame.split('\n')) {
        const line = rawLine.replace(/\r$/, '');
        if (line === '' || line.startsWith(':')) {
            continue;
        }

        const separator = line.indexOf(':');
        const name = separator === -1 ? line : line.slice(0, separator);
        let value = separator === -1 ? '' : line.slice(separator + 1);
        if (value.startsWith(' ')) {
            value = value.slice(1);
        }

        if (name === 'event') {
            event = value;
        } else if (name === 'data') {
            dataLines.push(value);
        }
    }

    if (event === null || dataLines.length === 0) {
        return null;
    }

    const data = JSON.parse(dataLines.join('\n')) as Record<string, any>;
    const rawItems = Array.isArray(data['items']) ? data['items'] : [];

    return {
        event,
        provider: typeof data['provider'] === 'string' ? data['provider'] : null,
        seenAt: typeof data['seen_at'] === 'string' ? data['seen_at'] : null,
        items: rawItems.map(toItemChange),
        data,
    };
}

async function* decodeEvents(response: Response): AsyncGenerator<FeedEvent, void, void> {
    const body = response.body;
    if (!body) {
        throw new Error('CS2Cap feed: the response body is not readable in this environment.');
    }

    const reader = body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    try {
        while (true) {
            const { value, done } = await reader.read();
            if (done) {
                break;
            }

            buffer += decoder.decode(value, { stream: true });

            let boundary = buffer.indexOf('\n\n');
            while (boundary !== -1) {
                const event = decodeFrame(buffer.slice(0, boundary));
                buffer = buffer.slice(boundary + 2);
                if (event !== null) {
                    yield event;
                }
                boundary = buffer.indexOf('\n\n');
            }
        }
    } finally {
        // Leaving the loop early must close the connection, not leak it.
        try {
            await reader.cancel();
        } catch {
            // The connection is already gone; nothing to release.
        }
    }
}

/**
 * Client for the CS2Cap real-time price and bid feeds.
 *
 * Each stream method opens one Server-Sent Events connection and returns an
 * async iterable of {@link FeedEvent}. Iteration waits for the next event and
 * ends when the server closes the connection; leaving the `for await` loop
 * closes it from your side.
 *
 * The feed has no replay buffer, so a dropped connection means changes may
 * have been missed. Re-fetch current state from `/prices` or `/bids` before
 * reconnecting rather than resuming from the last event seen.
 */
export class FeedStream {
    private readonly api: FeedApi;

    constructor(configuration?: Configuration) {
        this.api = new FeedApi(configuration);
    }

    /**
     * Stream price changes.
     *
     * @param filter Providers and items to subscribe to. Omit to stream every
     * provider. Prefer `itemIds` over `marketHashNames` for phased items, where
     * one name covers every phase. Combined, at most 100 values per connection.
     * @returns `ready` and `prices.changed` events, in arrival order.
     */
    async *streamPrices(
        filter: SubscribeToPriceChangesRequest = {},
        initOverrides?: RequestInit,
    ): AsyncGenerator<FeedEvent, void, void> {
        const { raw } = await this.api.subscribeToPriceChangesRaw(filter, initOverrides);
        yield* decodeEvents(raw);
    }

    /**
     * Stream buy-order (bid) changes. Takes the same filters as {@link streamPrices}.
     *
     * @returns `ready` and `bids.changed` events, in arrival order.
     */
    async *streamBids(
        filter: SubscribeToBidChangesRequest = {},
        initOverrides?: RequestInit,
    ): AsyncGenerator<FeedEvent, void, void> {
        const { raw } = await this.api.subscribeToBidChangesRaw(filter, initOverrides);
        yield* decodeEvents(raw);
    }
}
