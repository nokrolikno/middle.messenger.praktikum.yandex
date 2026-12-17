import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';
import logoUrl from '../../blocks/logo/logo.svg?url';

export interface LogoProps extends BlockOwnProps {
  className?: string;
}

export default class Logo extends Block<LogoProps> {
  static componentName = 'Logo';

  protected template = `
    <img
      class="logo{{#if className}} {{className}}{{/if}}"
      src="${logoUrl}"
      alt='Логотип "Чё надо?"'
    >
  `;
}
