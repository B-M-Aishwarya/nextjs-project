
# MachineKpiData


## Properties

Name | Type
------------ | -------------
`id` | number
`ts` | Date
`assetId` | string
`intervalSeconds` | number
`runtimeSeconds` | number
`downtimeSeconds` | number
`totalUnits` | number
`goodUnits` | number
`rejectedUnits` | number
`idealCycleTimeSec` | number
`energyKwh` | number
`createdAt` | Date

## Example

```typescript
import type { MachineKpiData } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "ts": null,
  "assetId": null,
  "intervalSeconds": null,
  "runtimeSeconds": null,
  "downtimeSeconds": null,
  "totalUnits": null,
  "goodUnits": null,
  "rejectedUnits": null,
  "idealCycleTimeSec": null,
  "energyKwh": null,
  "createdAt": null,
} satisfies MachineKpiData

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as MachineKpiData
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


