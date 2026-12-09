
# PlacedCharmInfo

A charm on a sold item, with its position on the weapon when the provider reports it.

## Properties

Name | Type
------------ | -------------
`name` | string
`patternId` | number
`offsetX` | number
`offsetY` | number
`offsetZ` | number

## Example

```typescript
import type { PlacedCharmInfo } from 'cs2cap'

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "patternId": null,
  "offsetX": null,
  "offsetY": null,
  "offsetZ": null,
} satisfies PlacedCharmInfo

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PlacedCharmInfo
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


