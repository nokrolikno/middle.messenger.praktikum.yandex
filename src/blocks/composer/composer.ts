import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';
import type { FieldBlurHandler } from '../../types/forms';
import type { FormSubmitHandler } from '../../components/form/form';

export interface ComposerProps extends BlockOwnProps {
  className?: string;
  onSubmit?: FormSubmitHandler;
  onFieldBlur?: FieldBlurHandler;
}

export default class Composer extends Block<ComposerProps> {
  static componentName = 'Composer';

  protected template = `
    {{#Form className=className onSubmit=onSubmit}}
      {{{ IconButton
        className="composer__attach"
        icon="paperclip"
        label="Прикрепить файл"
      }}}

      {{{ Textarea
        wrapperClassName="composer__field"
        labelHidden=true
        label="Сообщение"
        inputClassName="composer__input"
        name="message"
        rows="1"
        placeholder="Сообщение…"
        submitOnEnter=true
        autoResize=true
        onBlur=onFieldBlur
      }}}

      {{{ IconButton
        className="composer__emoji"
        icon="smile"
        label="Вставить эмодзи"
      }}}

      {{{ IconButton
        className="composer__send"
        icon="send"
        label="Отправить сообщение"
        type="submit"
      }}}
    {{/Form}}
  `;

  constructor(props: ComposerProps = {}) {
    super({
      ...props,
      className: props.className ? `composer ${props.className}` : 'composer',
    });
  }
}
