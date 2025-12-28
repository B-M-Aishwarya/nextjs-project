
# ProductionPlan


## Properties

Name | Type
------------ | -------------
`id` | number
`hierarchy` | string
`product` | string
`productId` | number
`processOrder` | string
`processorderId` | number
`startTime` | Date
`endTime` | Date
`plannedQuantity` | [PlannedQuantity1](PlannedQuantity1.md)
`oeeTarget` | [OeeTarget](OeeTarget.md)
`performanceTarget` | [PerformanceTarget](PerformanceTarget.md)
`availabilityTarget` | [AvailabilityTarget](AvailabilityTarget.md)
`qualityTarget` | [QualityTarget](QualityTarget.md)
`updatedBy` | string
`updatedAt` | Date
`type` | string
`nodeType` | string

## Example

```typescript
import type { ProductionPlan } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "hierarchy": null,
  "product": null,
  "productId": null,
  "processOrder": null,
  "processorderId": null,
  "startTime": null,
  "endTime": null,
  "plannedQuantity": null,
  "oeeTarget": null,
  "performanceTarget": null,
  "availabilityTarget": null,
  "qualityTarget": null,
  "updatedBy": null,
  "updatedAt": null,
  "type": null,
  "nodeType": null,
} satisfies ProductionPlan

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProductionPlan
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


