const fs = require('fs');
const path = require('path');

// List of all form files to update
const formFiles = [
  'Zylog-Client/client/features/AlarmMaster/pages/AlarmFormPage.tsx',
  'Zylog-Client/client/features/BOMMaster/pages/BOMFormPage.tsx',
  'Zylog-Client/client/features/BranchLocationMaster/pages/BranchLocationFormPage.tsx',
  'Zylog-Client/client/features/ChecklistHeaderMaster/pages/ChecklistHeaderFormPage.tsx',
  'Zylog-Client/client/features/DispatchLocationMaster/pages/DispatchLocationFormPage.tsx',
  'Zylog-Client/client/features/ItemMaster/pages/ItemFormPage.tsx',
  'Zylog-Client/client/features/ItemLocationMaster/pages/ItemLocationFormPage.tsx',
  'Zylog-Client/client/features/LocationMaster/pages/LocationFormPage.tsx',
  'Zylog-Client/client/features/MachineMaster/pages/MachineFormPage.tsx',
  'Zylog-Client/client/features/MarkingMaster/pages/MarkingFormPage.tsx',
  'Zylog-Client/client/features/MoldMaster/pages/MoldFormPage.tsx',
  'Zylog-Client/client/features/PackingConsumableMaster/pages/PackingConsumableFormPage.tsx',
  'Zylog-Client/client/features/PalletMaster/pages/PalletFormPage.tsx',
  'Zylog-Client/client/features/PMChecklistHeaderMaster/pages/PMChecklistHeaderFormPage.tsx',
  'Zylog-Client/client/features/ReasonMaster/pages/ReasonFormPage.tsx',
  'Zylog-Client/client/features/ShiftMaster/pages/ShiftFormPage.tsx',
  'Zylog-Client/client/features/StageCycleTimeMaster/pages/StageCycleTimeFormPage.tsx',
  'Zylog-Client/client/features/StandardNestingMaster/pages/StandardNestingFormPage.tsx',
  'Zylog-Client/client/features/UserMaster/pages/UserFormPage.tsx',
  'Zylog-Client/client/features/WarehouseMaster/pages/WarehouseFormPage.tsx',
  'Zylog-Client/client/features/GateEntryMatInward/pages/GateEntryFormPage.tsx',
  'Zylog-Client/client/features/GateEntryMatInward/pages/GateEntryEmptyVehicleFormPage.tsx',
  'Zylog-Client/client/features/GateEntryMatInward/pages/GateEntryOutwardFormPage.tsx'
];

function updateFormFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Skip if already updated
    if (content.includes('useFormValidation')) {
      console.log(`Skipping ${filePath} - already updated`);
      return;
    }
    
    // 1. Add import for useFormValidation
    content = content.replace(
      /import\s+{\s*toast\s*}\s+from\s+["']@\/hooks\/use-toast["'];?/,
      'import { toast } from "@/hooks/use-toast";\nimport { useFormValidation } from "@/hooks/useFormValidation";'
    );
    
    // 2. Add hook initialization after existing state declarations
    content = content.replace(
      /(const\s+\[formErrors,\s+setFormErrors\]\s*=\s*useState[^;]+;)/,
      '$1\n  const { getFieldRef, getFieldClasses, validateAndScroll } = useFormValidation();'
    );
    
    // 3. Update validation logic in handleSubmit
    content = content.replace(
      /if\s*\(\s*!validateForm\(\)\s*\)\s*{?\s*return;?\s*}?/,
      'if (!validateForm()) {\n      validateAndScroll(formErrors);\n      return;\n    }'
    );
    
    // 4. Update input fields with refs and classes
    // Match various input patterns
    const inputPatterns = [
      // Standard input pattern
      /<input\s+className="([^"]*border[^"]*)"([^>]*value={[^}]+}[^>]*onChange={[^}]+}[^>]*)\/>/g,
      // Input pattern with different attribute order
      /<input\s+([^>]*className="[^"]*border[^"]*"[^>]*value={[^}]+}[^>]*onChange={[^}]+}[^>]*)\/>/g
    ];
    
    // Update input fields to include refs and error classes
    content = content.replace(
      /<input\s+className="([^"]*)"([^>]*?)\/>/g,
      (match, className, rest) => {
        if (!className.includes('border') || match.includes('ref={getFieldRef')) {
          return match; // Skip non-form inputs or already updated
        }
        
        // Extract field name from onChange handler
        const onChangeMatch = rest.match(/onChange={handleInputChange\(["']([^"']+)["']\)}/);
        if (!onChangeMatch) return match;
        
        const fieldName = onChangeMatch[1];
        const baseClasses = className.replace(/border-[^\s]+/g, '').replace(/bg-[^\s]+/g, '').trim();
        
        return `<input
                    ref={getFieldRef("${fieldName}")}
                    className={getFieldClasses("${fieldName}", formErrors, "${baseClasses} border rounded")}${rest}/>`;
      }
    );
    
    // Write updated content
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath}`);
    
  } catch (error) {
    console.error(`Error updating ${filePath}:`, error.message);
  }
}

// Update all form files
formFiles.forEach(updateFormFile);

console.log('Form update complete!');
