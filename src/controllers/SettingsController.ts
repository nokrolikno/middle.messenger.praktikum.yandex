import type Block from '../core/Block';
import type { BlockOwnProps } from '../core/Block';
import SettingsPage from '../pages/settings/settings';
import type { MessengerModel } from '../models/messenger';
import { validateField, validateValues } from '../models/validation';
import type { FormSubmitHandler } from '../components/form/form';
import type { FieldBlurHandler } from '../types/forms';

const PROFILE_FIELDS = [
  'first_name',
  'second_name',
  'login',
  'email',
  'phone',
  'old_password',
  'new_password',
];

const OPTIONAL_FIELDS = ['old_password', 'new_password'];

export class SettingsController {
  private view: SettingsPage | null = null;

  private readonly model: MessengerModel;

  constructor(model: MessengerModel) {
    this.model = model;
  }

  public createView(): Block<BlockOwnProps> {
    const handleFieldBlur: FieldBlurHandler = (value, _event, field) => {
      const name = field.getFieldName();
      field.setError(
        validateField(name, value, { optional: OPTIONAL_FIELDS.includes(name) }),
      );
    };

    const handleSubmit: FormSubmitHandler = (values, _event, form) => {
      console.log(values);

      const errors = validateValues(values, PROFILE_FIELDS, OPTIONAL_FIELDS);
      form.setErrors(errors);

      if (Object.keys(errors).length > 0) {
        return;
      }

      const user = this.model.updateUser(values);
      this.view?.setProps({ user });
    };

    this.view = new SettingsPage({
      user: this.model.getCurrentUser(),
      onSubmit: handleSubmit,
      onFieldBlur: handleFieldBlur,
    });

    return this.view;
  }
}
