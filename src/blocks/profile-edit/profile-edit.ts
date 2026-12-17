import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';
import type { User } from '../../models/messenger';
import type { FieldBlurHandler } from '../../types/forms';
import type { FormSubmitHandler } from '../../components/form/form';

export interface ProfileEditProps extends BlockOwnProps {
  className?: string;
  id?: string;
  open?: boolean;
  user: User;
  backHref?: string;
  cancelHref?: string;
  onFieldBlur?: FieldBlurHandler;
  onSubmit?: FormSubmitHandler;
}

export default class ProfileEdit extends Block<ProfileEditProps> {
  static componentName = 'ProfileEdit';

  protected template = `
    <section
      class="profile-edit{{#if open}} profile-edit--open{{/if}}{{#if className}} {{className}}{{/if}}"
      id="{{#if id}}{{id}}{{else}}profile{{/if}}"
    >
      <header class="profile-edit__header">
        {{{ IconButton
          className="profile-edit__back"
          href=backHref
          icon="back"
          label="Вернуться к чату"
        }}}

        <div class="profile-edit__heading">
          {{#if open}}
            <h1 class="profile-edit__title">Редактировать профиль</h1>
          {{else}}
            <h2 class="profile-edit__title">Редактировать профиль</h2>
          {{/if}}
          <p class="profile-edit__subtitle">Измените личные данные и сохраните изменения</p>
        </div>
      </header>

      <div class="profile-edit__body">
        {{#FloatingContent className="profile-edit__card"}}
          {{#Form className="profile-edit__form" action="#" method="post" onSubmit=onSubmit}}
            <div class="profile-edit__avatar-row">
              {{{ Avatar
                className="profile-edit__avatar-image"
                size="xl"
                src=user.avatar
                initials=user.initials
                color=user.color
                online=user.online
              }}}

              <div class="profile-edit__avatar-info">
                <span class="profile-edit__avatar-name">{{user.name}}</span>
                <span class="profile-edit__avatar-hint">JPG или PNG, до 5 МБ</span>

                <label class="profile-edit__upload">
                  <input
                    class="visually-hidden"
                    type="file"
                    name="avatar"
                    accept="image/png, image/jpeg"
                  >
                  {{{ Icon className="profile-edit__upload-icon" name="camera" size="sm" }}}
                  <span>Загрузить фото</span>
                </label>
              </div>
            </div>

            <div class="profile-edit__fields">
              {{{ Input
                className="profile-edit__field"
                id="profile-first-name"
                name="first_name"
                label="Имя"
                value=user.firstName
                autocomplete="given-name"
                required=true
                onBlur=onFieldBlur
              }}}

              {{{ Input
                className="profile-edit__field"
                id="profile-last-name"
                name="second_name"
                label="Фамилия"
                value=user.lastName
                autocomplete="family-name"
                required=true
                onBlur=onFieldBlur
              }}}

              {{{ Input
                className="profile-edit__field"
                id="profile-display-name"
                name="display_name"
                label="Отображаемое имя"
                value=user.displayName
                autocomplete="nickname"
                onBlur=onFieldBlur
              }}}

              {{{ Input
                className="profile-edit__field"
                id="profile-login"
                name="login"
                label="Логин"
                value=user.login
                autocomplete="username"
                required=true
                onBlur=onFieldBlur
              }}}

              {{{ Input
                className="profile-edit__field"
                id="profile-email"
                name="email"
                label="Email"
                type="email"
                value=user.email
                autocomplete="email"
                required=true
                onBlur=onFieldBlur
              }}}

              {{{ Input
                className="profile-edit__field"
                id="profile-phone"
                name="phone"
                label="Телефон"
                type="tel"
                value=user.phone
                autocomplete="tel"
                required=true
                onBlur=onFieldBlur
              }}}
            </div>

            <fieldset class="profile-edit__passwords">
              <legend class="profile-edit__passwords-title">Изменить пароль</legend>
              <p class="profile-edit__passwords-hint">
                Заполните поля, только если хотите сменить пароль.
              </p>

              <div class="profile-edit__fields">
                {{{ Input
                  className="profile-edit__field"
                  id="profile-old-password"
                  name="old_password"
                  label="Текущий пароль"
                  type="password"
                  autocomplete="current-password"
                  onBlur=onFieldBlur
                }}}

                {{{ Input
                  className="profile-edit__field"
                  id="profile-new-password"
                  name="new_password"
                  label="Новый пароль"
                  type="password"
                  autocomplete="new-password"
                  onBlur=onFieldBlur
                }}}
              </div>
            </fieldset>

            <footer class="profile-edit__actions">
              {{{ Button
                className="profile-edit__cancel button--secondary"
                href=cancelHref
                text="Отмена"
              }}}

              {{{ Button
                className="profile-edit__save"
                type="submit"
                text="Сохранить"
              }}}
            </footer>
          {{/Form}}
        {{/FloatingContent}}
      </div>
    </section>
  `;
}
