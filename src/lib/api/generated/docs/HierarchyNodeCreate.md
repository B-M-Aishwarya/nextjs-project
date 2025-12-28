
# HierarchyNodeCreate


## Properties

Name | Type
------------ | -------------
`name` | string
`templateId` | string
`parentId` | string
`resolvedProperties` | { [key: string]: any; }

## Example

```typescript
import type { HierarchyNodeCreate } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "templateId": null,
  "parentId": null,
  "resolvedProperties": null,
} satisfies HierarchyNodeCreate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as HierarchyNodeCreate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


