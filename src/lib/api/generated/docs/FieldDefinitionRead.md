
# FieldDefinitionRead


## Properties

Name | Type
------------ | -------------
`id` | string
`name` | string
`fieldType` | string
`isRequired` | boolean
`isPii` | boolean
`validationRegex` | string
`targetEntityId` | string
`cardinality` | string

## Example

```typescript
import type { FieldDefinitionRead } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "name": null,
  "fieldType": null,
  "isRequired": null,
  "isPii": null,
  "validationRegex": null,
  "targetEntityId": null,
  "cardinality": null,
} satisfies FieldDefinitionRead

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as FieldDefinitionRead
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


