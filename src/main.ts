import './index.scss';
import { registerComponents } from './components/registerComponents';
import { AppController } from './controllers/AppController';

registerComponents();

const root = document.querySelector<HTMLDivElement>('#app');

if (!root) {
  throw new Error('Root element #app not found');
}

const app = new AppController(root);
app.start();
