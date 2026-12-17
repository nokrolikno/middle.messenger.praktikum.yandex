import type Block from '../core/Block';
import type { BlockOwnProps } from '../core/Block';
import MessengerPage from '../pages/messenger/messenger';
import type { MessengerModel } from '../models/messenger';
import { validateField, validateValues } from '../models/validation';
import type { FormSubmitHandler } from '../components/form/form';
import type { FieldBlurHandler, FormValues } from '../types/forms';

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

export class MessengerController {
  private view: MessengerPage | null = null;

  private readonly model: MessengerModel;

  constructor(model: MessengerModel) {
    this.model = model;
  }

  public createView(): Block<BlockOwnProps> {
    this.view = new MessengerPage({
      ...this.model.getData(),
      onProfileSubmit: this.handleProfileSubmit,
      onProfileBlur: this.handleFieldBlur,
      onMessageSubmit: this.handleMessageSubmit,
      onMessageBlur: this.handleFieldBlur,
      onSearchSubmit: this.handleSearchSubmit,
      onSelectChat: this.handleSelectChat,
    });

    return this.view;
  }

  private refreshView(): void {
    this.view?.setProps(this.model.getData());
  }

  private readonly handleFieldBlur: FieldBlurHandler = (value, _event, field) => {
    const name = field.getFieldName();
    field.setError(
      validateField(name, value, { optional: OPTIONAL_FIELDS.includes(name) }),
    );
  };

  private readonly handleProfileSubmit: FormSubmitHandler = (values, _event, form) => {
    console.log(values);

    const errors = validateValues(values, PROFILE_FIELDS, OPTIONAL_FIELDS);
    form.setErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    this.model.updateUser(values);
    this.refreshView();
  };

  private readonly handleMessageSubmit: FormSubmitHandler = (values, _event, form) => {
    console.log(values);

    const errors = validateValues(values, ['message']);
    form.setErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    const message = this.getString(values, 'message');
    this.model.addMessage(message);
    this.refreshView();
  };

  private readonly handleSearchSubmit: FormSubmitHandler = (values) => {
    console.log(values);
  };

  private readonly handleSelectChat = (chatId: string): void => {
    this.model.selectChat(chatId);
    this.refreshView();
  };

  private getString(values: FormValues, key: string): string {
    const value = values[key];
    return typeof value === 'string' ? value.trim() : '';
  }
}
