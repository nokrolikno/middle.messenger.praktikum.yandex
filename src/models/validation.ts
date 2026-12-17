import type { FormValues } from '../types/forms';

export type ValidationErrors = Record<string, string | undefined>;

export interface FieldRule {
  pattern: RegExp;
  message: string;
}

export interface ValidateFieldOptions {
  optional?: boolean;
}

export const validationRules: Record<string, FieldRule> = {
  first_name: {
    pattern: /^[A-ZА-ЯЁ][a-zа-яё]*(?:-[A-ZА-ЯЁa-zа-яё][a-zа-яё]*)*$/,
    message: 'Имя должно содержать только буквы, первая — заглавная, допустим дефис',
  },
  second_name: {
    pattern: /^[A-ZА-ЯЁ][a-zа-яё]*(?:-[A-ZА-ЯЁa-zа-яё][a-zа-яё]*)*$/,
    message: 'Фамилия должна содержать только буквы, первая — заглавная, допустим дефис',
  },
  login: {
    pattern: /^(?=.*[A-Za-z])[A-Za-z0-9_-]{3,20}$/,
    message: 'Логин — 3–20 латинских букв, цифр, дефиса или подчёркивания, не только цифры',
  },
  email: {
    pattern: /^[A-Za-z0-9._%+-]+@(?:[A-Za-z]+\.)+[A-Za-z]{2,}$/,
    message: 'Введите корректный email, например name@example.com',
  },
  password: {
    pattern: /^(?=.*[A-Z])(?=.*\d).{8,40}$/,
    message: 'Пароль — 8–40 символов, минимум одна заглавная буква и одна цифра',
  },
  phone: {
    pattern: /^\+?\d{10,15}$/,
    message: 'Телефон — 10–15 цифр, может начинаться с +',
  },
  message: {
    pattern: /\S/,
    message: 'Сообщение не должно быть пустым',
  },
};

const FIELD_RULE_ALIASES: Record<string, string> = {
  old_password: 'password',
  new_password: 'password',
};

export function validateField(
  name: string,
  value: string,
  options: ValidateFieldOptions = {},
): string | undefined {
  if (options.optional && value.trim() === '') {
    return undefined;
  }

  const rule = validationRules[FIELD_RULE_ALIASES[name] ?? name];

  if (!rule) {
    return undefined;
  }

  return rule.pattern.test(value) ? undefined : rule.message;
}

export function validateValues(
  values: FormValues,
  fieldNames: string[],
  optionalFields: string[] = [],
): ValidationErrors {
  const errors: ValidationErrors = {};
  const optional = new Set(optionalFields);

  fieldNames.forEach((name) => {
    const rawValue = values[name];
    const value = typeof rawValue === 'string' ? rawValue : '';
    const error = validateField(name, value, { optional: optional.has(name) });

    if (error) {
      errors[name] = error;
    }
  });

  return errors;
}
