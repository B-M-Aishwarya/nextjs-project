
# ProductionPlanListInput


## Properties

Name | Type
------------ | -------------
`id` | number
`product` | string
`productId` | number
`processOrder` | string
`sku` | string
`orderQuantity` | [OrderQuantity](OrderQuantity.md)
`hierarchyId` | string
`hierarchy` | string
`startTime` | Date
`endTime` | Date
`productionId` | number
`description` | string
`productionStatus` | string

## Example

```typescript
import type { ProductionPlanListInput } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "product": null,
  "productId": null,
  "processOrder": null,
  "sku": null,
  "orderQuantity": null,
  "hierarchyId": null,
  "hierarchy": null,
  "startTime": null,
  "endTime": null,
  "productionId": null,
  "description": null,
  "productionStatus": null,
} satisfies ProductionPlanListInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProductionPlanListInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


