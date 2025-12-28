
# EventReasonsLog


## Properties

Name | Type
------------ | -------------
`id` | number
`kpiRowId` | number
`assetId` | string
`ts` | Date
`reasonCode` | string
`reasonName` | string
`description` | string
`severity` | string
`isBreakdown` | boolean
`isManual` | boolean
`durationSeconds` | number
`projectId` | string
`createdAt` | Date

## Example

```typescript
import type { EventReasonsLog } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "kpiRowId": null,
  "assetId": null,
  "ts": null,
  "reasonCode": null,
  "reasonName": null,
  "description": null,
  "severity": null,
  "isBreakdown": null,
  "isManual": null,
  "durationSeconds": null,
  "projectId": null,
  "createdAt": null,
} satisfies EventReasonsLog

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as EventReasonsLog
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


