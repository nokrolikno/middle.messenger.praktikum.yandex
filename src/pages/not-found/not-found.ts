import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';

export default class NotFoundPage extends Block<BlockOwnProps> {
  protected template = `
    {{{ ErrorPage
      code="404"
      title="Страница не найдена"
      description="Похоже, этой страницы больше нет или вы ошиблись с адресом."
      actionHref="/"
      actionText="На главную"
      secondaryHref="/messenger"
      secondaryText="Открыть мессенджер"
    }}}
  `;
}
