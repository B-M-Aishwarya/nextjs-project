
# TagDatasourceCreate


## Properties

Name | Type
------------ | -------------
`tagId` | string
`sourceType` | string
`connectionConfig` | { [key: string]: any; }
`pollingIntervalMs` | number
`active` | boolean

## Example

```typescript
import type { TagDatasourceCreate } from ''

// TODO: Update the object below with actual values
const example = {
  "tagId": null,
  "sourceType": null,
  "connectionConfig": null,
  "pollingIntervalMs": null,
  "active": null,
} satisfies TagDatasourceCreate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TagDatasourceCreate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


