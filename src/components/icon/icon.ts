import { Block } from '../../core';
import type { BlockOwnProps } from '../../core';

export interface IconProps extends BlockOwnProps {
  name?: string;
  size?: string;
  className?: string;
}

export default class Icon extends Block<IconProps> {
  static componentName = 'Icon';

  protected template = `
    <span
      class="icon icon--{{name}}{{#if size}} icon--{{size}}{{/if}}{{#if className}} {{className}}{{/if}}"
      aria-hidden="true"
    ></span>
  `;
}
