/**
 * ============================================================================
 * STUDENTFLOW 2.0 — Brain Breaks: Game Center
 * Real Interactive Game Engines: Chess, Sudoku, 2048, Checkers, Memory, Tic-Tac-Toe
 * Connected to Pomodoro Focus & Break cycles
 * ============================================================================
 */

(function () {
  'use strict';

  // State
  let activeTab = 'chess';
  let isPomodoroBreak = false;

  // --- INITIALIZATION ---
  function initGameCenter() {
    setupGameTabs();
    initChess();
    initSudoku();
    init2048();
    initCheckers();
    initMemory();
    initTicTacToe();
    setupPomodoroBridge();
  }

  // --- TAB NAVIGATION ---
  function setupGameTabs() {
    const tabs = document.querySelectorAll('.game-tab-btn');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.game-content-panel').forEach(p => p.classList.remove('active'));

        tab.classList.add('active');
        const target = tab.getAttribute('data-game');
        const panel = document.getElementById(`gamePanel-${target}`);
        if (panel) panel.classList.add('active');
        activeTab = target;
      });
    });
  }

  // --- POMODORO BRIDGE ---
  function setupPomodoroBridge() {
    window.addEventListener('studentflow:pomodoro-break', (e) => {
      isPomodoroBreak = true;
      const lockOverlay = document.getElementById('gamePomodoroLock');
      if (lockOverlay) lockOverlay.classList.add('unlocked');
    });

    window.addEventListener('studentflow:pomodoro-focus', (e) => {
      isPomodoroBreak = false;
      const lockOverlay = document.getElementById('gamePomodoroLock');
      if (lockOverlay) lockOverlay.classList.remove('unlocked');
    });

    const unlockBtn = document.getElementById('bypassGameLockBtn');
    if (unlockBtn) {
      unlockBtn.addEventListener('click', () => {
        const lockOverlay = document.getElementById('gamePomodoroLock');
        if (lockOverlay) lockOverlay.classList.add('unlocked');
      });
    }
  }

  // ==========================================================================
  // 1. CHESS ENGINE (Ajedrez)
  // ==========================================================================
  let chessBoard = [];
  let chessTurn = 'white';
  let chessSelected = null;
  let chessMode = 'ai'; // 'ai' or 'pvp'

  const PIECES = {
    'wK': '♔', 'wQ': '♕', 'wR': '♖', 'wB': '♗', 'wN': '♘', 'wP': '♙',
    'bK': '♚', 'bQ': '♛', 'bR': '♜', 'bB': '♝', 'bN': '♞', 'bP': '♟'
  };

  function initChess() {
    resetChessBoard();
    renderChessBoard();

    const resetBtn = document.getElementById('chessResetBtn');
    if (resetBtn) resetBtn.addEventListener('click', () => {
      resetChessBoard();
      renderChessBoard();
    });

    const modeSelect = document.getElementById('chessModeSelect');
    if (modeSelect) modeSelect.addEventListener('change', (e) => {
      chessMode = e.target.value;
      resetChessBoard();
      renderChessBoard();
    });
  }

  function resetChessBoard() {
    chessBoard = [
      ['bR','bN','bB','bQ','bK','bB','bN','bR'],
      ['bP','bP','bP','bP','bP','bP','bP','bP'],
      ['','','','','','','',''],
      ['','','','','','','',''],
      ['','','','','','','',''],
      ['','','','','','','',''],
      ['wP','wP','wP','wP','wP','wP','wP','wP'],
      ['wR','wN','wB','wQ','wK','wB','wN','wR']
    ];
    chessTurn = 'white';
    chessSelected = null;
    updateChessStatus(`Turno: Blancas`);
  }

  function renderChessBoard() {
    const el = document.getElementById('chessBoardEl');
    if (!el) return;
    el.innerHTML = '';

    const validMoves = chessSelected ? getLegalMoves(chessSelected.r, chessSelected.c) : [];

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const cell = document.createElement('div');
        const isDark = (r + c) % 2 === 1;
        cell.className = `chess-cell ${isDark ? 'dark' : 'light'}`;
        const piece = chessBoard[r][c];

        if (piece) cell.textContent = PIECES[piece] || '';

        if (chessSelected && chessSelected.r === r && chessSelected.c === c) {
          cell.classList.add('selected');
        }

        const isMove = validMoves.some(m => m.r === r && m.c === c);
        if (isMove) {
          if (piece) cell.classList.add('valid-capture');
          else cell.classList.add('valid-move');
        }

        cell.addEventListener('click', () => onChessCellClick(r, c));
        el.appendChild(cell);
      }
    }
  }

  function onChessCellClick(r, c) {
    const piece = chessBoard[r][c];
    const isWhitePiece = piece && piece.startsWith('w');
    const isBlackPiece = piece && piece.startsWith('b');

    if (chessSelected) {
      const moves = getLegalMoves(chessSelected.r, chessSelected.c);
      const isTarget = moves.some(m => m.r === r && m.c === c);

      if (isTarget) {
        // Move piece
        const movingPiece = chessBoard[chessSelected.r][chessSelected.c];
        chessBoard[r][c] = movingPiece;
        chessBoard[chessSelected.r][chessSelected.c] = '';

        // Pawn promotion
        if (movingPiece === 'wP' && r === 0) chessBoard[r][c] = 'wQ';
        if (movingPiece === 'bP' && r === 7) chessBoard[r][c] = 'bQ';

        chessSelected = null;
        chessTurn = chessTurn === 'white' ? 'black' : 'white';
        renderChessBoard();

        if (checkWinCondition()) return;

        if (chessMode === 'ai' && chessTurn === 'black') {
          updateChessStatus('IA pensando...');
          setTimeout(makeChessAIMove, 300);
        } else {
          updateChessStatus(`Turno: ${chessTurn === 'white' ? 'Blancas' : 'Negras'}`);
        }
        return;
      }
    }

    if (piece) {
      if ((chessTurn === 'white' && isWhitePiece) || (chessTurn === 'black' && isBlackPiece && chessMode === 'pvp')) {
        chessSelected = { r, c };
        renderChessBoard();
      }
    }
  }

  function getLegalMoves(r, c) {
    const piece = chessBoard[r][c];
    if (!piece) return [];
    const color = piece[0];
    const type = piece[1];
    const moves = [];

    const addMove = (nr, nc) => {
      if (nr < 0 || nr > 7 || nc < 0 || nc > 7) return false;
      const target = chessBoard[nr][nc];
      if (!target) {
        moves.push({ r: nr, c: nc });
        return true;
      }
      if (target[0] !== color) {
        moves.push({ r: nr, c: nc });
      }
      return false; // hit piece
    };

    if (type === 'P') {
      const dir = color === 'w' ? -1 : 1;
      const startRow = color === 'w' ? 6 : 1;
      // forward 1
      if (!chessBoard[r + dir]?.[c]) {
        moves.push({ r: r + dir, c });
        // forward 2
        if (r === startRow && !chessBoard[r + 2 * dir]?.[c]) {
          moves.push({ r: r + 2 * dir, c });
        }
      }
      // captures
      if (chessBoard[r + dir]?.[c - 1] && chessBoard[r + dir][c - 1][0] !== color) moves.push({ r: r + dir, c: c - 1 });
      if (chessBoard[r + dir]?.[c + 1] && chessBoard[r + dir][c + 1][0] !== color) moves.push({ r: r + dir, c: c + 1 });
    } else if (type === 'N') {
      const deltas = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
      deltas.forEach(([dr, dc]) => addMove(r + dr, c + dc));
    } else if (type === 'B') {
      [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([dr, dc]) => {
        let step = 1;
        while (addMove(r + dr * step, c + dc * step)) step++;
      });
    } else if (type === 'R') {
      [[-1,0],[1,0],[0,-1],[0,1]].forEach(([dr, dc]) => {
        let step = 1;
        while (addMove(r + dr * step, c + dc * step)) step++;
      });
    } else if (type === 'Q') {
      [[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]].forEach(([dr, dc]) => {
        let step = 1;
        while (addMove(r + dr * step, c + dc * step)) step++;
      });
    } else if (type === 'K') {
      [[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]].forEach(([dr, dc]) => addMove(r + dr, c + dc));
    }

    return moves;
  }

  function makeChessAIMove() {
    const allMoves = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (chessBoard[r][c].startsWith('b')) {
          const moves = getLegalMoves(r, c);
          moves.forEach(m => allMoves.push({ from: { r, c }, to: m, capture: !!chessBoard[m.r][m.c] }));
        }
      }
    }

    if (allMoves.length === 0) {
      updateChessStatus('¡Jaque Mate! ¡Ganaste!');
      triggerGameWin('Ajedrez');
      return;
    }

    // Prefer captures
    const captures = allMoves.filter(m => m.capture);
    const chosen = captures.length > 0 ? captures[Math.floor(Math.random() * captures.length)] : allMoves[Math.floor(Math.random() * allMoves.length)];

    const piece = chessBoard[chosen.from.r][chosen.from.c];
    chessBoard[chosen.to.r][chosen.to.c] = piece;
    chessBoard[chosen.from.r][chosen.from.c] = '';

    if (piece === 'bP' && chosen.to.r === 7) chessBoard[chosen.to.r][chosen.to.c] = 'bQ';

    chessTurn = 'white';
    renderChessBoard();

    if (!checkWinCondition()) {
      updateChessStatus('Turno: Blancas');
    }
  }

  function checkWinCondition() {
    let whiteKing = false;
    let blackKing = false;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (chessBoard[r][c] === 'wK') whiteKing = true;
        if (chessBoard[r][c] === 'bK') blackKing = true;
      }
    }
    if (!whiteKing) {
      updateChessStatus('¡Ganan las Negras!');
      return true;
    }
    if (!blackKing) {
      updateChessStatus('¡Ganan las Blancas! 🎉');
      triggerGameWin('Ajedrez');
      return true;
    }
    return false;
  }

  function updateChessStatus(msg) {
    const el = document.getElementById('chessStatus');
    if (el) el.textContent = msg;
  }

  // ==========================================================================
  // 2. SUDOKU ENGINE
  // ==========================================================================
  let sudokuSolution = [];
  let sudokuBoard = [];
  let sudokuSelected = null;

  const SUDOKU_PRESETS = [
    {
      sol: [
        [5,3,4,6,7,8,9,1,2],
        [6,7,2,1,9,5,3,4,8],
        [1,9,8,3,4,2,5,6,7],
        [8,5,9,7,6,1,4,2,3],
        [4,2,6,8,5,3,7,9,1],
        [7,1,3,9,2,4,8,5,6],
        [9,6,1,5,3,7,2,8,4],
        [2,8,7,4,1,9,6,3,5],
        [3,4,5,2,8,6,1,7,9]
      ],
      mask: [
        [5,3,0,0,7,0,0,0,0],
        [6,0,0,1,9,5,0,0,0],
        [0,9,8,0,0,0,0,6,0],
        [8,0,0,0,6,0,0,0,3],
        [4,0,0,8,0,3,0,0,1],
        [7,0,0,0,2,0,0,0,6],
        [0,6,0,0,0,0,2,8,0],
        [0,0,0,4,1,9,0,0,5],
        [0,0,0,0,8,0,0,7,9]
      ]
    }
  ];

  function initSudoku() {
    loadNewSudoku();
    const keypad = document.getElementById('sudokuKeypad');
    if (keypad) {
      keypad.innerHTML = '';
      for (let n = 1; n <= 9; n++) {
        const btn = document.createElement('button');
        btn.className = 'sudoku-key-btn';
        btn.textContent = n;
        btn.addEventListener('click', () => setSudokuCell(n));
        keypad.appendChild(btn);
      }
      const eraseBtn = document.createElement('button');
      eraseBtn.className = 'sudoku-key-btn';
      eraseBtn.textContent = '⌫';
      eraseBtn.addEventListener('click', () => setSudokuCell(0));
      keypad.appendChild(eraseBtn);
    }

    const newBtn = document.getElementById('sudokuNewBtn');
    if (newBtn) newBtn.addEventListener('click', loadNewSudoku);
  }

  function loadNewSudoku() {
    const preset = SUDOKU_PRESETS[0];
    sudokuSolution = JSON.parse(JSON.stringify(preset.sol));
    sudokuBoard = JSON.parse(JSON.stringify(preset.mask));
    sudokuSelected = null;
    renderSudoku();
    const status = document.getElementById('sudokuStatus');
    if (status) status.textContent = 'Selecciona una celda y digita un número (1 al 9).';
  }

  function renderSudoku() {
    const grid = document.getElementById('sudokuGridEl');
    if (!grid) return;
    grid.innerHTML = '';

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const cell = document.createElement('div');
        const val = sudokuBoard[r][c];
        const isInitial = SUDOKU_PRESETS[0].mask[r][c] !== 0;

        cell.className = `sudoku-cell ${isInitial ? 'initial' : ''}`;
        if (sudokuSelected && sudokuSelected.r === r && sudokuSelected.c === c) {
          cell.classList.add('selected');
        } else if (sudokuSelected && (sudokuSelected.r === r || sudokuSelected.c === c)) {
          cell.classList.add('highlight');
        }

        cell.textContent = val !== 0 ? val : '';
        cell.addEventListener('click', () => {
          if (!isInitial) {
            sudokuSelected = { r, c };
            renderSudoku();
          }
        });

        grid.appendChild(cell);
      }
    }
  }

  function setSudokuCell(num) {
    if (!sudokuSelected) return;
    const { r, c } = sudokuSelected;
    if (SUDOKU_PRESETS[0].mask[r][c] !== 0) return;

    sudokuBoard[r][c] = num;
    renderSudoku();
    checkSudokuWin();
  }

  function checkSudokuWin() {
    let full = true;
    let correct = true;
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (sudokuBoard[r][c] === 0) full = false;
        if (sudokuBoard[r][c] !== sudokuSolution[r][c]) correct = false;
      }
    }
    if (full && correct) {
      const status = document.getElementById('sudokuStatus');
      if (status) status.textContent = '¡Felicidades! ¡Sudoku resuelto con éxito! 🎉';
      triggerGameWin('Sudoku');
    }
  }

  // ==========================================================================
  // 3. 2048 ENGINE
  // ==========================================================================
  let board2048 = [];
  let score2048 = 0;
  let best2048 = parseInt(localStorage.getItem('sf_2048_best') || '0', 10);

  function init2048() {
    const restartBtn = document.getElementById('restart2048Btn');
    if (restartBtn) restartBtn.addEventListener('click', start2048);

    window.addEventListener('keydown', (e) => {
      if (activeTab !== '2048') return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 's', 'a', 'd'].includes(e.key)) {
        e.preventDefault();
        if (e.key === 'ArrowUp' || e.key === 'w') move2048('up');
        if (e.key === 'ArrowDown' || e.key === 's') move2048('down');
        if (e.key === 'ArrowLeft' || e.key === 'a') move2048('left');
        if (e.key === 'ArrowRight' || e.key === 'd') move2048('right');
      }
    });

    start2048();
  }

  function start2048() {
    board2048 = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ];
    score2048 = 0;
    spawn2048();
    spawn2048();
    render2048();
  }

  function spawn2048() {
    const empty = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (board2048[r][c] === 0) empty.push({ r, c });
      }
    }
    if (empty.length === 0) return;
    const spot = empty[Math.floor(Math.random() * empty.length)];
    board2048[spot.r][spot.c] = Math.random() < 0.9 ? 2 : 4;
  }

  function render2048() {
    const grid = document.getElementById('board2048El');
    if (!grid) return;
    grid.innerHTML = '';

    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const val = board2048[r][c];
        const tile = document.createElement('div');
        tile.className = 'game2048-tile';
        if (val > 0) {
          tile.setAttribute('data-val', val);
          tile.textContent = val;
        }
        grid.appendChild(tile);
      }
    }

    const curEl = document.getElementById('score2048Val');
    if (curEl) curEl.textContent = score2048;
    const bestEl = document.getElementById('best2048Val');
    if (bestEl) bestEl.textContent = best2048;
  }

  function move2048(dir) {
    let moved = false;
    const slide = (row) => {
      let filtered = row.filter(x => x !== 0);
      for (let i = 0; i < filtered.length - 1; i++) {
        if (filtered[i] === filtered[i + 1]) {
          filtered[i] *= 2;
          score2048 += filtered[i];
          filtered.splice(i + 1, 1);
          moved = true;
        }
      }
      while (filtered.length < 4) filtered.push(0);
      return filtered;
    };

    if (dir === 'left') {
      for (let r = 0; r < 4; r++) {
        const prev = [...board2048[r]];
        board2048[r] = slide(board2048[r]);
        if (prev.join() !== board2048[r].join()) moved = true;
      }
    } else if (dir === 'right') {
      for (let r = 0; r < 4; r++) {
        const prev = [...board2048[r]];
        board2048[r] = slide(board2048[r].reverse()).reverse();
        if (prev.join() !== board2048[r].join()) moved = true;
      }
    } else if (dir === 'up') {
      for (let c = 0; c < 4; c++) {
        const col = [board2048[0][c], board2048[1][c], board2048[2][c], board2048[3][c]];
        const next = slide(col);
        for (let r = 0; r < 4; r++) {
          if (board2048[r][c] !== next[r]) moved = true;
          board2048[r][c] = next[r];
        }
      }
    } else if (dir === 'down') {
      for (let c = 0; c < 4; c++) {
        const col = [board2048[3][c], board2048[2][c], board2048[1][c], board2048[0][c]];
        const next = slide(col);
        for (let r = 0; r < 4; r++) {
          if (board2048[3 - r][c] !== next[r]) moved = true;
          board2048[3 - r][c] = next[r];
        }
      }
    }

    if (moved) {
      if (score2048 > best2048) {
        best2048 = score2048;
        localStorage.setItem('sf_2048_best', String(best2048));
      }
      spawn2048();
      render2048();
    }
  }

  // ==========================================================================
  // 4. CHECKERS (Damas)
  // ==========================================================================
  let checkersBoard = [];
  let checkersTurn = 'red';
  let checkersSelected = null;

  function initCheckers() {
    resetCheckers();
    const btn = document.getElementById('checkersResetBtn');
    if (btn) btn.addEventListener('click', resetCheckers);
  }

  function resetCheckers() {
    checkersBoard = Array(8).fill(null).map(() => Array(8).fill(null));
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 8; c++) {
        if ((r + c) % 2 === 1) checkersBoard[r][c] = { color: 'black', king: false };
      }
    }
    for (let r = 5; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if ((r + c) % 2 === 1) checkersBoard[r][c] = { color: 'red', king: false };
      }
    }
    checkersTurn = 'red';
    checkersSelected = null;
    renderCheckers();
  }

  function renderCheckers() {
    const el = document.getElementById('checkersBoardEl');
    if (!el) return;
    el.innerHTML = '';

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const cell = document.createElement('div');
        const isDark = (r + c) % 2 === 1;
        cell.className = `checkers-cell ${isDark ? 'dark' : 'light'}`;

        const piece = checkersBoard[r][c];
        if (piece) {
          const pEl = document.createElement('div');
          pEl.className = `checkers-piece ${piece.color}`;
          if (piece.king) pEl.textContent = '👑';
          cell.appendChild(pEl);
        }

        if (checkersSelected && checkersSelected.r === r && checkersSelected.c === c) {
          cell.classList.add('selected');
        }

        cell.addEventListener('click', () => onCheckersClick(r, c));
        el.appendChild(cell);
      }
    }

    const st = document.getElementById('checkersStatus');
    if (st) st.textContent = `Turno: ${checkersTurn === 'red' ? 'Rojas' : 'Azules'}`;
  }

  function onCheckersClick(r, c) {
    const piece = checkersBoard[r][c];
    if (checkersSelected) {
      const sr = checkersSelected.r;
      const sc = checkersSelected.c;
      const moving = checkersBoard[sr][sc];

      // Simple 1-step diagonal move
      const dr = r - sr;
      const dc = Math.abs(c - sc);
      const isForward = moving.color === 'red' ? dr === -1 : dr === 1;
      const validStep = (moving.king || isForward) && Math.abs(dr) === 1 && dc === 1;

      // Capture jump
      const validJump = Math.abs(dr) === 2 && dc === 2;
      const midR = (r + sr) / 2;
      const midC = (c + sc) / 2;
      const jumpedPiece = validJump ? checkersBoard[midR][midC] : null;

      if (!piece && (validStep || (validJump && jumpedPiece && jumpedPiece.color !== moving.color))) {
        checkersBoard[r][c] = moving;
        checkersBoard[sr][sc] = null;
        if (validJump) checkersBoard[midR][midC] = null;

        // King promotion
        if (moving.color === 'red' && r === 0) moving.king = true;
        if (moving.color === 'black' && r === 7) moving.king = true;

        checkersSelected = null;
        checkersTurn = checkersTurn === 'red' ? 'black' : 'red';
        renderCheckers();
        return;
      }
    }

    if (piece && piece.color === checkersTurn) {
      checkersSelected = { r, c };
      renderCheckers();
    }
  }

  // ==========================================================================
  // 5. MEMORY GAME
  // ==========================================================================
  const MEMORY_ICONS = ['⚛️', '📐', '💻', '🧠', '🔬', '🪐', '📚', '⚡'];
  let memoryCards = [];
  let flipped = [];
  let memoryMoves = 0;

  function initMemory() {
    const btn = document.getElementById('memoryResetBtn');
    if (btn) btn.addEventListener('click', startMemory);
    startMemory();
  }

  function startMemory() {
    memoryMoves = 0;
    flipped = [];
    const deck = [...MEMORY_ICONS, ...MEMORY_ICONS].sort(() => Math.random() - 0.5);
    memoryCards = deck.map((icon, id) => ({ id, icon, matched: false }));
    renderMemory();
    updateMemoryStats();
  }

  function renderMemory() {
    const grid = document.getElementById('memoryGridEl');
    if (!grid) return;
    grid.innerHTML = '';

    memoryCards.forEach((c, idx) => {
      const card = document.createElement('div');
      const isFlipped = flipped.includes(idx) || c.matched;
      card.className = `memory-card ${isFlipped ? '' : 'hidden-card'} ${c.matched ? 'matched' : ''}`;
      card.textContent = isFlipped ? c.icon : '';

      card.addEventListener('click', () => {
        if (flipped.length < 2 && !flipped.includes(idx) && !c.matched) {
          flipped.push(idx);
          renderMemory();

          if (flipped.length === 2) {
            memoryMoves++;
            updateMemoryStats();
            const [i1, i2] = flipped;
            if (memoryCards[i1].icon === memoryCards[i2].icon) {
              memoryCards[i1].matched = true;
              memoryCards[i2].matched = true;
              flipped = [];
              renderMemory();
              if (memoryCards.every(card => card.matched)) {
                triggerGameWin('Memoria');
              }
            } else {
              setTimeout(() => {
                flipped = [];
                renderMemory();
              }, 800);
            }
          }
        }
      });

      grid.appendChild(card);
    });
  }

  function updateMemoryStats() {
    const el = document.getElementById('memoryMovesVal');
    if (el) el.textContent = `Movimientos: ${memoryMoves}`;
  }

  // ==========================================================================
  // 6. TIC-TAC-TOE (Tres en Raya)
  // ==========================================================================
  let tttBoard = Array(9).fill('');
  let tttTurn = 'X';
  let tttActive = true;

  function initTicTacToe() {
    const btn = document.getElementById('tttResetBtn');
    if (btn) btn.addEventListener('click', resetTicTacToe);
    resetTicTacToe();
  }

  function resetTicTacToe() {
    tttBoard = Array(9).fill('');
    tttTurn = 'X';
    tttActive = true;
    renderTicTacToe();
    updateTTTStatus('Tu turno (X)');
  }

  function renderTicTacToe() {
    const grid = document.getElementById('tttGridEl');
    if (!grid) return;
    grid.innerHTML = '';

    tttBoard.forEach((sym, idx) => {
      const cell = document.createElement('div');
      cell.className = 'tictactoe-cell';
      cell.setAttribute('data-symbol', sym);
      cell.textContent = sym;
      cell.addEventListener('click', () => onTTTClick(idx));
      grid.appendChild(cell);
    });
  }

  function onTTTClick(idx) {
    if (!tttActive || tttBoard[idx] !== '') return;
    tttBoard[idx] = tttTurn;
    renderTicTacToe();

    if (checkTTTWin(tttTurn)) {
      updateTTTStatus(`¡${tttTurn} ha ganado! 🎉`);
      triggerGameWin('Tres en Raya');
      tttActive = false;
      return;
    }

    if (tttBoard.every(c => c !== '')) {
      updateTTTStatus('¡Empate!');
      tttActive = false;
      return;
    }

    tttTurn = tttTurn === 'X' ? 'O' : 'X';
    updateTTTStatus(`Turno de la computadora...`);

    setTimeout(() => {
      if (!tttActive) return;
      makeTTTAIMove();
    }, 250);
  }

  function makeTTTAIMove() {
    const emptyIndices = tttBoard.map((v, i) => v === '' ? i : null).filter(v => v !== null);
    if (emptyIndices.length === 0) return;

    // AI block or win
    let chosen = emptyIndices[0];
    for (const i of emptyIndices) {
      tttBoard[i] = 'O';
      if (checkTTTWin('O')) { chosen = i; tttBoard[i] = ''; break; }
      tttBoard[i] = '';
    }

    tttBoard[chosen] = 'O';
    renderTicTacToe();

    if (checkTTTWin('O')) {
      updateTTTStatus('La computadora ha ganado.');
      tttActive = false;
      return;
    }

    if (tttBoard.every(c => c !== '')) {
      updateTTTStatus('¡Empate!');
      tttActive = false;
      return;
    }

    tttTurn = 'X';
    updateTTTStatus('Tu turno (X)');
  }

  function checkTTTWin(p) {
    const wins = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];
    return wins.some(([a, b, c]) => tttBoard[a] === p && tttBoard[b] === p && tttBoard[c] === p);
  }

  function updateTTTStatus(msg) {
    const el = document.getElementById('tttStatus');
    if (el) el.textContent = msg;
  }

  // Trigger celebration on game win
  function triggerGameWin(gameName) {
    if (typeof StudentFlow !== 'undefined' && StudentFlow.showToast) {
      StudentFlow.showToast(`¡Victoria en ${gameName}! 🎉 Descanso completado.`);
    }
  }

  // Launch on ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGameCenter);
  } else {
    initGameCenter();
  }
})();

