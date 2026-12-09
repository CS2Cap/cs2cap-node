
# ManagedUnitOut

A storage unit of the Steam account synced into a portfolio.

## Properties

Name | Type
------------ | -------------
`casketId` | string
`name` | string
`itemCount` | number

## Example

```typescript
import type { ManagedUnitOut } from 'cs2cap'

// TODO: Update the object below with actual values
const example = {
  "casketId": null,
  "name": null,
  "itemCount": null,
} satisfies ManagedUnitOut

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ManagedUnitOut
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


