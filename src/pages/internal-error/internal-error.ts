import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';

export default class InternalErrorPage extends Block<BlockOwnProps> {
  protected template = `
    {{{ ErrorPage
      code="500"
      title="Внутренняя ошибка"
      description="На сервере что-то пошло не так. Мы уже разбираемся — попробуйте вернуться чуть позже."
      actionHref="/messenger"
      actionText="Вернуться в мессенджер"
      secondaryHref="/"
      secondaryText="На главную"
    }}}
  `;
}
