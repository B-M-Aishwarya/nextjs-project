
# ProductInput


## Properties

Name | Type
------------ | -------------
`id` | number
`productId` | number
`name` | string
`description` | string
`sku` | string
`parentProduct` | string
`station` | string
`line` | string
`weight` | [Weight](Weight.md)
`output` | [Output](Output.md)
`pipelength` | [Pipelength](Pipelength.md)
`updatedBy` | string
`updatedAt` | Date
`lineId` | string
`type` | string
`nodeType` | string

## Example

```typescript
import type { ProductInput } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "productId": null,
  "name": null,
  "description": null,
  "sku": null,
  "parentProduct": null,
  "station": null,
  "line": null,
  "weight": null,
  "output": null,
  "pipelength": null,
  "updatedBy": null,
  "updatedAt": null,
  "lineId": null,
  "type": null,
  "nodeType": null,
} satisfies ProductInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProductInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


