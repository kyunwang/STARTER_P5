import './style.css';

import p5 from 'p5';
import { baseSketch } from './sketch';


const wrapper: HTMLElement | null = document.querySelector('#canvasWrapper');


if (wrapper) {
  const sketchInstance = new p5(baseSketch, wrapper);
}