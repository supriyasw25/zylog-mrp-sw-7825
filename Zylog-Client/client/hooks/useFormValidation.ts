import { useRef, useCallback } from 'react';

export interface ValidationError {
  [field: string]: string;
}

export interface UseFormValidationOptions {
  scrollOffset?: number;
  scrollBehavior?: ScrollBehavior;
}

export function useFormValidation(options: UseFormValidationOptions = {}) {
  const { scrollOffset = 100, scrollBehavior = 'smooth' } = options;
  const fieldRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  // Register a field element for potential scrolling
  const registerField = useCallback((fieldName: string, element: HTMLElement | null) => {
    fieldRefs.current[fieldName] = element;
  }, []);

  // Get field ref setter for easier usage
  const getFieldRef = useCallback((fieldName: string) => {
    return (element: HTMLElement | null) => {
      registerField(fieldName, element);
    };
  }, [registerField]);

  // Scroll to the first invalid field
  const scrollToFirstError = useCallback((errors: ValidationError) => {
    const errorFields = Object.keys(errors);
    if (errorFields.length === 0) return;

    const firstErrorField = errorFields[0];
    const element = fieldRefs.current[firstErrorField];
    
    if (element) {
      const elementTop = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementTop - scrollOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: scrollBehavior
      });

      // Focus the element after scrolling
      setTimeout(() => {
        element.focus();
      }, 100);
    }
  }, [scrollOffset, scrollBehavior]);

  // Get CSS classes for field based on validation state
  const getFieldClasses = useCallback((fieldName: string, errors: ValidationError, baseClasses: string = '') => {
    const hasError = errors[fieldName];
    const errorClasses = hasError ? 'border-red-500  focus:border-red-500 focus:ring-red-200' : '';
    return `${baseClasses} ${errorClasses}`.trim();
  }, []);

  // Validate form and scroll to first error if any
  const validateAndScroll = useCallback((errors: ValidationError) => {
    const hasErrors = Object.keys(errors).length > 0;
    if (hasErrors) {
      scrollToFirstError(errors);
    }
    return !hasErrors;
  }, [scrollToFirstError]);

  return {
    registerField,
    getFieldRef,
    scrollToFirstError,
    getFieldClasses,
    validateAndScroll
  };
}
