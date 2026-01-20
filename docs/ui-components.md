# UI Component Usage Instructions

## Overview
All UI elements in this application must use [shadcn UI](https://ui.shadcn.com/) components. Custom UI components are strictly prohibited. This ensures a consistent design language and simplifies maintenance.

## Guidelines
- **Use Only shadcn UI:**
  - All buttons, forms, modals, inputs, and other UI elements must be implemented using shadcn UI components.
  - Do not create or import custom UI components.
- **No Custom Styling:**
  - Avoid overriding shadcn UI styles unless absolutely necessary for minor adjustments.
  - If a required UI pattern is not available in shadcn UI, consult the team before proceeding.
- **Component Updates:**
  - Keep shadcn UI components up to date as per project requirements.

## Example
```tsx
import { Button } from "@/components/ui/button";

export default function Example() {
  return <Button>Click me</Button>;
}
```

## References
- [shadcn UI Documentation](https://ui.shadcn.com/docs)

---

For questions or exceptions, contact the project maintainers.
