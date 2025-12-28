
# ParameterCreate


## Properties

Name | Type
------------ | -------------
`code` | string
`dataType` | string
`uom` | string
`isTotalizer` | boolean
`oeeRole` | string
`isDerived` | boolean
`formula` | string

## Example

```typescript
import type { ParameterCreate } from ''

// TODO: Update the object below with actual values
const example = {
  "code": null,
  "dataType": null,
  "uom": null,
  "isTotalizer": null,
  "oeeRole": null,
  "isDerived": null,
  "formula": null,
} satisfies ParameterCreate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ParameterCreate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


