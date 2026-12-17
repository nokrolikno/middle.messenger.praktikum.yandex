import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';

export interface HeaderProps extends BlockOwnProps {
  className?: string;
}

export default class Header extends Block<HeaderProps> {
  static componentName = 'Header';

  protected template = `
    <header class="header{{#if className}} {{className}}{{/if}}">
      <a class="header__logo-link" href="/" aria-label="Чё надо? — на главную">
        {{{ Logo className="header__logo" }}}
      </a>

      <div class="header__auth">
        {{{ Button className="header__login" href="/login" text="Войти" }}}
        <a class="header__register" href="/registration">Нет аккаунта? Зарегистрироваться</a>
      </div>
    </header>
  `;
}
