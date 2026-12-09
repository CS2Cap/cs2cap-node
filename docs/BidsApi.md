# BidsApi

All URIs are relative to *https://api.cs2c.app*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**batchBidLookup**](BidsApi.md#batchbidlookup) | **POST** /v1/bids/batch | Batch Bid Lookup |
| [**getBidHistory**](BidsApi.md#getbidhistory) | **GET** /v1/bids/history | Get Bid History |
| [**listBids**](BidsApi.md#listbids) | **GET** /v1/bids | List Bids |
| [**streamFullBidsSnapshot**](BidsApi.md#streamfullbidssnapshot) | **POST** /v1/bids | Stream Full Bids Snapshot |



## batchBidLookup

> BatchBidsResponse batchBidLookup(batchBidsRequest)

Batch Bid Lookup

Retrieve current bids (buy orders) for multiple items in a single request.  Maximum 100 items per request. Returns per-item bid quotes from each queried provider.  Prices are in minor units of the requested currency (e.g. USD cents when &#x60;currency&#x3D;USD&#x60;). Divide by 100 for display.

### Example

```ts
import {
  Configuration,
  BidsApi,
} from 'cs2cap';
import type { BatchBidLookupRequest } from 'cs2cap';

async function example() {
  console.log("🚀 Testing cs2cap SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new BidsApi(config);

  const body = {
    // BatchBidsRequest
    batchBidsRequest: ...,
  } satisfies BatchBidLookupRequest;

  try {
    const data = await api.batchBidLookup(body);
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
| **batchBidsRequest** | [BatchBidsRequest](BatchBidsRequest.md) |  | |

### Return type

[**BatchBidsResponse**](BatchBidsResponse.md)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **401** | Missing or invalid authentication credentials. |  -  |
| **403** | Authenticated but not permitted to access this resource. |  -  |
| **429** | Rate limit exceeded (burst or monthly quota). |  * Retry-After - Seconds to wait before retrying when present. <br>  * X-RateLimit-Tier - Authenticated caller tier code. <br>  * X-RateLimit-Limit - Request limit for the rate-limit window that was exceeded. <br>  * X-RateLimit-Remaining - Remaining requests in the rate-limit window that was exceeded. <br>  * X-RateLimit-Reset - Seconds until the rate-limit window resets. <br>  |
| **422** | Request validation failed. The detail list contains field-specific validation errors. |  * X-RateLimit-Tier - Authenticated caller tier code when available. <br>  |
| **400** | Batch size exceeded. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getBidHistory

> BidSnapshotPage getBidHistory(itemId, marketHashName, phase, provider, start, end, currency, limit, cursor)

Get Bid History

Return historical buy-order snapshots.  Parameters: - Filters: &#x60;item_id&#x60;, &#x60;market_hash_name&#x60;, &#x60;phase&#x60;, &#x60;provider&#x60; (singular buy-order provider key). - Time window: &#x60;start&#x60;, &#x60;end&#x60; (ISO 8601). If &#x60;start&#x60; is omitted, the   endpoint defaults to the last 35 days of raw history. - &#x60;currency&#x60;: Quote currency (default &#x60;USD&#x60;). - &#x60;limit&#x60;: Items per page. - &#x60;cursor&#x60;: Opaque cursor from &#x60;next_cursor&#x60; for the next page.  Response: - &#x60;items&#x60;: Historical snapshots ordered newest first. &#x60;highest_bid&#x60; is in minor units.   A snapshot is recorded only when the bid or number of bids changes, so each one applies   until the next. No snapshot is recorded when the last bid is removed; use &#x60;/v1/bids&#x60;   to check whether the item still has one. - &#x60;meta&#x60;: Applied filters and time window. - &#x60;pagination&#x60;: Standardized pagination footer with cursor state.  Requirements: - Valid API key with access to &#x60;/v1/bids/history&#x60;. - &#x60;start&#x60;/&#x60;end&#x60; must be valid ISO 8601 timestamps. - Requested time range must be within the endpoint retention window. - &#x60;limit&#x60; is capped by your tier.

### Example

```ts
import {
  Configuration,
  BidsApi,
} from 'cs2cap';
import type { GetBidHistoryRequest } from 'cs2cap';

async function example() {
  console.log("🚀 Testing cs2cap SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new BidsApi(config);

  const body = {
    // number | Filter by item ID (optional)
    itemId: 56,
    // string | Filter by market hash name (optional)
    marketHashName: marketHashName_example,
    // PhaseName | Filter by phase (e.g., Phase 1, Ruby, Sapphire) (optional)
    phase: ...,
    // BuyOrderProvider | Single buy-order provider key (singular parameter, e.g. provider=csfloat). (optional)
    provider: ...,
    // Date | ISO 8601 timestamp (optional)
    start: 2013-10-20T19:20:30+01:00,
    // Date | ISO 8601 timestamp (optional)
    end: 2013-10-20T19:20:30+01:00,
    // string | Target currency. Any ISO 4217 code supported by `/v1/fx` (see `/v1/fx` for the full list). Invalid codes return a 422 validation error. (optional)
    currency: currency_example,
    // number | Maximum number of results to return. Defaults to the effective tier cap. (optional)
    limit: 56,
    // string | Pagination cursor. Use `next_cursor` from the previous response to fetch the next page. (optional)
    cursor: cursor_example,
  } satisfies GetBidHistoryRequest;

  try {
    const data = await api.getBidHistory(body);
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
| **itemId** | `number` | Filter by item ID | [Optional] [Defaults to `undefined`] |
| **marketHashName** | `string` | Filter by market hash name | [Optional] [Defaults to `undefined`] |
| **phase** | `PhaseName` | Filter by phase (e.g., Phase 1, Ruby, Sapphire) | [Optional] [Defaults to `undefined`] [Enum: Phase 1, Phase 2, Phase 3, Phase 4, Sapphire, Ruby, Black Pearl, Emerald] |
| **provider** | `BuyOrderProvider` | Single buy-order provider key (singular parameter, e.g. provider&#x3D;csfloat). | [Optional] [Defaults to `undefined`] [Enum: buff163, buffmarket, c5, csfloat, dmarket, dupefi, ecosteam, marketcsgo, steam, waxpeer, whitemarket, youpin] |
| **start** | `Date` | ISO 8601 timestamp | [Optional] [Defaults to `undefined`] |
| **end** | `Date` | ISO 8601 timestamp | [Optional] [Defaults to `undefined`] |
| **currency** | `string` | Target currency. Any ISO 4217 code supported by &#x60;/v1/fx&#x60; (see &#x60;/v1/fx&#x60; for the full list). Invalid codes return a 422 validation error. | [Optional] [Defaults to `&#39;USD&#39;`] |
| **limit** | `number` | Maximum number of results to return. Defaults to the effective tier cap. | [Optional] [Defaults to `undefined`] |
| **cursor** | `string` | Pagination cursor. Use &#x60;next_cursor&#x60; from the previous response to fetch the next page. | [Optional] [Defaults to `undefined`] |

### Return type

[**BidSnapshotPage**](BidSnapshotPage.md)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **401** | Missing or invalid authentication credentials. |  -  |
| **403** | Authenticated but not permitted to access this resource. |  -  |
| **429** | Rate limit exceeded (burst or monthly quota). |  * Retry-After - Seconds to wait before retrying when present. <br>  * X-RateLimit-Tier - Authenticated caller tier code. <br>  * X-RateLimit-Limit - Request limit for the rate-limit window that was exceeded. <br>  * X-RateLimit-Remaining - Remaining requests in the rate-limit window that was exceeded. <br>  * X-RateLimit-Reset - Seconds until the rate-limit window resets. <br>  |
| **422** | Request validation failed. The detail list contains field-specific validation errors. |  * X-RateLimit-Tier - Authenticated caller tier code when available. <br>  |
| **400** | Invalid timestamp filters or retention window violations. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listBids

> BidsResponse listBids(itemId, marketHashName, phase, providers, currency, limit, offset, excludeStale)

List Bids

Return current highest bids from providers that support buy orders.  Filters: - &#x60;item_id&#x60; or &#x60;market_hash_name&#x60; - optional &#x60;phase&#x60; - &#x60;providers&#x60; limited to buy-order-capable provider keys - &#x60;currency&#x60;, &#x60;limit&#x60;, and &#x60;offset&#x60; - &#x60;exclude_stale&#x60; to leave out buy orders missing from the provider\&#39;s most recent scan  Behavior: - requesting a provider that does not support buy orders returns &#x60;400&#x60; - providers whose data is temporarily unavailable are left out and listed in &#x60;meta.unavailable_providers&#x60;; &#x60;503&#x60; only when none are available  Response: - &#x60;meta&#x60; with filters, providers queried, and unavailable providers - flattened per-provider bid rows - each row carries &#x60;stale&#x60; - offset pagination metadata

### Example

```ts
import {
  Configuration,
  BidsApi,
} from 'cs2cap';
import type { ListBidsRequest } from 'cs2cap';

async function example() {
  console.log("🚀 Testing cs2cap SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new BidsApi(config);

  const body = {
    // number | Filter by item ID. When provided, canonical market_hash_name and phase from catalog are used and take precedence over request market_hash_name/phase. (optional)
    itemId: 56,
    // string | Optional market_hash_name to filter for specific item. Ignored when item_id is provided. (optional)
    marketHashName: marketHashName_example,
    // PhaseName | Optional phase to filter (global or combined with market_hash_name). Ignored when item_id is provided. (optional)
    phase: ...,
    // Array<BuyOrderProvider> | Providers to include (provider-key enum values that support buy orders). Repeat `providers` to pass multiple values. (optional)
    providers: ...,
    // string | Target currency. Any ISO 4217 code supported by `/v1/fx` (see `/v1/fx` for the full list). Invalid codes return a 422 validation error. (optional)
    currency: currency_example,
    // number | Maximum number of results to return. (optional)
    limit: 56,
    // number | Number of results to skip for pagination. (optional)
    offset: 56,
    // boolean | Leave out buy orders that the provider\'s most recent scan did not include. When listing without `item_id` or `market_hash_name`, `pagination.total` still counts them, so a page can contain fewer than `limit` items. (optional)
    excludeStale: true,
  } satisfies ListBidsRequest;

  try {
    const data = await api.listBids(body);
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
| **itemId** | `number` | Filter by item ID. When provided, canonical market_hash_name and phase from catalog are used and take precedence over request market_hash_name/phase. | [Optional] [Defaults to `undefined`] |
| **marketHashName** | `string` | Optional market_hash_name to filter for specific item. Ignored when item_id is provided. | [Optional] [Defaults to `undefined`] |
| **phase** | `PhaseName` | Optional phase to filter (global or combined with market_hash_name). Ignored when item_id is provided. | [Optional] [Defaults to `undefined`] [Enum: Phase 1, Phase 2, Phase 3, Phase 4, Sapphire, Ruby, Black Pearl, Emerald] |
| **providers** | `Array<BuyOrderProvider>` | Providers to include (provider-key enum values that support buy orders). Repeat &#x60;providers&#x60; to pass multiple values. | [Optional] |
| **currency** | `string` | Target currency. Any ISO 4217 code supported by &#x60;/v1/fx&#x60; (see &#x60;/v1/fx&#x60; for the full list). Invalid codes return a 422 validation error. | [Optional] [Defaults to `&#39;USD&#39;`] |
| **limit** | `number` | Maximum number of results to return. | [Optional] [Defaults to `1000`] |
| **offset** | `number` | Number of results to skip for pagination. | [Optional] [Defaults to `0`] |
| **excludeStale** | `boolean` | Leave out buy orders that the provider\&#39;s most recent scan did not include. When listing without &#x60;item_id&#x60; or &#x60;market_hash_name&#x60;, &#x60;pagination.total&#x60; still counts them, so a page can contain fewer than &#x60;limit&#x60; items. | [Optional] [Defaults to `false`] |

### Return type

[**BidsResponse**](BidsResponse.md)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **401** | Missing or invalid authentication credentials. |  -  |
| **403** | Authenticated but not permitted to access this resource. |  -  |
| **429** | Rate limit exceeded (burst or monthly quota). |  * Retry-After - Seconds to wait before retrying when present. <br>  * X-RateLimit-Tier - Authenticated caller tier code. <br>  * X-RateLimit-Limit - Request limit for the rate-limit window that was exceeded. <br>  * X-RateLimit-Remaining - Remaining requests in the rate-limit window that was exceeded. <br>  * X-RateLimit-Reset - Seconds until the rate-limit window resets. <br>  |
| **422** | Request validation failed. The detail list contains field-specific validation errors. |  * X-RateLimit-Tier - Authenticated caller tier code when available. <br>  |
| **400** | Providers were specified that do not support buy orders. |  -  |
| **503** | Bid data is temporarily unavailable; retry shortly. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## streamFullBidsSnapshot

> string streamFullBidsSnapshot(providers, excludeStale)

Stream Full Bids Snapshot

Return the full live bids snapshot as an NDJSON stream.  Behavior: - pro and quant tiers only - requires an API key (not a session token) - optional &#x60;providers&#x60; filter; omit to stream all providers - if some requested providers are temporarily unavailable, the stream returns the others and names the missing ones in &#x60;X-Snapshot-Unavailable-Providers&#x60;; &#x60;503&#x60; only when none are available - optional &#x60;exclude_stale&#x60; filter leaves out buy orders the provider\&#39;s most recent scan did not include - fixed USD output - &#x60;highest_bid&#x60; values are returned in USD minor units - one JSON object per line using the &#x60;BuyOrderItem&#x60; field set - per-API-key rolling 24h quota of successful stream starts (pro: 50, quant: 300, per endpoint) - max 1 concurrent stream per API key for this endpoint (409 otherwise)

### Example

```ts
import {
  Configuration,
  BidsApi,
} from 'cs2cap';
import type { StreamFullBidsSnapshotRequest } from 'cs2cap';

async function example() {
  console.log("🚀 Testing cs2cap SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new BidsApi(config);

  const body = {
    // Array<BuyOrderProvider> | Buy-order provider keys to include. Repeat `providers` to pass multiple values. Omit for all buy-order providers. (optional)
    providers: ...,
    // boolean | Leave out buy orders that the provider\'s most recent scan did not include. `X-Snapshot-Total` still counts them. (optional)
    excludeStale: true,
  } satisfies StreamFullBidsSnapshotRequest;

  try {
    const data = await api.streamFullBidsSnapshot(body);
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
| **providers** | `Array<BuyOrderProvider>` | Buy-order provider keys to include. Repeat &#x60;providers&#x60; to pass multiple values. Omit for all buy-order providers. | [Optional] |
| **excludeStale** | `boolean` | Leave out buy orders that the provider\&#39;s most recent scan did not include. &#x60;X-Snapshot-Total&#x60; still counts them. | [Optional] [Defaults to `false`] |

### Return type

**string**

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/x-ndjson`, `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | NDJSON stream of the full live bids snapshot in USD. |  * X-Snapshot-Timestamp - UTC timestamp when the snapshot stream started. <br>  * X-Snapshot-Currency - Fixed response currency for every streamed row. <br>  * X-Snapshot-Total - Total rows in the stream at start, when known. <br>  * X-Snapshot-Unavailable-Providers - Comma-separated requested providers whose data is temporarily unavailable, so the stream has no rows for them. Sent only when &#x60;providers&#x60; is set and at least one of them is unavailable. <br>  * X-RateLimit-Limit - Daily quota of successful stream starts for this endpoint. <br>  * X-RateLimit-Remaining - Remaining stream starts in the rolling 24h window. <br>  * X-RateLimit-Reset - Seconds until the oldest counted start leaves the window. <br>  |
| **401** | Missing or invalid authentication credentials. |  -  |
| **403** | Bulk snapshot access requires a tier with bulk snapshot capability. |  -  |
| **429** | Daily bulk stream quota exhausted for this API key. |  * Retry-After - Seconds until this API key may start another bids stream. <br>  * X-RateLimit-Limit - Daily quota of successful stream starts for this endpoint. <br>  * X-RateLimit-Remaining - Remaining stream starts in the rolling 24h window. <br>  * X-RateLimit-Reset - Seconds until the oldest counted start leaves the window. <br>  |
| **422** | Request validation failed. The detail list contains field-specific validation errors. |  * X-RateLimit-Tier - Authenticated caller tier code when available. <br>  |
| **503** | Bid data is temporarily unavailable; retry shortly. |  -  |
| **409** | A streaming request is already active for this API key. |  * Retry-After - Suggested seconds to wait before retrying. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

