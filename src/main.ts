import './style.css';
import { Game } from './game';

const canvas = document.getElementById('game') as HTMLCanvasElement;

try {
  new Game(canvas);
} catch (err) {
  console.error(err);
  const box = document.querySelector('.load-box');
  if (box) box.textContent = `WebGL start nahi hua: ${err instanceof Error ? err.message : String(err)}`;
}
