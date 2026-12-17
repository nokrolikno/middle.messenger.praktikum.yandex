import Block from '../../core/Block';
import type { BlockOwnProps, EventListType } from '../../core/Block';
import type { FormValues } from '../../types/forms';
import type { ButtonProps } from '../button/button';
import Input from '../input/input';
import type { InputProps } from '../input/input';
import Textarea from '../textarea/textarea';

export type FormValidationErrors = Record<string, string | undefined>;

export type FormSubmitHandler = (
  values: FormValues,
  event: SubmitEvent,
  form: Form,
) => void;

export interface FormProps extends BlockOwnProps {
  className?: string;
  id?: string;
  action?: string;
  method?: string;
  role?: string;
  fields?: InputProps[];
  buttons?: ButtonProps[];
  content?: string;
  onSubmit?: FormSubmitHandler;
}

export default class Form extends Block<FormProps> {
  static componentName = 'Form';

  protected template = `
    <form
      {{#if className}}class="{{className}}"{{/if}}
      {{#if id}}id="{{id}}"{{/if}}
      {{#if action}}action="{{action}}"{{/if}}
      {{#if method}}method="{{method}}"{{/if}}
      {{#if role}}role="{{role}}"{{/if}}
    >
      {{#each fields}}
        {{{ Input
          id=id
          name=name
          label=label
          type=type
          value=value
          placeholder=placeholder
          autocomplete=autocomplete
          required=required
          disabled=disabled
          error=error
          className=className
          wrapperClassName=wrapperClassName
          labelClassName=labelClassName
          inputClassName=inputClassName
          onInput=onInput
          onChange=onChange
          onBlur=onBlur
        }}}
      {{/each}}

      {{{ content }}}
      {{{ __content }}}

      {{#each buttons}}
        {{{ Button
          text=text
          href=href
          type=type
          className=className
          disabled=disabled
        }}}
      {{/each}}
    </form>
  `;

  protected events: EventListType = {
    submit: (event) => {
      event.preventDefault();
      this.props.onSubmit?.(this.getValues(), event as SubmitEvent, this);
    },
  };

  public getFields(): Array<Input | Textarea> {
    return this.children.filter(
      (child): child is Input | Textarea => child instanceof Input || child instanceof Textarea,
    );
  }

  public setErrors(errors: FormValidationErrors): void {
    this.getFields().forEach((field) => {
      field.setError(errors[field.getFieldName()]);
    });
  }

  public getValues(): FormValues {
    const formElement = this.element();

    if (!(formElement instanceof HTMLFormElement)) {
      return {};
    }

    const values: FormValues = {};

    new FormData(formElement).forEach((value, key) => {
      if (value instanceof File && value.name === '') {
        return;
      }

      values[key] = value;
    });

    return values;
  }
}
