import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';

export interface AvatarProps extends BlockOwnProps {
  size?: string;
  color?: string;
  className?: string;
  src?: string;
  initials?: string;
  online?: boolean;
}

export default class Avatar extends Block<AvatarProps> {
  static componentName = 'Avatar';

  protected template = `
    <span
      class="avatar{{#if size}} avatar--{{size}}{{/if}}{{#if color}} avatar--{{color}}{{/if}}{{#if className}} {{className}}{{/if}}"
      aria-hidden="true"
    >
      {{#if src}}
        <img class="avatar__image" src="{{src}}" alt="">
      {{else}}
        <span class="avatar__initials">{{initials}}</span>
      {{/if}}

      {{#if online}}
        <span class="avatar__online"></span>
      {{/if}}
    </span>
  `;
}
