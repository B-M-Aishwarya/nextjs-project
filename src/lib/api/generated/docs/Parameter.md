
# Parameter


## Properties

Name | Type
------------ | -------------
`id` | string
`code` | string
`dataType` | string
`uom` | string
`isTotalizer` | boolean
`oeeRole` | string
`isDerived` | boolean
`formula` | string
`createdAt` | Date
`createdBy` | string

## Example

```typescript
import type { Parameter } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "code": null,
  "dataType": null,
  "uom": null,
  "isTotalizer": null,
  "oeeRole": null,
  "isDerived": null,
  "formula": null,
  "createdAt": null,
  "createdBy": null,
} satisfies Parameter

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Parameter
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


