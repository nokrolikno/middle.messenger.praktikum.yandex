import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';
import type { FieldBlurHandler } from '../../types/forms';
import type { FormSubmitHandler } from '../../components/form/form';

export interface LoginPageProps extends BlockOwnProps {
  onSubmit?: FormSubmitHandler;
  onFieldBlur?: FieldBlurHandler;
}

export default class LoginPage extends Block<LoginPageProps> {
  protected template = `
    <main class="login">
      {{#FloatingContent className="login__card"}}
        {{#Form className="login__form" action="/messenger" method="get" onSubmit=onSubmit}}
          <h1 class="login__title">Вход</h1>

          {{{ Input
            wrapperClassName="login__field"
            labelClassName="login__label"
            inputClassName="login__input"
            id="login-login"
            name="login"
            label="Логин"
            type="text"
            autocomplete="username"
            required=true
            onBlur=onFieldBlur
          }}}

          {{{ Input
            wrapperClassName="login__field"
            labelClassName="login__label"
            inputClassName="login__input"
            id="login-password"
            name="password"
            label="Пароль"
            type="password"
            autocomplete="current-password"
            required=true
            onBlur=onFieldBlur
          }}}

          {{{ Button className="login__submit" type="submit" text="Войти" }}}

          <a class="login__register" href="/registration">Нет аккаунта?</a>
        {{/Form}}
      {{/FloatingContent}}
    </main>
  `;
}
