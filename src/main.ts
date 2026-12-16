import Handlebars from 'handlebars';
import './index.scss';
import logoPartial from './blocks/logo/logo.hbs?raw';
import headerPartial from './blocks/header/header.hbs?raw';
import footerPartial from './blocks/footer/footer.hbs?raw';
import buttonPartial from './blocks/button/button.hbs?raw';
import floatingContentPartial from './blocks/floating-content/floating-content.hbs?raw';
import iconPartial from './blocks/icon/icon.hbs?raw';
import iconButtonPartial from './blocks/icon-button/icon-button.hbs?raw';
import avatarPartial from './blocks/avatar/avatar.hbs?raw';
import searchPartial from './blocks/search/search.hbs?raw';
import fieldPartial from './blocks/field/field.hbs?raw';
import profilePartial from './blocks/profile/profile.hbs?raw';
import profileEditPartial from './blocks/profile-edit/profile-edit.hbs?raw';
import chatItemPartial from './blocks/chat-item/chat-item.hbs?raw';
import chatSidebarPartial from './blocks/chat-sidebar/chat-sidebar.hbs?raw';
import messagePartial from './blocks/message/message.hbs?raw';
import composerPartial from './blocks/composer/composer.hbs?raw';
import chatPartial from './blocks/chat/chat.hbs?raw';
import errorPagePartial from './blocks/error-page/error-page.hbs?raw';
import logoUrl from './blocks/logo/logo.svg?url';
import heroImageUrl from './pages/landing/photos.jpg?url';
import landingTemplate from './pages/landing/landing.hbs?raw';
import loginTemplate from './pages/login/login.hbs?raw';
import registrationTemplate from './pages/registration/registration.hbs?raw';
import messengerTemplate from './pages/messenger/messenger.hbs?raw';
import settingsTemplate from './pages/settings/settings.hbs?raw';
import notFoundTemplate from './pages/not-found/not-found.hbs?raw';
import internalErrorTemplate from './pages/internal-error/internal-error.hbs?raw';
import { messengerMock } from './mocks/messenger';
import { renderTemplate } from './utils/render';
import './components';

Handlebars.registerPartial('logo', logoPartial);
Handlebars.registerPartial('header', headerPartial);
Handlebars.registerPartial('footer', footerPartial);
Handlebars.registerPartial('button', buttonPartial);
Handlebars.registerPartial('floating-content', floatingContentPartial);
Handlebars.registerPartial('icon', iconPartial);
Handlebars.registerPartial('icon-button', iconButtonPartial);
Handlebars.registerPartial('avatar', avatarPartial);
Handlebars.registerPartial('search', searchPartial);
Handlebars.registerPartial('field', fieldPartial);
Handlebars.registerPartial('profile', profilePartial);
Handlebars.registerPartial('profile-edit', profileEditPartial);
Handlebars.registerPartial('chat-item', chatItemPartial);
Handlebars.registerPartial('chat-sidebar', chatSidebarPartial);
Handlebars.registerPartial('message', messagePartial);
Handlebars.registerPartial('composer', composerPartial);
Handlebars.registerPartial('chat', chatPartial);
Handlebars.registerPartial('error-page', errorPagePartial);

Handlebars.registerHelper('logoSrc', () => logoUrl);
Handlebars.registerHelper('heroImageSrc', () => heroImageUrl);

type RouteConfig = {
  template: string;
  data?: Record<string, unknown>;
};

const routes: Record<string, RouteConfig> = {
  '/login': { template: loginTemplate },
  '/registration': { template: registrationTemplate },
  '/messenger': { template: messengerTemplate, data: messengerMock },
  '/settings': { template: settingsTemplate, data: messengerMock },
  '/not_found': { template: notFoundTemplate },
  '/internal_error': { template: internalErrorTemplate },
};

const path = window.location.pathname.replace(/\/+$/, '') || '/';
const route = routes[path] ?? { template: landingTemplate };

renderTemplate(
  document.querySelector<HTMLDivElement>('#app')!,
  route.template,
  route.data,
);
