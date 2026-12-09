
# SteamProfileSummary

Public Steam profile summary for a looked-up account.

## Properties

Name | Type
------------ | -------------
`steamId64` | string
`personaName` | string
`avatarUrl` | string

## Example

```typescript
import type { SteamProfileSummary } from 'cs2cap'

// TODO: Update the object below with actual values
const example = {
  "steamId64": null,
  "personaName": null,
  "avatarUrl": null,
} satisfies SteamProfileSummary

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SteamProfileSummary
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


