
# RuleDefinitionCreate


## Properties

Name | Type
------------ | -------------
`scopeTemplateId` | string
`expression` | string
`action` | string
`enabled` | boolean

## Example

```typescript
import type { RuleDefinitionCreate } from ''

// TODO: Update the object below with actual values
const example = {
  "scopeTemplateId": null,
  "expression": null,
  "action": null,
  "enabled": null,
} satisfies RuleDefinitionCreate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as RuleDefinitionCreate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


