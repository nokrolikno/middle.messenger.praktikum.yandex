import type Block from '../core/Block';
import type { BlockOwnProps } from '../core/Block';
import { MessengerModel } from '../models/messenger';
import LandingPage from '../pages/landing/landing';
import NotFoundPage from '../pages/not-found/not-found';
import InternalErrorPage from '../pages/internal-error/internal-error';
import { LoginController } from './LoginController';
import { RegistrationController } from './RegistrationController';
import { MessengerController } from './MessengerController';
import { SettingsController } from './SettingsController';

type PageFactory = () => Block<BlockOwnProps>;

export class AppController {
  private readonly model = new MessengerModel();

  private currentPage: Block<BlockOwnProps> | null = null;

  private readonly root: Element;

  constructor(root: Element) {
    this.root = root;
  }

  public start(): void {
    document.addEventListener('click', this.handleDocumentClick);
    window.addEventListener('popstate', this.handlePopState);
    this.renderRoute();
  }

  private readonly navigate = (path: string): void => {
    window.history.pushState({}, '', path);
    this.renderRoute();
  };

  private readonly handlePopState = (): void => {
    this.renderRoute();
  };

  private readonly handleDocumentClick = (event: MouseEvent): void => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = event.target;

    if (!(target instanceof Element)) {
      return;
    }

    const link = target.closest<HTMLAnchorElement>('a[href]');

    if (!link || link.target || link.hasAttribute('download')) {
      return;
    }

    const href = link.getAttribute('href');

    if (!href || !href.startsWith('/') || href.startsWith('//')) {
      return;
    }

    event.preventDefault();
    this.navigate(href);
  };

  private renderRoute(): void {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    const page = this.resolveRoute(path)();
    const element = page.element();

    this.currentPage?.destroy();
    this.currentPage = page;

    if (element) {
      this.root.replaceChildren(element);
    } else {
      this.root.replaceChildren();
    }
  }

  private resolveRoute(path: string): PageFactory {
    switch (path) {
      case '/login':
        return () => new LoginController(this.navigate).createView();
      case '/registration':
        return () => new RegistrationController(this.navigate).createView();
      case '/messenger':
        return () => new MessengerController(this.model).createView();
      case '/settings':
        return () => new SettingsController(this.model).createView();
      case '/not_found':
        return () => new NotFoundPage();
      case '/internal_error':
        return () => new InternalErrorPage();
      case '/':
        return () => new LandingPage();
      default:
        return () => new NotFoundPage();
    }
  }
}
