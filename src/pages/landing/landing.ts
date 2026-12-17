import Block from '../../core/Block';
import type { BlockOwnProps } from '../../core/Block';
import heroImageUrl from './photos.jpg?url';

export default class LandingPage extends Block<BlockOwnProps> {
  protected template = `
    <div class="landing-page">
      {{{ Header className="landing__header" }}}
      <main class="landing">
        <section class="landing__hero">
          <img
            class="landing__hero-image"
            src="${heroImageUrl}"
            alt="Главный баннер"
          >
          <div class="landing__hero-overlay"></div>
          <div class="landing__container">
            <h1 class="landing__title">Общение</h1>
            <p class="landing__subtitle">Каким оно должно быть</p>
          </div>
        </section>
      </main>
      <div class="landing__container">{{{ Footer }}}</div>
    </div>
  `;
}
