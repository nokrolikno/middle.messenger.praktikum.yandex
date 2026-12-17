import Block from '../../core/Block';
import type { BlockOwnProps, EventListType } from '../../core/Block';

export interface ChatItemProps extends BlockOwnProps {
  id?: string;
  name?: string;
  initials?: string;
  color?: string;
  online?: boolean;
  preview?: string;
  time?: string;
  unread?: number;
  active?: boolean;
  onSelect?: (chatId: string) => void;
}

export default class ChatItem extends Block<ChatItemProps> {
  static componentName = 'ChatItem';

  protected template = `
    <a
      class="chat-item{{#if active}} chat-item--active{{/if}}"
      href="#"
      {{#if active}}aria-current="true"{{/if}}
    >
      {{{ Avatar
        className="chat-item__avatar"
        initials=initials
        color=color
        online=online
      }}}

      <span class="chat-item__body">
        <span class="chat-item__row">
          <span class="chat-item__name">{{name}}</span>
          <span class="chat-item__time">{{time}}</span>
        </span>

        <span class="chat-item__row">
          <span class="chat-item__preview{{#if unread}} chat-item__preview--unread{{/if}}">{{preview}}</span>

          {{#if unread}}
            <span class="chat-item__badge" aria-label="{{unread}} новых сообщений">{{unread}}</span>
          {{/if}}
        </span>
      </span>
    </a>
  `;

  protected events: EventListType = {
    click: (event) => {
      event.preventDefault();

      if (this.props.id) {
        this.props.onSelect?.(this.props.id);
      }
    },
  };
}
