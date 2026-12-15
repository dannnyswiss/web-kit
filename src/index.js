import './index.css';
import { formatDollars } from './format.js';

document.getElementById('message').textContent =
  `I would pay ${formatDollars(1000)} for this awesome course!`;
