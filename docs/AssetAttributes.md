
# AssetAttributes

What sets one asset apart from other copies of the same item.

## Properties

Name | Type
------------ | -------------
`floatValue` | number
`paintSeed` | number
`nameTag` | string
`stickers` | [Array&lt;PlacedStickerInfo&gt;](PlacedStickerInfo.md)
`charms` | [Array&lt;CharmInfo&gt;](CharmInfo.md)

## Example

```typescript
import type { AssetAttributes } from 'cs2cap'

// TODO: Update the object below with actual values
const example = {
  "floatValue": null,
  "paintSeed": null,
  "nameTag": null,
  "stickers": null,
  "charms": null,
} satisfies AssetAttributes

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AssetAttributes
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


