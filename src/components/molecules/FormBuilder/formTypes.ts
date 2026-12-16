export type FormFieldType = "text" | "email" | "number" | "select";

export type ValidationType = "lettersOnly" | "numbersOnly" | "email";

export type FormOption = {
  label: string;
  value: string;
};

export type FormFieldConfig = {
  name: string;
  title: string;
  type: FormFieldType;
  validation?: ValidationType;
  isRequired: boolean;
  defaultValue?: string;
  disabled?: boolean;
  placeholder?: string;
  errorMessage?: string;
  helperText?: string;
  validationErrorMessage?: string;
  options?: FormOption[];
};

export type FormConfig = {
  fields: FormFieldConfig[];
  submitLabel?: string;
  resetLabel?: string;
};

export type FormValues = Record<string, string>;
