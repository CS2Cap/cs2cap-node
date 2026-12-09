
# PlacedStickerInfo

A sticker with its custom placement, when one was set.

## Properties

Name | Type
------------ | -------------
`name` | string
`slot` | number
`wear` | number
`offsetX` | number
`offsetY` | number
`rotation` | number

## Example

```typescript
import type { PlacedStickerInfo } from 'cs2cap'

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "slot": null,
  "wear": null,
  "offsetX": null,
  "offsetY": null,
  "rotation": null,
} satisfies PlacedStickerInfo

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PlacedStickerInfo
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


