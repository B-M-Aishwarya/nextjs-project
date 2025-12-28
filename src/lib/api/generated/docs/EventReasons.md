
# EventReasons


## Properties

Name | Type
------------ | -------------
`id` | number
`reasonId` | string
`reasonName` | string
`description` | string
`subCategoryId` | string
`subCategoryName` | string
`oeeCode` | string
`assetModelId` | string
`breakdown` | boolean
`manualEvent` | boolean
`priority` | string
`projectId` | string
`smallStops` | string
`longStops` | string
`additionalFields` | { [key: string]: any; }

## Example

```typescript
import type { EventReasons } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "reasonId": null,
  "reasonName": null,
  "description": null,
  "subCategoryId": null,
  "subCategoryName": null,
  "oeeCode": null,
  "assetModelId": null,
  "breakdown": null,
  "manualEvent": null,
  "priority": null,
  "projectId": null,
  "smallStops": null,
  "longStops": null,
  "additionalFields": null,
} satisfies EventReasons

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as EventReasons
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


