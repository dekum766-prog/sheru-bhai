type Action = 'interact' | 'punch' | 'jump' | 'fire' | 'reload' | 'swap' | 'w1' | 'w2' | 'w3' | 'w4' | 'map' | 'taxi' | 'gigs';

/**
 * Keyboard + mouse + touch input.
 * - Keyboard: WASD / arrows, Shift run, Space jump, E interact, F turban-slap,
 *   1-4 weapons, Q swap, R reload, M full map, T auto-taxi (inside the Ghop Auto),
 *   heli: hold Space = climb, hold Shift / Ctrl / C = descend
 * - Mouse: the cursor turns the camera while it is captured (pointer lock, cursor
 *   hidden) — click the game view (LMB) to lock it, Esc to free it again; entering
 *   fullscreen captures it automatically. LMB fires, RMB holds aim (over-the-shoulder + lock-on)
 * - Touch: left joystick moves, dragging the view rotates the camera,
 *   ACT / JUMP / FIRE / SWAP buttons; holding FIRE aims with auto lock-on;
 *   while flying a heli JUMP = up, SWAP = down
 */
export class Input {
  touchMode = false;
  private canvas: HTMLCanvasElement;

  private keys = new Set<string>();
  private just = new Set<Action>();

  lookDx = 0;
  lookDy = 0;
  /** True while the fire trigger (LMB / FIRE button) is held. */
  fireHeld = false;
  /** True while aiming (RMB held on desktop, or the FIRE button is held on touch). */
  aimHeld = false;
  /** Game sets this to allow pointer lock (only while actively playing). */
  canLock = false;

  // joystick state
  private joyPointer: number | null = null;
  private joyX = 0;
  private joyY = 0;
  private joyEl: HTMLElement;
  private nubEl: HTMLElement;
  private joyRect: DOMRect | null = null;

  // held climb / descend buttons for flying vehicles
  private btnUpHeld = false;
  private btnDownHeld = false;

  // camera drag state
  private lookPointer: number | null = null;
  private lastX = 0;
  private lastY = 0;
  private lastTouchT = -1e9;

  onAnyGesture: (() => void) | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.joyEl = document.getElementById('joy')!;
    this.nubEl = document.getElementById('joy-nub')!;

    this.touchMode =
      (typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches) ||
      'ontouchstart' in window;
    if (this.touchMode) document.body.classList.add('touch');

    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('keyup', (e) => this.onKeyUp(e));
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.fireHeld = false;
      this.aimHeld = false;
      this.btnUpHeld = false;
      this.btnDownHeld = false;
    });
    document.addEventListener('pointerlockerror', () => {
      /* cursor lock unavailable — drag-to-look fallback keeps working */
    });

    // Mouse buttons use mousedown/mouseup: pointerdown does not fire for chorded presses
    // (e.g. LMB while RMB is held for aim), which is the whole point of GTA-style aiming.
    canvas.addEventListener('mousedown', (e) => this.onMouseDown(e));
    window.addEventListener('mouseup', (e) => this.onMouseUp(e));
    canvas.addEventListener('mousemove', (e) => this.onMouseMove(e));
    canvas.addEventListener('pointerdown', (e) => this.onLookDown(e));
    canvas.addEventListener('pointermove', (e) => this.onLookMove(e));
    canvas.addEventListener('pointerup', (e) => this.onLookUp(e));
    canvas.addEventListener('pointercancel', (e) => this.onLookUp(e));
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    this.joyEl.addEventListener('pointerdown', (e) => this.onJoyDown(e));
    this.joyEl.addEventListener('pointermove', (e) => this.onJoyMove(e));
    this.joyEl.addEventListener('pointerup', (e) => this.onJoyUp(e));
    this.joyEl.addEventListener('pointercancel', (e) => this.onJoyUp(e));

    const btnAct = document.getElementById('btn-act')!;
    const btnJump = document.getElementById('btn-jump')!;
    btnAct.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.onAnyGesture?.();
      this.just.add('interact');
    });
    btnJump.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.onAnyGesture?.();
      this.just.add('jump');
      this.btnUpHeld = true;
    });
    const stopUp = () => {
      this.btnUpHeld = false;
    };
    btnJump.addEventListener('pointerup', stopUp);
    btnJump.addEventListener('pointercancel', stopUp);
    btnJump.addEventListener('pointerleave', stopUp);

    const btnFire = document.getElementById('btn-fire')!;
    const btnSwap = document.getElementById('btn-swap')!;
    const mapWrap = document.getElementById('minimap-wrap')!;
    btnFire.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.onAnyGesture?.();
      this.just.add('fire');
      this.fireHeld = true;
      this.aimHeld = true;
    });
    const stopFire = () => {
      this.fireHeld = false;
      this.aimHeld = false;
    };
    btnFire.addEventListener('pointerup', stopFire);
    btnFire.addEventListener('pointercancel', stopFire);
    btnFire.addEventListener('pointerleave', stopFire);
    btnSwap.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.onAnyGesture?.();
      this.just.add('swap');
      this.btnDownHeld = true;
    });
    const stopDown = () => {
      this.btnDownHeld = false;
    };
    btnSwap.addEventListener('pointerup', stopDown);
    btnSwap.addEventListener('pointercancel', stopDown);
    btnSwap.addEventListener('pointerleave', stopDown);
    mapWrap.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.onAnyGesture?.();
      this.just.add('map');
    });
  }

  private onKeyDown(e: KeyboardEvent) {
    const code = e.code;
    if (
      code === 'Space' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight'
    ) {
      e.preventDefault();
    }
    this.onAnyGesture?.();
    if (e.repeat) return;
    this.keys.add(code);
    if (code === 'KeyE' || code === 'Enter') {
      // Enter is also handled by dialogue advance via key listener there; only queue E here
      if (code === 'KeyE') this.just.add('interact');
    } else if (code === 'KeyF') {
      this.just.add('punch');
    } else if (code === 'Space') {
      this.just.add('jump');
    } else if (code === 'KeyR') {
      this.just.add('reload');
    } else if (code === 'KeyQ') {
      this.just.add('swap');
    } else if (code === 'KeyM') {
      this.just.add('map');
    } else if (code === 'KeyT') {
      this.just.add('taxi');
    } else if (code === 'KeyG') {
      this.just.add('gigs');
    } else if (code === 'Digit1' || code === 'Numpad1') {
      this.just.add('w1');
    } else if (code === 'Digit2' || code === 'Numpad2') {
      this.just.add('w2');
    } else if (code === 'Digit3' || code === 'Numpad3') {
      this.just.add('w3');
    } else if (code === 'Digit4' || code === 'Numpad4') {
      this.just.add('w4');
    }
  }

  private onKeyUp(e: KeyboardEvent) {
    this.keys.delete(e.code);
  }

  private onMouseDown(e: MouseEvent) {
    // ignore compatibility mouse events synthesised from touch taps
    if ((e as MouseEvent & { sourceCapabilities?: { firesTouchEvents?: boolean } }).sourceCapabilities?.firesTouchEvents) return;
    if (performance.now() - this.lastTouchT < 800) return;
    if (e.button === 2) {
      // right mouse button = aim (drag-look still works while the cursor is not locked)
      this.onAnyGesture?.();
      this.aimHeld = true;
    } else if (e.button === 0) {
      this.onAnyGesture?.();
      if (this.canLock) this.requestLock();
      this.just.add('fire');
      this.fireHeld = true;
    }
  }

  private onMouseUp(e: MouseEvent) {
    if (e.button === 0) this.fireHeld = false;
    else if (e.button === 2) this.aimHeld = false;
  }

  /** Camera look only while the cursor is captured (or hidden inside fullscreen), so a visible arrow never limits turning. */
  private onMouseMove(e: MouseEvent) {
    if (performance.now() - this.lastTouchT < 800) return;
    if (!this.locked && !(this.canLock && document.fullscreenElement)) return;
    this.lookDx += e.movementX;
    this.lookDy += e.movementY;
  }

  private onLookDown(e: PointerEvent) {
    if (e.pointerType !== 'mouse') this.lastTouchT = performance.now();
    this.onAnyGesture?.();
    if (this.lookPointer !== null) return;
    this.lookPointer = e.pointerId;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    try {
      this.canvas.setPointerCapture(e.pointerId);
    } catch {
      /* noop */
    }
  }

  private onLookMove(e: PointerEvent) {
    // mouse look is handled by onMouseMove (pointer lock only); this path is drag-look for touch / pen
    if (e.pointerType === 'mouse') return;
    if (e.pointerId !== this.lookPointer) return;
    const dx = e.clientX - this.lastX;
    const dy = e.clientY - this.lastY;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    this.lookDx += dx;
    this.lookDy += dy;
  }

  private onLookUp(e: PointerEvent) {
    if (e.pointerId === this.lookPointer) this.lookPointer = null;
  }

  private onJoyDown(e: PointerEvent) {
    e.preventDefault();
    this.onAnyGesture?.();
    if (this.joyPointer !== null) return;
    this.joyPointer = e.pointerId;
    this.joyRect = this.joyEl.getBoundingClientRect();
    try {
      this.joyEl.setPointerCapture(e.pointerId);
    } catch {
      /* noop */
    }
    this.updateJoy(e.clientX, e.clientY);
  }

  private onJoyMove(e: PointerEvent) {
    if (e.pointerId !== this.joyPointer) return;
    this.updateJoy(e.clientX, e.clientY);
  }

  private onJoyUp(e: PointerEvent) {
    if (e.pointerId !== this.joyPointer) return;
    this.joyPointer = null;
    this.joyX = 0;
    this.joyY = 0;
    this.nubEl.style.transform = 'translate(0px, 0px)';
  }

  private updateJoy(cx: number, cy: number) {
    const r = this.joyRect;
    if (!r) return;
    const ox = r.left + r.width / 2;
    const oy = r.top + r.height / 2;
    const maxR = r.width * 0.34;
    let dx = cx - ox;
    let dy = cy - oy;
    const len = Math.hypot(dx, dy);
    if (len > maxR) {
      dx = (dx / len) * maxR;
      dy = (dy / len) * maxR;
    }
    this.nubEl.style.transform = `translate(${dx}px, ${dy}px)`;
    this.joyX = dx / maxR;
    this.joyY = -dy / maxR; // up = forward
  }

  /** True while the mouse cursor is pointer-locked to the game canvas. */
  get locked(): boolean {
    return document.pointerLockElement === this.canvas;
  }

  /** Capture the cursor so the arrow hides. Needs a user gesture unless the page is already engaged. */
  requestLock(): void {
    if (this.locked || this.touchMode) return;
    try {
      const r = this.canvas.requestPointerLock() as unknown as Promise<void> | undefined;
      if (r && typeof r.catch === 'function') r.catch(() => {});
    } catch {
      /* noop */
    }
  }

  /** Pointer lock is only allowed while gameplay is active (not in menus / map / dialogue). */
  setLockAllowed(v: boolean): void {
    if (v === this.canLock) return;
    this.canLock = v;
    if (!v && this.locked) {
      try {
        document.exitPointerLock();
      } catch {
        /* noop */
      }
    }
  }

  /** forward/back axis, -1..1 (forward positive) */
  get forward(): number {
    if (this.joyPointer !== null) return this.joyY;
    let v = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) v += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) v -= 1;
    return v;
  }

  /** right/left axis, -1..1 (right positive) */
  get strafe(): number {
    if (this.joyPointer !== null) return this.joyX;
    let v = 0;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) v += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) v -= 1;
    return v;
  }

  get wantsRun(): boolean {
    if (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')) return true;
    if (this.joyPointer !== null && Math.hypot(this.joyX, this.joyY) > 0.82) return true;
    return false;
  }

  get isJoyActive(): boolean {
    return this.joyPointer !== null;
  }

  /** Held climb input for flying vehicles (Space / JUMP button). */
  get flyUp(): boolean {
    return this.keys.has('Space') || this.btnUpHeld;
  }

  /** Held descend input for flying vehicles (Shift / Ctrl / C / SWAP button). */
  get flyDown(): boolean {
    return (
      this.btnDownHeld ||
      this.keys.has('ShiftLeft') ||
      this.keys.has('ShiftRight') ||
      this.keys.has('ControlLeft') ||
      this.keys.has('ControlRight') ||
      this.keys.has('KeyC')
    );
  }

  consume(action: Action): boolean {
    if (this.just.has(action)) {
      this.just.delete(action);
      return true;
    }
    return false;
  }

  /** Returns accumulated look deltas and resets them. */
  takeLook(): { dx: number; dy: number } {
    const out = { dx: this.lookDx, dy: this.lookDy };
    this.lookDx = 0;
    this.lookDy = 0;
    return out;
  }

  endFrame() {
    this.just.clear();
  }
}
