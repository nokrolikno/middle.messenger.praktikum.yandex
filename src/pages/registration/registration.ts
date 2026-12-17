import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';
import type { FieldBlurHandler } from '../../types/forms';
import type { FormSubmitHandler } from '../../components/form/form';

export interface RegistrationPageProps extends BlockOwnProps {
  onSubmit?: FormSubmitHandler;
  onFieldBlur?: FieldBlurHandler;
}

export default class RegistrationPage extends Block<RegistrationPageProps> {
  protected template = `
    <main class="registration">
      {{#FloatingContent className="registration__card"}}
        {{#Form className="registration__form" action="/messenger" method="get" onSubmit=onSubmit}}
          <h1 class="registration__title">Регистрация</h1>

          {{{ Input
            wrapperClassName="registration__field"
            labelClassName="registration__label"
            inputClassName="registration__input"
            id="registration-first-name"
            name="first_name"
            label="Имя"
            type="text"
            autocomplete="given-name"
            required=true
            onBlur=onFieldBlur
          }}}

          {{{ Input
            wrapperClassName="registration__field"
            labelClassName="registration__label"
            inputClassName="registration__input"
            id="registration-second-name"
            name="second_name"
            label="Фамилия"
            type="text"
            autocomplete="family-name"
            required=true
            onBlur=onFieldBlur
          }}}

          {{{ Input
            wrapperClassName="registration__field"
            labelClassName="registration__label"
            inputClassName="registration__input"
            id="registration-login"
            name="login"
            label="Логин"
            type="text"
            autocomplete="username"
            required=true
            onBlur=onFieldBlur
          }}}

          {{{ Input
            wrapperClassName="registration__field"
            labelClassName="registration__label"
            inputClassName="registration__input"
            id="registration-email"
            name="email"
            label="Email"
            type="email"
            autocomplete="email"
            required=true
            onBlur=onFieldBlur
          }}}

          {{{ Input
            wrapperClassName="registration__field"
            labelClassName="registration__label"
            inputClassName="registration__input"
            id="registration-password"
            name="password"
            label="Пароль"
            type="password"
            autocomplete="new-password"
            required=true
            onBlur=onFieldBlur
          }}}

          {{{ Input
            wrapperClassName="registration__field"
            labelClassName="registration__label"
            inputClassName="registration__input"
            id="registration-phone"
            name="phone"
            label="Телефон"
            type="tel"
            autocomplete="tel"
            required=true
            onBlur=onFieldBlur
          }}}

          {{{ Button className="registration__submit" type="submit" text="Зарегистрироваться" }}}

          <a class="registration__login" href="/login">Уже есть аккаунт?</a>
        {{/Form}}
      {{/FloatingContent}}
    </main>
  `;
}
