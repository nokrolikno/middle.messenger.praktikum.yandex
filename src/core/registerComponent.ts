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
    function (options: HelperOptions): string {
      const { hash, data } = options;
      const root = data?.root as BlockOwnProps | undefined;

      if (!root) {
        throw new Error(
          `Can't render component ${Component.componentName} outside of a Block template`,
        );
      }

      const component = new Component(hash as unknown as Props);

      if ('ref' in hash) {
        (root.__refs = root.__refs || {})[hash.ref as string] = component.element() as HTMLElement;
      }

      (root.__children = root.__children || []).push({
        component,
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
