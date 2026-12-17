import type Block from '../core/Block';
import type { BlockOwnProps } from '../core/Block';
import LoginPage from '../pages/login/login';
import { validateField, validateValues } from '../models/validation';
import type { FormSubmitHandler } from '../components/form/form';
import type { FieldBlurHandler } from '../types/forms';

const LOGIN_FIELDS = ['login', 'password'];

export class LoginController {
  private readonly navigate: (path: string) => void;

  constructor(navigate: (path: string) => void) {
    this.navigate = navigate;
  }

  public createView(): Block<BlockOwnProps> {
    const handleFieldBlur: FieldBlurHandler = (value, _event, field) => {
      field.setError(validateField(field.getFieldName(), value));
    };

    const handleSubmit: FormSubmitHandler = (values, _event, form) => {
      console.log(values);

      const errors = validateValues(values, LOGIN_FIELDS);
      form.setErrors(errors);

      if (Object.keys(errors).length === 0) {
        this.navigate('/messenger');
      }
    };

    return new LoginPage({
      onSubmit: handleSubmit,
      onFieldBlur: handleFieldBlur,
    });
  }
}
