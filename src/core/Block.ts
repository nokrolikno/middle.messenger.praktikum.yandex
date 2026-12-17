import Handlebars from 'handlebars';

export type EventListType = {
  [K in keyof HTMLElementEventMap]?: (event: HTMLElementEventMap[K]) => void;
};

export interface ChildComponent {
  component: Block<BlockOwnProps>;
  embed(node: DocumentFragment): void;
}

export interface BlockOwnProps {
  __children?: ChildComponent[];
  __refs?: Record<string, HTMLElement>;
  __content?: string;
}

export default abstract class Block<Props extends BlockOwnProps = BlockOwnProps> {
  protected abstract template: string;

  protected props = {} as Props;

  private domElement: Element | null = null;

  protected children: Block<BlockOwnProps>[] = [];

  protected refs: Record<string, HTMLElement> = {};

  protected events: EventListType = {};

  constructor(props: Props = {} as Props) {
    this.props = { ...props } as Props;
  }

  public element(): Element | null {
    if (!this.domElement) {
      this.render();
    }

    return this.domElement;
  }

  public destroy(): void {
    if (!this.domElement) {
      return;
    }

    this.unmountComponent();
    this.domElement.remove();
    this.domElement = null;
  }

  public setProps(props: Partial<Props>): void {
    const prevProps = this.props;

    this.props = {
      ...this.props,
      ...props,
      __children: [],
      __refs: {},
    } as Props;

    if (this.domElement) {
      this.render();
      this.componentDidUpdate(prevProps);
    }
  }

  protected componentDidMount(): void {}

  protected componentDidUpdate(_prevProps: Props): void {}

  protected componentWillUnmount(): void {}

  private mountComponent(): void {
    this.attachListeners();
    this.componentDidMount();
  }

  private unmountComponent(): void {
    if (!this.domElement) {
      return;
    }

    [...this.children].reverse().forEach((child) => child.unmountComponent());
    this.children = [];

    this.componentWillUnmount();
    this.removeListeners();
  }

  private attachListeners(): void {
    const element = this.domElement;

    if (!element) {
      return;
    }

    for (const eventName in this.events) {
      const eventCallback = this.events[eventName as keyof HTMLElementEventMap];

      if (typeof eventCallback === 'function') {
        element.addEventListener(eventName, eventCallback as unknown as EventListener);
      }
    }
  }

  private removeListeners(): void {
    const element = this.domElement;

    if (!element) {
      return;
    }

    for (const eventName in this.events) {
      const eventCallback = this.events[eventName as keyof HTMLElementEventMap];

      if (typeof eventCallback === 'function') {
        element.removeEventListener(eventName, eventCallback as unknown as EventListener);
      }
    }
  }

  protected render(): void {
    this.unmountComponent();

    const newElement = this.compile();
    const oldElement = this.domElement;

    if (oldElement && newElement) {
      oldElement.replaceWith(newElement);
    }

    this.domElement = newElement;

    if (newElement) {
      this.mountComponent();
    }
  }

  private compile(): Element | null {
    const html = Handlebars.compile(this.template)(this.props);
    const fragment = document.createRange().createContextualFragment(html);

    const childComponents = this.props.__children ?? [];
    this.children = childComponents.map((child) => child.component);

    childComponents.forEach((child) => {
      child.embed(fragment);
    });

    const defaultRefs = this.props.__refs ?? {};
    this.refs = Array.from(fragment.querySelectorAll<HTMLElement>('[ref]')).reduce(
      (list, element) => {
        const key = element.getAttribute('ref') as string;
        list[key] = element;
        element.removeAttribute('ref');
        return list;
      },
      defaultRefs,
    );

    return fragment.firstElementChild;
  }
}
