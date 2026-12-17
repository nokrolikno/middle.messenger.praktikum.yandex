import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';
import type { ActiveChat, ChatMessage } from '../../models/messenger';
import type { FieldBlurHandler } from '../../types/forms';
import type { FormSubmitHandler } from '../../components/form/form';

export interface ChatProps extends BlockOwnProps {
  className?: string;
  activeChat: ActiveChat;
  messages: ChatMessage[];
  onSendMessage?: FormSubmitHandler;
  onMessageBlur?: FieldBlurHandler;
}

export default class Chat extends Block<ChatProps> {
  static componentName = 'Chat';

  protected template = `
    <section class="chat{{#if className}} {{className}}{{/if}}">
      <header class="chat__header">
        <div class="chat__peer">
          {{{ Avatar
            className="chat__avatar"
            initials=activeChat.initials
            color=activeChat.color
            online=activeChat.online
          }}}

          <div class="chat__peer-info">
            <h1 class="chat__peer-name">{{activeChat.name}}</h1>
            <p class="chat__peer-status">{{activeChat.status}}</p>
          </div>
        </div>

        <div class="chat__actions">
          {{{ IconButton className="chat__action" icon="search" label="Поиск в чате" }}}
          {{{ IconButton className="chat__action" icon="more" label="Действия с чатом" }}}
        </div>
      </header>

      <div class="chat__body">
        <div class="chat__date">
          <span class="chat__date-label">Сегодня</span>
        </div>

        <ul class="chat__messages">
          {{#each messages}}
            <li class="chat__message">
              {{{ Message
                text=text
                time=time
                own=own
                initials=initials
                color=color
              }}}
            </li>
          {{/each}}
        </ul>
      </div>

      {{{ Composer
        className="chat__composer"
        onSubmit=onSendMessage
        onFieldBlur=onMessageBlur
      }}}
    </section>
  `;

  private scrollFrame: number | null = null;

  protected componentDidMount(): void {
    this.scrollFrame = requestAnimationFrame(() => {
      this.scrollFrame = null;
      this.scrollToBottom();
      this.focusComposer();
    });
  }

  protected componentDidUpdate(): void {
    this.scrollToBottom();
    this.focusComposer();
  }

  protected componentWillUnmount(): void {
    if (this.scrollFrame !== null) {
      cancelAnimationFrame(this.scrollFrame);
      this.scrollFrame = null;
    }
  }

  private scrollToBottom(): void {
    const body = this.element()?.querySelector<HTMLElement>('.chat__body');

    if (body) {
      body.scrollTop = body.scrollHeight;
    }
  }

  private focusComposer(): void {
    this.element()
      ?.querySelector<HTMLTextAreaElement>('.composer__input')
      ?.focus({ preventScroll: true });
  }
}
