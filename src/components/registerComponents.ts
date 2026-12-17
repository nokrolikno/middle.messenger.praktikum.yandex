import { registerComponent } from '../core/registerComponent';
import Avatar from './avatar/avatar';
import Button from './button/button';
import ErrorPage from './error-page/error-page';
import FloatingContent from './floating-content/floating-content';
import Footer from './footer/footer';
import Form from './form/form';
import Header from './header/header';
import Icon from './icon/icon';
import IconButton from './icon-button/icon-button';
import Input from './input/input';
import Logo from './logo/logo';
import Message from './message/message';
import Search from './search/search';
import Textarea from './textarea/textarea';
import Chat from '../blocks/chat/chat';
import ChatItem from '../blocks/chat-item/chat-item';
import ChatSidebar from '../blocks/chat-sidebar/chat-sidebar';
import Composer from '../blocks/composer/composer';
import Profile from '../blocks/profile/profile';
import ProfileEdit from '../blocks/profile-edit/profile-edit';

let registered = false;

export function registerComponents(): void {
  if (registered) {
    return;
  }

  registered = true;

  registerComponent(Avatar);
  registerComponent(Button);
  registerComponent(ErrorPage);
  registerComponent(FloatingContent);
  registerComponent(Footer);
  registerComponent(Form);
  registerComponent(Header);
  registerComponent(Icon);
  registerComponent(IconButton);
  registerComponent(Input);
  registerComponent(Logo);
  registerComponent(Message);
  registerComponent(Search);
  registerComponent(Textarea);
  registerComponent(Chat);
  registerComponent(ChatItem);
  registerComponent(ChatSidebar);
  registerComponent(Composer);
  registerComponent(Profile);
  registerComponent(ProfileEdit);
}
