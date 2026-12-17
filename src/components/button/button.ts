import Block from '../../core/Block';
import type { BlockOwnProps, EventListType } from '../../core/Block';

export interface ButtonProps extends BlockOwnProps {
  text?: string;
  href?: string;
  type?: string;
  className?: string;
  disabled?: boolean;
  onClick?: (event: MouseEvent) => void;
}

export default class Button extends Block<ButtonProps> {
  static componentName = 'Button';

  protected template = `
    {{#if href}}
      <a
        class="button{{#if className}} {{className}}{{/if}}"
        href="{{href}}"
        {{#if disabled}}aria-disabled="true" tabindex="-1"{{/if}}
      >{{text}}</a>
    {{else}}
      <button
        class="button{{#if className}} {{className}}{{/if}}"
        type="{{#if type}}{{type}}{{else}}button{{/if}}"
        {{#if disabled}}disabled{{/if}}
      >{{text}}</button>
    {{/if}}
  `;

  protected events: EventListType = {
    click: (event) => {
      if (this.props.disabled) {
        event.preventDefault();
        return;
      }

      this.props.onClick?.(event as MouseEvent);
    },
  };
}
