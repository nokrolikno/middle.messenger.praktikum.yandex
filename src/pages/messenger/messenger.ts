import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';
import type { ActiveChat, Chat, ChatMessage, User } from '../../models/messenger';
import type { FieldBlurHandler } from '../../types/forms';
import type { FormSubmitHandler } from '../../components/form/form';

export interface MessengerPageProps extends BlockOwnProps {
  currentUser: User;
  chats: Chat[];
  activeChat: ActiveChat;
  messages: ChatMessage[];
  onProfileSubmit?: FormSubmitHandler;
  onProfileBlur?: FieldBlurHandler;
  onMessageSubmit?: FormSubmitHandler;
  onMessageBlur?: FieldBlurHandler;
  onSearchSubmit?: FormSubmitHandler;
  onSelectChat?: (chatId: string) => void;
}

export default class MessengerPage extends Block<MessengerPageProps> {
  protected template = `
    <div class="messenger">
      {{{ ChatSidebar
        className="messenger__sidebar"
        currentUser=currentUser
        chats=chats
        onSearchSubmit=onSearchSubmit
        onSelectChat=onSelectChat
      }}}

      <main class="messenger__main">
        {{{ ProfileEdit
          id="profile"
          user=currentUser
          backHref="#"
          cancelHref="#"
          onSubmit=onProfileSubmit
          onFieldBlur=onProfileBlur
        }}}
        {{{ Chat
          activeChat=activeChat
          messages=messages
          onSendMessage=onMessageSubmit
          onMessageBlur=onMessageBlur
        }}}
      </main>
    </div>
  `;
}
