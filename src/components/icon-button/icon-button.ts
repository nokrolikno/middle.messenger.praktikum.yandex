import Block from '../../core/Block';
import type { BlockOwnProps, EventListType } from '../../core/Block';

export interface IconButtonProps extends BlockOwnProps {
  href?: string;
  type?: string;
  icon?: string;
  label?: string;
  title?: string;
  className?: string;
  onClick?: (event: MouseEvent) => void;
}

export default class IconButton extends Block<IconButtonProps> {
  static componentName = 'IconButton';

  protected template = `
    {{#if href}}
      <a
        class="icon-button{{#if className}} {{className}}{{/if}}"
        href="{{href}}"
        aria-label="{{label}}"
        {{#if title}}title="{{title}}"{{/if}}
      >
        {{{ Icon name=icon size="sm" className="icon-button__icon" }}}
      </a>
    {{else}}
      <button
        class="icon-button{{#if className}} {{className}}{{/if}}"
        type="{{#if type}}{{type}}{{else}}button{{/if}}"
        aria-label="{{label}}"
        {{#if title}}title="{{title}}"{{/if}}
      >
        {{{ Icon name=icon size="sm" className="icon-button__icon" }}}
      </button>
    {{/if}}
  `;

  protected events: EventListType = {
    click: (event) => {
      this.props.onClick?.(event as MouseEvent);
    },
  };
}
