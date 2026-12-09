
# PortfolioPositionOut

One item held in a portfolio, with all its entries grouped.

## Properties

Name | Type
------------ | -------------
`itemId` | number
`marketHashName` | string
`phase` | string
`quantity` | number
`entryCount` | number
`entryId` | string
`imageUrl` | string
`rarityColor` | string
`itemType` | string
`itemSubtype` | string
`bestAsk` | number
`itemValue` | number
`providers` | [Array&lt;BatchPriceQuote&gt;](BatchPriceQuote.md)
`units` | [Array&lt;PortfolioPositionUnit&gt;](PortfolioPositionUnit.md)
`change24hPct` | number
`change7dPct` | number
`change30dPct` | number
`spark30d` | Array&lt;number | null&gt;
`attributes` | [AssetAttributes](AssetAttributes.md)

## Example

```typescript
import type { PortfolioPositionOut } from 'cs2cap'

// TODO: Update the object below with actual values
const example = {
  "itemId": null,
  "marketHashName": null,
  "phase": null,
  "quantity": null,
  "entryCount": null,
  "entryId": null,
  "imageUrl": null,
  "rarityColor": null,
  "itemType": null,
  "itemSubtype": null,
  "bestAsk": null,
  "itemValue": null,
  "providers": null,
  "units": null,
  "change24hPct": null,
  "change7dPct": null,
  "change30dPct": null,
  "spark30d": null,
  "attributes": null,
} satisfies PortfolioPositionOut

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PortfolioPositionOut
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


