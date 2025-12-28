
# NodeTemplateUpdate


## Properties

Name | Type
------------ | -------------
`name` | string
`iconUri` | string
`active` | boolean
`allowedParentIds` | Array&lt;string&gt;
`allowedChildIds` | Array&lt;string&gt;
`variableDefinitions` | { [key: string]: any; }

## Example

```typescript
import type { NodeTemplateUpdate } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "iconUri": null,
  "active": null,
  "allowedParentIds": null,
  "allowedChildIds": null,
  "variableDefinitions": null,
} satisfies NodeTemplateUpdate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as NodeTemplateUpdate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


