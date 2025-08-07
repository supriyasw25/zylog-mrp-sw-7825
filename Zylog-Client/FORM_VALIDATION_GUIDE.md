# Form Validation Highlighting and Scroll Implementation Guide

This guide shows how to implement form validation highlighting and scroll-to-error functionality across all master forms in the application.

## Overview

The implementation adds:
1. **Visual highlighting** of invalid form fields with red borders and background
2. **Automatic scrolling** to the first invalid field when validation fails
3. **Focus management** for better user experience

## Implementation Steps

### 1. Import the Validation Hook

Add the import to your form page:

```typescript
import { useFormValidation } from "@/hooks/useFormValidation";
```

### 2. Initialize the Hook

Add the hook initialization after your existing state declarations:

```typescript
const [formErrors, setFormErrors] = useState<Partial<Record<keyof YourFormData, string>>>({});
const [sidebarOpen, setSidebarOpen] = useState(false);
const { getFieldRef, getFieldClasses, validateAndScroll } = useFormValidation();
```

### 3. Update Validation Logic

Replace your existing validation logic in the `handleSubmit` function:

**Before:**
```typescript
if (!validateForm()) {
  return;
}
```

**After:**
```typescript
if (!validateForm()) {
  validateAndScroll(formErrors); // or validateAndScroll(errors) if using 'errors' state
  return;
}
```

### 4. Update Input Fields

For each form input field that has validation, update the className and add a ref:

**Before:**
```typescript
<input
  className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
  value={formData.fieldName}
  onChange={handleInputChange("fieldName")}
  placeholder="Enter field name"
/>
```

**After:**
```typescript
<input
  ref={getFieldRef("fieldName")}
  className={getFieldClasses("fieldName", formErrors, "w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base")}
  value={formData.fieldName}
  onChange={handleInputChange("fieldName")}
  placeholder="Enter field name"
/>
```

**Key Changes:**
- Add `ref={getFieldRef("fieldName")}`
- Replace static `className` with `getFieldClasses("fieldName", formErrors, "base-classes")`
- Remove `border-zylog-secondary` from base classes as it's handled by the validation function

## CSS Classes

The following CSS classes have been added to `global.css`:

```css
.field-error {
  @apply border-red-500 bg-red-50;
}

.field-error:focus {
  @apply border-red-500 ring-2 ring-red-200;
}

.field-normal {
  @apply border-zylog-secondary bg-white;
}

.field-normal:focus {
  @apply border-zylog-primary ring-2 ring-blue-200;
}
```

## Example Implementation

Here's a complete example from `CompanyFormPage.tsx`:

```typescript
import { useFormValidation } from "@/hooks/useFormValidation";

export default function CompanyFormPage() {
  // ... existing code ...
  
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof CompanyFormData, string>>>({});
  const { getFieldRef, getFieldClasses, validateAndScroll } = useFormValidation();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validateForm()) {
      validateAndScroll(formErrors);
      return;
    }

    // ... rest of submit logic ...
  };

  return (
    // ... JSX ...
    <input
      ref={getFieldRef("companyName")}
      className={getFieldClasses("companyName", formErrors, "w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base")}
      value={formData.companyName}
      onChange={handleInputChange("companyName")}
      placeholder="Enter company name"
    />
    // ... rest of JSX ...
  );
}
```

## Status

### ✅ Completed Forms
- CompanyFormPage.tsx
- BranchFormPage.tsx
- ItemFormPage.tsx
- AlarmFormPage.tsx
- BOMMaster.tsx
- LocationFormPage.tsx
- MachineFormPage.tsx
- WarehouseFormPage.tsx

### 🔄 Partially Updated Forms
(Have imports and hooks but may need input field updates)
- BOMMaster/pages/BOMFormPage.tsx
- LocationMaster/pages/LocationFormPage.tsx
- MachineMaster/pages/MachineFormPage.tsx
- WarehouseMaster/pages/WarehouseFormPage.tsx

### ⏳ Remaining Forms to Update
Apply the same pattern to these files:
- ChecklistHeaderMaster/pages/ChecklistHeaderFormPage.tsx
- BranchLocationMaster/pages/BranchLocationFormPage.tsx
- DispatchLocationMaster/pages/DispatchLocationFormPage.tsx
- ItemLocationMaster/pages/ItemLocationFormPage.tsx
- MarkingMaster/pages/MarkingFormPage.tsx
- MoldMaster/pages/MoldFormPage.tsx
- PackingConsumableMaster/pages/PackingConsumableFormPage.tsx
- PalletMaster/pages/PalletFormPage.tsx
- PMChecklistHeaderMaster/pages/PMChecklistHeaderFormPage.tsx
- ReasonMaster/pages/ReasonFormPage.tsx
- ShiftMaster/pages/ShiftFormPage.tsx
- StageCycleTimeMaster/pages/StageCycleTimeFormPage.tsx
- StandardNestingMaster/pages/StandardNestingFormPage.tsx
- GateEntryMatInward forms (if they have validation)

## Benefits

1. **Better UX**: Users immediately see which fields have errors
2. **Accessibility**: Screen readers can better identify error states
3. **Efficiency**: Users are automatically taken to the first error
4. **Consistency**: All forms behave the same way
5. **Visual Feedback**: Clear visual indication of validation state

## Hook Options

The `useFormValidation` hook accepts options:

```typescript
const { getFieldRef, getFieldClasses, validateAndScroll } = useFormValidation({
  scrollOffset: 100, // Pixels from top when scrolling (default: 100)
  scrollBehavior: 'smooth' // Scroll behavior (default: 'smooth')
});
```
