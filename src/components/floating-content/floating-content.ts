import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';

export interface FloatingContentProps extends BlockOwnProps {
  className?: string;
}

export default class FloatingContent extends Block<FloatingContentProps> {
  static componentName = 'FloatingContent';

  protected template = `
    <div class="floating-content{{#if className}} {{className}}{{/if}}">
      {{{ __content }}}
    </div>
  `;
}
