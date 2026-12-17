import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';
import type { User } from '../../models/messenger';
import type { FieldBlurHandler } from '../../types/forms';
import type { FormSubmitHandler } from '../../components/form/form';

export interface SettingsPageProps extends BlockOwnProps {
  user: User;
  onSubmit?: FormSubmitHandler;
  onFieldBlur?: FieldBlurHandler;
}

export default class SettingsPage extends Block<SettingsPageProps> {
  protected template = `
    <main class="settings">
      {{{ ProfileEdit
        open=true
        user=user
        backHref="/messenger"
        cancelHref="/messenger"
        onSubmit=onSubmit
        onFieldBlur=onFieldBlur
      }}}
    </main>
  `;
}
