
# RefEquipmentState


## Properties

Name | Type
------------ | -------------
`id` | string
`code` | string
`isPlanned` | boolean
`affectsOee` | boolean
`createdAt` | Date
`createdBy` | string

## Example

```typescript
import type { RefEquipmentState } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "code": null,
  "isPlanned": null,
  "affectsOee": null,
  "createdAt": null,
  "createdBy": null,
} satisfies RefEquipmentState

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as RefEquipmentState
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


