export type FormValue = string | File;

export type FormValues = Record<string, FormValue>;

export interface ValidatableField {
  getFieldName(): string;
  setError(error?: string): void;
}

export type FieldBlurHandler = (
  value: string,
  event: FocusEvent,
  field: ValidatableField,
) => void;
