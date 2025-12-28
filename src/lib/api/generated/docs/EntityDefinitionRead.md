
# EntityDefinitionRead


## Properties

Name | Type
------------ | -------------
`id` | string
`orgId` | string
`name` | string
`description` | string
`version` | number
`isActive` | boolean
`createdAt` | Date
`updatedAt` | Date
`fields` | [Array&lt;FieldDefinitionRead&gt;](FieldDefinitionRead.md)

## Example

```typescript
import type { EntityDefinitionRead } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "orgId": null,
  "name": null,
  "description": null,
  "version": null,
  "isActive": null,
  "createdAt": null,
  "updatedAt": null,
  "fields": null,
} satisfies EntityDefinitionRead

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as EntityDefinitionRead
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


