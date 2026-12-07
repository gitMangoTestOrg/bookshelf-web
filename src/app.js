import { renderBookList } from './render.js';
import { sampleBooks } from './sample-data.js';

const root = typeof document === 'undefined' ? null : document.getElementById('app');
if (root) root.innerHTML = renderBookList(sampleBooks);
