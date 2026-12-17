import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';
import type { User } from '../../models/messenger';

export interface ProfileProps extends BlockOwnProps {
  user: User;
  className?: string;
}

export default class Profile extends Block<ProfileProps> {
  static componentName = 'Profile';

  protected template = `
    <div class="profile{{#if className}} {{className}}{{/if}}">
      {{{ Avatar
        className="profile__avatar"
        size="lg"
        src=user.avatar
        initials=user.initials
        color=user.color
        online=user.online
      }}}

      <div class="profile__info">
        <span class="profile__name">{{user.name}}</span>
        <span class="profile__status">{{user.status}}</span>
      </div>
    </div>
  `;
}
