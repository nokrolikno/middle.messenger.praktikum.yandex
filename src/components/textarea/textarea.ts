import Block from '../../core/Block';
import type { BlockOwnProps, EventListType } from '../../core/Block';
import type { FieldBlurHandler } from '../../types/forms';

export interface TextareaProps extends BlockOwnProps {
  id?: string;
  name?: string;
  label?: string;
  labelHidden?: boolean;
  value?: string;
  placeholder?: string;
  rows?: string | number;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  className?: string;
  wrapperClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
  submitOnEnter?: boolean;
  autoResize?: boolean;
  onInput?: (value: string, event: Event, field: Textarea) => void;
  onChange?: (value: string, event: Event, field: Textarea) => void;
  onBlur?: FieldBlurHandler;
}

export default class Textarea extends Block<TextareaProps> {
  static componentName = 'Textarea';

  private textareaElement: HTMLTextAreaElement | null = null;

  protected template = `
    <label class="{{#if wrapperClassName}}{{wrapperClassName}}{{else}}field{{/if}}{{#if className}} {{className}}{{/if}}"{{#if id}} for="{{id}}"{{/if}}>
      {{#if label}}
        <span class="{{#if labelHidden}}visually-hidden{{else}}{{#if labelClassName}}{{labelClassName}}{{else}}field__label{{/if}}{{/if}}">{{label}}</span>
      {{/if}}

      <textarea
        class="{{#if inputClassName}}{{inputClassName}}{{else}}field__input{{/if}}"
        {{#if id}}id="{{id}}"{{/if}}
        name="{{name}}"
        rows="{{#if rows}}{{rows}}{{else}}1{{/if}}"
        placeholder="{{placeholder}}"
        {{#if required}}required{{/if}}
        {{#if disabled}}disabled{{/if}}
        {{#if error}}aria-invalid="true"{{/if}}
      >{{value}}</textarea>

      {{#if error}}
        <span class="field__error" role="alert">{{error}}</span>
      {{/if}}
    </label>
  `;

  protected events: EventListType = {
    input: (event) => {
      this.resize();
      this.props.onInput?.(this.readValue(), event, this);
    },
    change: (event) => {
      this.props.onChange?.(this.readValue(), event, this);
    },
  };

  protected componentDidMount(): void {
    const textarea = this.element()?.querySelector<HTMLTextAreaElement>('textarea');

    if (textarea) {
      this.textareaElement = textarea;
      textarea.addEventListener('blur', this.handleBlur);
      textarea.addEventListener('keydown', this.handleKeyDown);
      this.resize();
    }
  }

  protected componentWillUnmount(): void {
    this.textareaElement?.removeEventListener('blur', this.handleBlur);
    this.textareaElement?.removeEventListener('keydown', this.handleKeyDown);
    this.textareaElement = null;
  }

  public getFieldName(): string {
    return this.props.name ?? '';
  }

  public getValue(): string {
    return this.readValue();
  }

  public setValue(value: string): void {
    const textarea = this.element()?.querySelector<HTMLTextAreaElement>('textarea');

    if (textarea) {
      textarea.value = value;
    }
  }

  public setError(error?: string): void {
    const nextError = error || undefined;

    if (this.props.error === nextError) {
      return;
    }

    const value = this.readValue();
    this.setProps({ value, error: nextError } as Partial<TextareaProps>);
  }

  private readonly handleBlur = (event: FocusEvent): void => {
    this.props.onBlur?.(this.readValue(), event, this);
  };

  private readonly handleKeyDown = (event: KeyboardEvent): void => {
    if (
      !this.props.submitOnEnter ||
      event.key !== 'Enter' ||
      event.shiftKey ||
      event.isComposing
    ) {
      return;
    }

    event.preventDefault();
    this.textareaElement?.form?.requestSubmit();
  };

  private resize(): void {
    const textarea = this.textareaElement;

    if (!this.props.autoResize || !textarea || textarea.offsetHeight === 0) {
      return;
    }

    textarea.style.height = 'auto';
    const borderHeight = textarea.offsetHeight - textarea.clientHeight;
    textarea.style.height = `${textarea.scrollHeight + borderHeight}px`;
  }

  private readValue(): string {
    return this.element()?.querySelector<HTMLTextAreaElement>('textarea')?.value ?? '';
  }
}
