import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';

export interface ErrorPageProps extends BlockOwnProps {
  className?: string;
  code?: string;
  title?: string;
  description?: string;
  actionHref?: string;
  actionText?: string;
  secondaryHref?: string;
  secondaryText?: string;
}

export default class ErrorPage extends Block<ErrorPageProps> {
  static componentName = 'ErrorPage';

  protected template = `
    <main class="error-page{{#if className}} {{className}}{{/if}}">
      {{#FloatingContent className="error-page__card"}}
        {{{ Logo className="error-page__logo" }}}

        <p class="error-page__code">{{code}}</p>
        <h1 class="error-page__title">{{title}}</h1>
        <p class="error-page__description">{{description}}</p>

        <div class="error-page__actions">
          {{{ Button className="error-page__action" href=actionHref text=actionText }}}

          {{#if secondaryHref}}
            <a class="error-page__link" href="{{secondaryHref}}">{{secondaryText}}</a>
          {{/if}}
        </div>
      {{/FloatingContent}}
    </main>
  `;
}
