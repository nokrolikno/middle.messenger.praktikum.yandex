import Block from '../../core/Block';
import type { BlockOwnProps, EventListType } from '../../core/Block';
import type { FieldBlurHandler } from '../../types/forms';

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
  error?: string;
  className?: string;
  wrapperClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
  onInput?: (value: string, event: Event, field: Input) => void;
  onChange?: (value: string, event: Event, field: Input) => void;
  onBlur?: FieldBlurHandler;
}

export default class Input extends Block<InputProps> {
  static componentName = 'Input';

  private inputElement: HTMLInputElement | null = null;

  protected template = `
    <div class="{{#if wrapperClassName}}{{wrapperClassName}}{{else}}field{{/if}}{{#if className}} {{className}}{{/if}}">
      {{#if label}}
        <label class="{{#if labelClassName}}{{labelClassName}}{{else}}field__label{{/if}}" for="{{id}}">{{label}}</label>
      {{/if}}

      <input
        class="{{#if inputClassName}}{{inputClassName}}{{else}}field__input{{/if}}"
        id="{{id}}"
        type="{{#if type}}{{type}}{{else}}text{{/if}}"
        name="{{name}}"
        value="{{value}}"
        {{#if placeholder}}placeholder="{{placeholder}}"{{/if}}
        autocomplete="{{autocomplete}}"
        {{#if required}}required{{/if}}
        {{#if disabled}}disabled{{/if}}
        {{#if error}}aria-invalid="true"{{/if}}
      >

      {{#if error}}
        <span class="field__error" role="alert">{{error}}</span>
      {{/if}}
    </div>
  `;

  protected events: EventListType = {
    input: (event) => {
      this.props.onInput?.(this.readValue(), event, this);
    },
    change: (event) => {
      this.props.onChange?.(this.readValue(), event, this);
    },
  };

  protected componentDidMount(): void {
    const input = this.element()?.querySelector<HTMLInputElement>('input');

    if (input) {
      this.inputElement = input;
      input.addEventListener('blur', this.handleBlur);
    }
  }

  protected componentWillUnmount(): void {
    this.inputElement?.removeEventListener('blur', this.handleBlur);
    this.inputElement = null;
  }

  public getFieldName(): string {
    return this.props.name ?? '';
  }

  public getValue(): string {
    return this.readValue();
  }

  public setValue(value: string): void {
    const input = this.element()?.querySelector<HTMLInputElement>('input');

    if (input) {
      input.value = value;
    }
  }

  public setError(error?: string): void {
    const nextError = error || undefined;

    if (this.props.error === nextError) {
      return;
    }

    const value = this.readValue();
    this.setProps({ value, error: nextError } as Partial<InputProps>);
  }

  private readonly handleBlur = (event: FocusEvent): void => {
    this.props.onBlur?.(this.readValue(), event, this);
  };

  private readValue(): string {
    return this.element()?.querySelector<HTMLInputElement>('input')?.value ?? '';
  }
}
