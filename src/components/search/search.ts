import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';

export interface SearchProps extends BlockOwnProps {
  className?: string;
  name?: string;
  placeholder?: string;
}

export default class Search extends Block<SearchProps> {
  static componentName = 'Search';

  protected template = `
    <label class="search{{#if className}} {{className}}{{/if}}">
      {{{ Icon className="search__icon" name="search" size="sm" }}}

      <input
        class="search__input"
        type="search"
        name="{{#if name}}{{name}}{{else}}search{{/if}}"
        placeholder="{{#if placeholder}}{{placeholder}}{{else}}Поиск{{/if}}"
        aria-label="{{#if placeholder}}{{placeholder}}{{else}}Поиск{{/if}}"
        autocomplete="off"
      >
    </label>
  `;
}
