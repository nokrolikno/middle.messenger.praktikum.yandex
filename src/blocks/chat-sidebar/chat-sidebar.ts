import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';
import type { Chat, User } from '../../models/messenger';
import type { FormSubmitHandler } from '../../components/form/form';

export interface ChatSidebarProps extends BlockOwnProps {
  className?: string;
  currentUser: User;
  chats: Chat[];
  onSearchSubmit?: FormSubmitHandler;
  onSelectChat?: (chatId: string) => void;
}

export default class ChatSidebar extends Block<ChatSidebarProps> {
  static componentName = 'ChatSidebar';

  protected template = `
    <aside class="chat-sidebar{{#if className}} {{className}}{{/if}}">
      <header class="chat-sidebar__header">
        <a
          class="chat-sidebar__profile-link"
          href="#profile"
          aria-label="Редактировать профиль"
        >
          {{{ Profile user=currentUser }}}
        </a>

        {{{ IconButton
          className="chat-sidebar__edit"
          href="/settings"
          icon="edit"
          label="Открыть настройки профиля"
        }}}
      </header>

      {{#Form className="chat-sidebar__search" role="search" onSubmit=onSearchSubmit}}
        {{{ Search placeholder="Поиск по чатам" }}}
      {{/Form}}

      <nav class="chat-sidebar__nav" aria-label="Список чатов">
        <ul class="chat-sidebar__list">
          {{#each chats}}
            <li class="chat-sidebar__item">
              {{{ ChatItem
                id=id
                name=name
                initials=initials
                color=color
                online=online
                preview=preview
                time=time
                unread=unread
                active=active
                onSelect=../onSelectChat
              }}}
            </li>
          {{/each}}
        </ul>
      </nav>
    </aside>
  `;
}
