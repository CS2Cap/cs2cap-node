
# PortfolioPositionsResponse

A page of grouped portfolio positions with totals over the filtered set.

## Properties

Name | Type
------------ | -------------
`data` | [Array&lt;PortfolioPositionOut&gt;](PortfolioPositionOut.md)
`totalPositions` | number
`totalQuantity` | number
`totalValue` | number
`offset` | number
`limit` | number

## Example

```typescript
import type { PortfolioPositionsResponse } from 'cs2cap'

// TODO: Update the object below with actual values
const example = {
  "data": null,
  "totalPositions": null,
  "totalQuantity": null,
  "totalValue": null,
  "offset": null,
  "limit": null,
} satisfies PortfolioPositionsResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PortfolioPositionsResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


