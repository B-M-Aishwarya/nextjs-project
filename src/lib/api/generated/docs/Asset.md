
# Asset


## Properties

Name | Type
------------ | -------------
`id` | number
`name` | string
`assetModelId` | string
`assetVersion` | string
`projectId` | string
`assetModelName` | string
`assetDescription` | string
`assetModelIcon` | string
`industryName` | string

## Example

```typescript
import type { Asset } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "name": null,
  "assetModelId": null,
  "assetVersion": null,
  "projectId": null,
  "assetModelName": null,
  "assetDescription": null,
  "assetModelIcon": null,
  "industryName": null,
} satisfies Asset

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Asset
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


