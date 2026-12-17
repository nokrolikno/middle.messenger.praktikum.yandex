import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';

export interface MessageProps extends BlockOwnProps {
  text?: string;
  time?: string;
  own?: boolean;
  initials?: string;
  color?: string;
  className?: string;
}

export default class Message extends Block<MessageProps> {
  static componentName = 'Message';

  protected template = `
    <div class="message{{#if own}} message--own{{/if}}{{#if className}} {{className}}{{/if}}">
      {{#unless own}}
        {{{ Avatar
          className="message__avatar"
          size="sm"
          initials=initials
          color=color
        }}}
      {{/unless}}

      <div class="message__content">
        <div class="message__bubble">
          <p class="message__text">{{text}}</p>

          <span class="message__meta">
            <time class="message__time">{{time}}</time>

            {{#if own}}
              {{{ Icon className="message__status" name="checks" size="xs" }}}
            {{/if}}
          </span>
        </div>
      </div>
    </div>
  `;
}
