const $ = (selector) => document.querySelector(selector);
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Links such as #e013 open the exercise they point to.
function openFromHash() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches('details')) {
    target.open = true;
    target.scrollIntoView();
  }
}
addEventListener('hashchange', openFromHash);
document.addEventListener('click', (e) => {
  // A repeated click on the same link does not fire hashchange.
  const link = e.target.closest('a[href^="#e"]');
  if (link && link.hash === location.hash) openFromHash();
});
openFromHash();

// Runs a text demo now and on every change to its input.
function live(id, render) {
  const input = $(`${id} input`);
  const out = $(`${id} pre`);
  const update = () => { out.innerHTML = render(input.value); };
  input.addEventListener('input', update);
  update();
}

live('#demo-greet', (name) => (name.trim() ? `Hello, <b>${escapeHtml(name.trim())}</b>!` : 'Hello, whoever you are!'));

const rot13 = (s) => s.replace(/[a-z]/gi, (c) => {
  const base = c <= 'Z' ? 65 : 97;
  return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
});
live('#demo-rot13', (s) => `<i>once </i> <b>${escapeHtml(rot13(s))}</b>\n<i>twice</i> ${escapeHtml(rot13(rot13(s)))}`);

const POEM = ['Roses are red', 'Violets are blue', 'Red wine is better', 'So is debugging with you'];
live('#demo-search', (word) => {
  const query = word.trim().toLowerCase();
  if (!query) return 'Usage: search WORD FILE';
  const lines = POEM.flatMap((line, i) => {
    const at = line.toLowerCase().indexOf(query);
    if (at < 0) return [];
    const end = at + query.length;
    return `${i + 1}: ${line.slice(0, at)}<b>${line.slice(at, end)}</b>${line.slice(end)}`;
  });
  return lines.join('\n') || `Nothing in poem.txt matches "${escapeHtml(word.trim())}"`;
});

// Drawing
const grid = (rows, cols, on, star = '*', gap = ' ') =>
  Array.from({ length: rows }, (_, y) =>
    Array.from({ length: cols }, (_, x) => (on(x, y) ? star : gap)).join('').trimEnd()).join('\n');
const range = (from, to, step = 1) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);
const inCircle = (x, y, r) => Math.hypot(x, y) < r + 0.5;

function spiral(n) {
  const cells = Array.from({ length: n }, () => Array(n).fill(0));
  let [x, y, dx, dy] = [0, 0, 1, 0];
  for (let i = 1; i <= n * n; i++) {
    cells[y][x] = i;
    if (cells[y + dy]?.[x + dx] !== 0) [dx, dy] = [-dy, dx];
    x += dx;
    y += dy;
  }
  const width = String(n * n).length;
  return cells.map((row) => row.map((v) => String(v).padStart(width)).join(' ')).join('\n');
}

const SHAPES = {
  'sierpinski triangle': [[2, 4, 8, 16], (n) =>
    grid(n, 2 * n - 1, (x, y) => {
      const k = x - (n - 1 - y);
      return k >= 0 && k % 2 === 0 && k / 2 <= y && (y & (k / 2)) === k / 2;
    })],
  'hollow diamond': [range(3, 21, 2), (n) => {
    const c = (n - 1) / 2;
    return grid(n, n, (x, y) => Math.abs(x - c) + Math.abs(y - c) === c);
  }],
  'filled circle': [range(1, 9), (r) => grid(2 * r + 1, 2 * r + 1, (x, y) => inCircle(x - r, y - r, r), '**', '  ')],
  'hollow circle': [range(1, 9), (r) => grid(2 * r + 1, 2 * r + 1, (cx, cy) => {
    const [x, y] = [cx - r, cy - r];
    return inCircle(x, y, r) && ![[1, 0], [-1, 0], [0, 1], [0, -1]].every(([dx, dy]) => inCircle(x + dx, y + dy, r));
  }, '**', '  ')],
  'sine wave': [range(5, 21), (n) => grid(n, 21, (x, y) => x === Math.round(10 + 10 * Math.sin((y * Math.PI) / 8)))],
  'number spiral': [range(2, 10), spiral],
  pyramid: [range(2, 18), (n) => grid(n, 2 * n - 1, (x, y) => Math.abs(x - n + 1) <= y)],
  checkerboard: [range(2, 20), (n) => grid(n, n, (x, y) => (x + y) % 2 === 0)],
  'letter x': [range(3, 21, 2), (n) => grid(n, n, (x, y) => x === y || x === n - 1 - y)],
};
{
  const select = $('#demo-draw select');
  const slider = $('#demo-draw input');
  const draw = () => {
    const [sizes, shape] = SHAPES[select.value];
    const size = sizes[slider.value];
    $('#demo-draw output').textContent = size;
    $('#demo-draw pre').textContent = shape(size);
  };
  const reset = () => {
    const last = SHAPES[select.value][0].length - 1;
    slider.max = last;
    slider.value = Math.ceil(last * 0.7);
    draw();
  };
  select.append(...Object.keys(SHAPES).map((name) => new Option(name)));
  select.addEventListener('change', reset);
  slider.addEventListener('input', draw);
  reset();
}

// Snake: every cell is two characters wide, so it moves at the same speed in both directions.
{
  const [W, H] = [20, 12];
  const DIRS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
  const demo = $('#demo-snake');
  const button = demo.querySelector('.play');
  const store = {
    get() { try { return Number(localStorage.getItem('codekai-snake')) || 0; } catch { return 0; } },
    set(v) { try { localStorage.setItem('codekai-snake', v); } catch { /* storage may be blocked */ } },
  };
  let snake, dir, turns, food, score, timer, message;
  let best = store.get();

  const at = (x, y) => snake.findIndex((s) => s[0] === x && s[1] === y);
  function placeFood() {
    const free = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) < 0) free.push([x, y]);
    food = free[Math.floor(Math.random() * free.length)];
  }
  function render() {
    const wall = '*'.repeat(W * 2 + 2);
    const rows = Array.from({ length: H }, (_, y) =>
      `*${Array.from({ length: W }, (_, x) => {
        const part = at(x, y);
        if (part === 0) return '<b>@@</b>';
        if (part > 0) return '<b>oo</b>';
        return food?.[0] === x && food[1] === y ? '++' : '  ';
      }).join('')}*`);
    demo.querySelector('pre').innerHTML =
      `<span>Score: <b>${score}</b>    Best: <b>${best}</b>    ${message}\n${[wall, ...rows, wall].join('\n')}</span>`;
  }
  function reset() {
    snake = [[7, 6], [6, 6], [5, 6], [4, 6]];
    dir = 'ArrowRight';
    turns = [];
    score = 0;
    message = '';
    placeFood();
    render();
  }
  function pause() {
    clearInterval(timer);
    timer = null;
    button.textContent = message ? 'Play again' : 'Resume';
  }
  function step() {
    dir = turns.shift() ?? dir;
    const head = [snake[0][0] + DIRS[dir][0], snake[0][1] + DIRS[dir][1]];
    const eats = food && head[0] === food[0] && head[1] === food[1];
    if (!eats) snake.pop();
    if (head[0] < 0 || head[1] < 0 || head[0] >= W || head[1] >= H || at(...head) >= 0) {
      message = 'Game over';
      if (!eats) snake.push(snake.at(-1));
      pause();
    } else {
      snake.unshift(head);
      if (eats) {
        score++;
        if (score > best) store.set(best = score);
        placeFood();
        if (!food) { message = 'You win!'; pause(); }
      }
    }
    render();
  }
  function turn(key) {
    const last = turns.at(-1) ?? dir;
    const opposite = DIRS[key][0] === -DIRS[last][0] && DIRS[key][1] === -DIRS[last][1];
    if (key !== last && !opposite && turns.length < 2) turns.push(key);
  }
  button.addEventListener('click', () => {
    if (timer) return pause();
    if (message) reset();
    timer = setInterval(step, 130);
    button.textContent = 'Pause';
  });
  addEventListener('keydown', (e) => {
    if (!timer || !DIRS[e.key]) return;
    e.preventDefault();
    turn(e.key);
  });
  demo.querySelector('.pad').addEventListener('click', (e) => {
    const key = e.target.dataset.dir;
    if (key && timer) turn(key);
  });
  new IntersectionObserver(([entry]) => { if (!entry.isIntersecting && timer) pause(); }).observe(demo);
  document.addEventListener('visibilitychange', () => { if (document.hidden && timer) pause(); });
  reset();
}

// Dimes: JavaScript numbers are doubles, so the drift shown here is the real one.
live('#demo-dimes', (value) => {
  const n = Number(value);
  $('#demo-dimes output').textContent = n;
  let sum = 0;
  for (let i = 0; i < n; i++) sum += 0.1;
  const expected = n / 10;
  const verdict = sum === expected ? 'is equal to' : '<span class="fail">is not equal to</span>';
  const exact = `${Math.floor(n / 10)}.${n % 10}`.padEnd(22, '0');
  return `<i>float:  </i> <b>${sum.toFixed(20)}</b> ${verdict} ${expected}\n<i>decimal:</i> <b>${exact}</b> is equal to ${expected}`;
});

// Hanoi
{
  const slider = $('#demo-hanoi input');
  const button = $('#demo-hanoi button');
  const NAMES = 'ABC';
  let pegs, moves, done, timer;
  const solve = (n, from, to, spare) =>
    (n === 0 ? [] : [...solve(n - 1, from, spare, to), [from, to], ...solve(n - 1, spare, to, from)]);

  function render() {
    const n = Number(slider.value);
    const width = 2 * n + 1;
    const center = (s) => s.padStart((width + s.length) / 2).padEnd(width);
    const rows = range(0, n).map((i) => pegs.map((peg) => {
      const disk = peg[n - i];
      return disk ? `<b>${center('='.repeat(2 * disk + 1))}</b>` : center('|');
    }).join('  '));
    const last = done ? `${NAMES[moves[done - 1][0]]} -> ${NAMES[moves[done - 1][1]]}` : '';
    $('#demo-hanoi pre').innerHTML = `<span>${rows.join('\n')}\n${[...NAMES].map(center).join('  ')}\n\n${`${done} of ${moves.length} moves`.padEnd(18)}${last}</span>`;
  }
  function reset() {
    clearInterval(timer);
    timer = null;
    const n = Number(slider.value);
    $('#demo-hanoi output').textContent = n;
    pegs = [range(1, n).reverse(), [], []];
    moves = solve(n, 0, 2, 1);
    done = 0;
    button.textContent = 'Solve';
    render();
  }
  function step() {
    const [from, to] = moves[done++];
    pegs[to].push(pegs[from].pop());
    if (done === moves.length) {
      clearInterval(timer);
      timer = null;
      button.textContent = 'Solve again';
    }
    render();
  }
  button.addEventListener('click', () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
      button.textContent = 'Resume';
      return;
    }
    if (done === moves.length) reset();
    timer = setInterval(step, 350);
    button.textContent = 'Pause';
  });
  slider.addEventListener('input', reset);
  reset();
}

// Leap year tests
{
  const demo = $('#demo-tests');
  const [hundred, fourHundred] = demo.querySelectorAll('input');
  const CASES = [[2024, true], [2026, false], [1900, false], [2000, true]];
  const label = (leap) => (leap ? 'leap year' : 'not a leap year');
  const run = () => {
    // "unless divisible by 400" is an exception to the rule of 100, so it means nothing without it.
    fourHundred.disabled = !hundred.checked;
    const isLeap = (y) => y % 4 === 0 && !(hundred.checked && y % 100 === 0 && !(fourHundred.checked && y % 400 === 0));
    let passed = 0;
    const lines = CASES.map(([year, expected]) => {
      const got = isLeap(year);
      if (got === expected) passed++;
      return got === expected
        ? `pass  ${year} -> ${label(got)}`
        : `<span class="fail">FAIL  ${year} -> ${label(got)}, expected ${label(expected)}</span>`;
    });
    demo.querySelector('pre').innerHTML = `${lines.join('\n')}\n\n<b>${CASES.length} tests, ${passed} passed</b>`;
  };
  demo.addEventListener('change', run);
  run();
}
