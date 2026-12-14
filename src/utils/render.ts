import Handlebars from 'handlebars';

export function renderTemplate(
  container: Element,
  template: string,
  data: Record<string, unknown> = {},
): void {
  const html = Handlebars.compile(template)(data);
  const fragment = document.createRange().createContextualFragment(html);

  container.replaceChildren(fragment);
}
