import { Block } from '../../core';
import type { BlockOwnProps, EventListType } from '../../core';
import type { ButtonProps } from '../button/button';
import type { InputProps } from '../input/input';

export type FormValues = Record<string, string>;

export interface FormProps extends BlockOwnProps {
  className?: string;
  id?: string;
  action?: string;
  method?: string;
  fields?: InputProps[];
  buttons?: ButtonProps[];
  content?: string;
  onSubmit?: (values: FormValues, event: SubmitEvent) => void;
}

export default class Form extends Block<FormProps> {
  static componentName = 'Form';

  protected template = `
    <form
      {{#if className}}class="{{className}}"{{/if}}
      {{#if id}}id="{{id}}"{{/if}}
      {{#if action}}action="{{action}}"{{/if}}
      {{#if method}}method="{{method}}"{{/if}}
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
          className=className
          onInput=onInput
          onChange=onChange
        }}}
      {{/each}}

      {{#if content}}{{{ content }}}{{/if}}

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
      if (!this.props.onSubmit) {
        return;
      }

      event.preventDefault();
      this.props.onSubmit(this.getValues(), event as SubmitEvent);
    },
  };

  public getValues(): FormValues {
    const formElement = this.element();

    if (!(formElement instanceof HTMLFormElement)) {
      return {};
    }

    const values: FormValues = {};

    new FormData(formElement).forEach((value, key) => {
      if (typeof value === 'string') {
        values[key] = value;
      }
    });

    return values;
  }
}
