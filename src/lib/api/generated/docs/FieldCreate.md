
# FieldCreate


## Properties

Name | Type
------------ | -------------
`name` | string
`fieldType` | string
`isRequired` | boolean
`isPii` | boolean
`validationRegex` | string
`targetEntityId` | string
`cardinality` | string

## Example

```typescript
import type { FieldCreate } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "fieldType": null,
  "isRequired": null,
  "isPii": null,
  "validationRegex": null,
  "targetEntityId": null,
  "cardinality": null,
} satisfies FieldCreate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as FieldCreate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


