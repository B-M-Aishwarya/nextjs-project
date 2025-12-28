
# ProcessOrderInput


## Properties

Name | Type
------------ | -------------
`id` | number
`poId` | string
`name` | string
`description` | string
`customer` | string
`customerId` | number
`plannedQuantity` | [PlannedQuantity](PlannedQuantity.md)
`status` | string
`updatedBy` | string
`updatedAt` | Date
`type` | string
`nodeType` | string

## Example

```typescript
import type { ProcessOrderInput } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "poId": null,
  "name": null,
  "description": null,
  "customer": null,
  "customerId": null,
  "plannedQuantity": null,
  "status": null,
  "updatedBy": null,
  "updatedAt": null,
  "type": null,
  "nodeType": null,
} satisfies ProcessOrderInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProcessOrderInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


