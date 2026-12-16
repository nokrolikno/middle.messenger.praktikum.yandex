import { Block } from '../../core';
import type { BlockOwnProps, EventListType } from '../../core';

export interface InputProps extends BlockOwnProps {
  id?: string;
  name?: string;
  label?: string;
  type?: string;
  value?: string;
  placeholder?: string;
  autocomplete?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  onInput?: (value: string, event: Event) => void;
  onChange?: (value: string, event: Event) => void;
}

export default class Input extends Block<InputProps> {
  static componentName = 'Input';

  protected template = `
    <div class="field{{#if className}} {{className}}{{/if}}">
      <label class="field__label" for="{{id}}">{{label}}</label>

      <input
        class="field__input"
        id="{{id}}"
        type="{{#if type}}{{type}}{{else}}text{{/if}}"
        name="{{name}}"
        value="{{value}}"
        {{#if placeholder}}placeholder="{{placeholder}}"{{/if}}
        autocomplete="{{autocomplete}}"
        {{#if required}}required{{/if}}
        {{#if disabled}}disabled{{/if}}
      >
    </div>
  `;

  protected events: EventListType = {
    input: (event) => {
      this.props.onInput?.(this.readValue(), event);
    },
    change: (event) => {
      this.props.onChange?.(this.readValue(), event);
    },
  };

  public getValue(): string {
    return this.readValue();
  }

  public setValue(value: string): void {
    const input = this.element()?.querySelector<HTMLInputElement>('.field__input');

    if (input) {
      input.value = value;
    }
  }

  private readValue(): string {
    return this.element()?.querySelector<HTMLInputElement>('.field__input')?.value ?? '';
  }
}
