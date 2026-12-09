
# PortfolioCreate

Request body for POST /v1/portfolio.

## Properties

Name | Type
------------ | -------------
`name` | string
`iconShape` | string
`iconColor` | number

## Example

```typescript
import type { PortfolioCreate } from 'cs2cap'

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "iconShape": null,
  "iconColor": null,
} satisfies PortfolioCreate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PortfolioCreate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


