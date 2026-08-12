# FeedApi

All URIs are relative to *https://api.cs2c.app*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**subscribeToBidChanges**](FeedApi.md#subscribetobidchanges) | **GET** /v1/feed/bids | Subscribe to Bid Changes |
| [**subscribeToPriceChanges**](FeedApi.md#subscribetopricechanges) | **GET** /v1/feed/prices | Subscribe to Price Changes |



## subscribeToBidChanges

> any subscribeToBidChanges(providers, itemIds, marketHashNames)

Subscribe to Bid Changes

Server-Sent Events stream of buy-order (bid) changes. Same contract as &#x60;/v1/feed/prices&#x60;: fire-and-forget delivery, provider-cadence granularity, USD minor units. On reconnect, fetch current state from &#x60;/v1/bids&#x60;.

### Example

```ts
import {
  Configuration,
  FeedApi,
} from 'cs2cap';
import type { SubscribeToBidChangesRequest } from 'cs2cap';

async function example() {
  console.log("🚀 Testing cs2cap SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new FeedApi(config);

  const body = {
    // Array<AllProviders> | Providers to stream. Repeatable, e.g. providers=steam&providers=csfloat. Omit to stream all providers. (optional)
    providers: ...,
    // Array<number> | Optional exact catalog item_id filter (repeatable). Prefer this over `market_hash_names` for phased items (Dopplers, Gammas), where one market_hash_name covers every phase but each phase has its own item_id. (optional)
    itemIds: ...,
    // Array<string> | Optional market_hash_name filter (repeatable). For a phased item this matches every phase; use `item_ids` to select one. Combined with `item_ids`, at most 100 values per connection. (optional)
    marketHashNames: ...,
  } satisfies SubscribeToBidChangesRequest;

  try {
    const data = await api.subscribeToBidChanges(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **providers** | `Array<AllProviders>` | Providers to stream. Repeatable, e.g. providers&#x3D;steam&amp;providers&#x3D;csfloat. Omit to stream all providers. | [Optional] |
| **itemIds** | `Array<number>` | Optional exact catalog item_id filter (repeatable). Prefer this over &#x60;market_hash_names&#x60; for phased items (Dopplers, Gammas), where one market_hash_name covers every phase but each phase has its own item_id. | [Optional] |
| **marketHashNames** | `Array<string>` | Optional market_hash_name filter (repeatable). For a phased item this matches every phase; use &#x60;item_ids&#x60; to select one. Combined with &#x60;item_ids&#x60;, at most 100 values per connection. | [Optional] |

### Return type

**any**

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `text/event-stream`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Server-Sent Events stream. Emits a &#x60;ready&#x60; event on connect, then &#x60;prices.changed&#x60;/&#x60;bids.changed&#x60; events with changed items, plus &#x60;: ping&#x60; heartbeat comments roughly every 20 seconds. |  -  |
| **401** | Missing or invalid authentication credentials. |  -  |
| **403** | Authenticated but not permitted to access this resource. |  -  |
| **429** | Rate limit exceeded (burst or monthly quota). |  * Retry-After - Seconds to wait before retrying when present. <br>  * X-RateLimit-Tier - Authenticated caller tier code. <br>  * X-RateLimit-Limit - Request limit for the rate-limit window that was exceeded. <br>  * X-RateLimit-Remaining - Remaining requests in the rate-limit window that was exceeded. <br>  * X-RateLimit-Reset - Seconds until the rate-limit window resets. <br>  |
| **422** | Request validation failed. The detail list contains field-specific validation errors. |  * X-RateLimit-Tier - Authenticated caller tier code when available. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## subscribeToPriceChanges

> any subscribeToPriceChanges(providers, itemIds, marketHashNames)

Subscribe to Price Changes

Server-Sent Events stream of price changes. An event fires when a provider refresh detects added, updated, or removed listings — granularity follows each provider\&#39;s refresh cadence (typically minutes).  Delivery is fire-and-forget: events during a disconnect are not replayed. On reconnect, fetch current state from &#x60;/v1/prices&#x60;, then resume the stream.  Prices are in USD minor units (2550 &#x3D; $25.50).

### Example

```ts
import {
  Configuration,
  FeedApi,
} from 'cs2cap';
import type { SubscribeToPriceChangesRequest } from 'cs2cap';

async function example() {
  console.log("🚀 Testing cs2cap SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new FeedApi(config);

  const body = {
    // Array<AllProviders> | Providers to stream. Repeatable, e.g. providers=steam&providers=csfloat. Omit to stream all providers. (optional)
    providers: ...,
    // Array<number> | Optional exact catalog item_id filter (repeatable). Prefer this over `market_hash_names` for phased items (Dopplers, Gammas), where one market_hash_name covers every phase but each phase has its own item_id. (optional)
    itemIds: ...,
    // Array<string> | Optional market_hash_name filter (repeatable). For a phased item this matches every phase; use `item_ids` to select one. Combined with `item_ids`, at most 100 values per connection. (optional)
    marketHashNames: ...,
  } satisfies SubscribeToPriceChangesRequest;

  try {
    const data = await api.subscribeToPriceChanges(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **providers** | `Array<AllProviders>` | Providers to stream. Repeatable, e.g. providers&#x3D;steam&amp;providers&#x3D;csfloat. Omit to stream all providers. | [Optional] |
| **itemIds** | `Array<number>` | Optional exact catalog item_id filter (repeatable). Prefer this over &#x60;market_hash_names&#x60; for phased items (Dopplers, Gammas), where one market_hash_name covers every phase but each phase has its own item_id. | [Optional] |
| **marketHashNames** | `Array<string>` | Optional market_hash_name filter (repeatable). For a phased item this matches every phase; use &#x60;item_ids&#x60; to select one. Combined with &#x60;item_ids&#x60;, at most 100 values per connection. | [Optional] |

### Return type

**any**

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `text/event-stream`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Server-Sent Events stream. Emits a &#x60;ready&#x60; event on connect, then &#x60;prices.changed&#x60;/&#x60;bids.changed&#x60; events with changed items, plus &#x60;: ping&#x60; heartbeat comments roughly every 20 seconds. |  -  |
| **401** | Missing or invalid authentication credentials. |  -  |
| **403** | Authenticated but not permitted to access this resource. |  -  |
| **429** | Rate limit exceeded (burst or monthly quota). |  * Retry-After - Seconds to wait before retrying when present. <br>  * X-RateLimit-Tier - Authenticated caller tier code. <br>  * X-RateLimit-Limit - Request limit for the rate-limit window that was exceeded. <br>  * X-RateLimit-Remaining - Remaining requests in the rate-limit window that was exceeded. <br>  * X-RateLimit-Reset - Seconds until the rate-limit window resets. <br>  |
| **422** | Request validation failed. The detail list contains field-specific validation errors. |  * X-RateLimit-Tier - Authenticated caller tier code when available. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

