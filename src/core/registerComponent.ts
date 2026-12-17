import Handlebars from 'handlebars';
import type { HelperOptions } from 'handlebars';
import type Block from './Block';
import type { BlockOwnProps } from './Block';

export type ComponentConstructor<Props extends BlockOwnProps = BlockOwnProps> = {
  new (props?: Props): Block<Props>;
  componentName: string;
};

let uniqueId = 0;

export function registerComponent<Props extends BlockOwnProps>(
  Component: ComponentConstructor<Props>,
): void {
  const dataAttribute = `data-component-hbs-id="${++uniqueId}"`;

  Handlebars.registerHelper(
    Component.componentName,
    function (this: unknown, options: HelperOptions): string {
      const parentRoot = options.data?.root as BlockOwnProps | undefined;

      if (!parentRoot) {
        throw new Error(
          `Can't render component ${Component.componentName} outside of a Block template`,
        );
      }

      const hash = options.hash as Record<string, unknown> & { ref?: string };
      let componentProps = { ...hash } as unknown as Props;

      if (typeof options.fn === 'function') {
        const slotRoot = { ...componentProps } as Props & BlockOwnProps;
        const content = options.fn(this, {
          data: { ...options.data, root: slotRoot },
        });
        componentProps = { ...slotRoot, __content: content } as Props;
      }

      const component = new Component(componentProps);

      if ('ref' in hash) {
        const element = component.element();

        if (element && typeof hash.ref === 'string') {
          (parentRoot.__refs = parentRoot.__refs || {})[hash.ref] = element as HTMLElement;
        }
      }

      (parentRoot.__children = parentRoot.__children || []).push({
        component: component as unknown as Block<BlockOwnProps>,
        embed(node: DocumentFragment): void {
          const placeholder = node.querySelector(`[${dataAttribute}]`);

          if (!placeholder) {
            throw new Error(`Can't find data-id for component ${Component.componentName}`);
          }

          const element = component.element();

          if (!element) {
            throw new Error('Component element is not created');
          }

          placeholder.replaceWith(element);
        },
      });

      return `<div ${dataAttribute}></div>`;
    },
  );
}
