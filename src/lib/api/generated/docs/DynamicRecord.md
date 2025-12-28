
# DynamicRecord

Stores the actual data for ANY entity in a JSONB column.

## Properties

Name | Type
------------ | -------------
`id` | string
`orgId` | string
`entityId` | string
`data` | { [key: string]: any; }
`createdBy` | string
`createdAt` | Date
`updatedAt` | Date

## Example

```typescript
import type { DynamicRecord } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "orgId": null,
  "entityId": null,
  "data": null,
  "createdBy": null,
  "createdAt": null,
  "updatedAt": null,
} satisfies DynamicRecord

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as DynamicRecord
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


