import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';

export interface FooterProps extends BlockOwnProps {
  className?: string;
}

export default class Footer extends Block<FooterProps> {
  static componentName = 'Footer';

  protected template = `
    <footer class="footer{{#if className}} {{className}}{{/if}}">
      {{{ Logo className="footer__logo" }}}
    </footer>
  `;
}
