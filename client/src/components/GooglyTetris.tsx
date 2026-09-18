import React, { useState, useEffect, useRef, useCallback } from "react";
import { Play, Pause, RotateCcw, RotateCw, ArrowLeft, ArrowRight, ArrowDown, ArrowUp, ArrowDownToLine } from "lucide-react";

// Googly Audio feedback generator
function playTetrisSound(type: "move" | "rotate" | "clear" | "drop" | "gameover", soundOn: boolean = true) {
  if (!soundOn) return;
  try {
    const AudioContextConst =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioContextConst();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === "move") {
      osc.type = "square";
      osc.frequency.setValueAtTime(200, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03);
      osc.start();
      osc.stop(ctx.currentTime + 0.035);
    } else if (type === "rotate") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(320, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(540, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } else if (type === "drop") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 0.06);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.065);
      osc.start();
      osc.stop(ctx.currentTime + 0.07);
    } else if (type === "clear") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.06);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.start();
      osc.stop(ctx.currentTime + 0.16);
    } else if (type === "gameover") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
      osc.start();
      osc.stop(ctx.currentTime + 0.33);
    }
  } catch {
    // Ignore audio context errors
  }
}

// 10 Columns x 18 Rows
const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 18;

// Tetromino definitions
const TETROMINOES: Record<string, { shape: number[][]; color: string }> = {
  I: {
    shape: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    color: "#B6F64A", // Calibration Lime
  },
  J: {
    shape: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: "#FF6B4A", // Ember Orange
  },
  L: {
    shape: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: "#4A90E2", // Steel Blue
  },
  O: {
    shape: [
      [1, 1],
      [1, 1],
    ],
    color: "#EFEEE8", // Bone White
  },
  S: {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
    color: "#E6F64A", // Acid Yellow
  },
  T: {
    shape: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: "#9D9D96", // Muted Silver
  },
  Z: {
    shape: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0],
    ],
    color: "#4AF67C", // Neon Green
  },
};

const TETROMINO_KEYS = ["I", "J", "L", "O", "S", "T", "Z"];

function getRandomTetromino() {
  const key = TETROMINO_KEYS[Math.floor(Math.random() * TETROMINO_KEYS.length)];
  return { key, ...TETROMINOES[key] };
}

function createEmptyBoard() {
  return Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill(0));
}

interface GooglyTetrisProps {
  soundEnabled?: boolean;
}

export function GooglyTetris({ soundEnabled = true }: GooglyTetrisProps) {
  const [board, setBoard] = useState<(string | number)[][]>(createEmptyBoard);
  const [currentPiece, setCurrentPiece] = useState<{
    shape: number[][];
    color: string;
    key: string;
    x: number;
    y: number;
  } | null>(null);
  const [nextPiece, setNextPiece] = useState(getRandomTetromino);
  const [score, setScore] = useState(0);
  const [lines, setLines] = useState(0);
  const [level, setLevel] = useState(1);
  const [highScore, setHighScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  // Load high score from localStorage
  useEffect(() => {
    try {
      const savedHighScore = localStorage.getItem("googly_tetris_highscore");
      if (savedHighScore) setHighScore(parseInt(savedHighScore, 10));
    } catch {
      // Ignore
    }
  }, []);

  // Check collision helper
  const checkCollision = useCallback(
    (piece: { shape: number[][]; x: number; y: number }, targetBoard: (string | number)[][]) => {
      for (let r = 0; r < piece.shape.length; r++) {
        for (let c = 0; c < piece.shape[r].length; c++) {
          if (piece.shape[r][c] !== 0) {
            const newX = piece.x + c;
            const newY = piece.y + r;
            if (
              newX < 0 ||
              newX >= BOARD_WIDTH ||
              newY >= BOARD_HEIGHT ||
              (newY >= 0 && targetBoard[newY][newX] !== 0)
            ) {
              return true;
            }
          }
        }
      }
      return false;
    },
    []
  );

  // Spawn new piece
  const spawnPiece = useCallback(() => {
    const piece = nextPiece;
    const next = getRandomTetromino();
    setNextPiece(next);

    const startX = Math.floor((BOARD_WIDTH - piece.shape[0].length) / 2);
    const startY = 0;

    const newPiece = {
      shape: piece.shape,
      color: piece.color,
      key: piece.key,
      x: startX,
      y: startY,
    };

    if (checkCollision(newPiece, board)) {
      setGameOver(true);
      setIsPlaying(false);
      playTetrisSound("gameover", soundEnabled);
    } else {
      setCurrentPiece(newPiece);
    }
  }, [nextPiece, board, checkCollision, soundEnabled]);

  // Start new game
  const startGame = () => {
    setBoard(createEmptyBoard());
    setScore(0);
    setLines(0);
    setLevel(1);
    setGameOver(false);
    setIsPaused(false);
    setIsPlaying(true);
    const firstPiece = getRandomTetromino();
    const nextP = getRandomTetromino();
    setNextPiece(nextP);
    const startX = Math.floor((BOARD_WIDTH - firstPiece.shape[0].length) / 2);
    setCurrentPiece({
      shape: firstPiece.shape,
      color: firstPiece.color,
      key: firstPiece.key,
      x: startX,
      y: 0,
    });
    playTetrisSound("move", soundEnabled);
  };

  // Lock piece to board
  const lockPiece = useCallback(() => {
    if (!currentPiece) return;

    const newBoard = board.map((row) => [...row]);
    for (let r = 0; r < currentPiece.shape.length; r++) {
      for (let c = 0; c < currentPiece.shape[r].length; c++) {
        if (currentPiece.shape[r][c] !== 0) {
          const boardY = currentPiece.y + r;
          const boardX = currentPiece.x + c;
          if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
            newBoard[boardY][boardX] = currentPiece.color;
          }
        }
      }
    }

    // Check completed lines
    let clearedLines = 0;
    const filteredBoard: (string | number)[][] = [];
    for (let r = 0; r < BOARD_HEIGHT; r++) {
      if (newBoard[r].every((cell) => cell !== 0)) {
        clearedLines++;
      } else {
        filteredBoard.push(newBoard[r]);
      }
    }

    while (filteredBoard.length < BOARD_HEIGHT) {
      filteredBoard.unshift(Array(BOARD_WIDTH).fill(0));
    }

    if (clearedLines > 0) {
      playTetrisSound("clear", soundEnabled);
      const points = [0, 100, 300, 500, 800][clearedLines] * level;
      const newScore = score + points;
      const newLines = lines + clearedLines;
      const newLevel = Math.floor(newLines / 10) + 1;

      setScore(newScore);
      setLines(newLines);
      setLevel(newLevel);
      if (newScore > highScore) {
        setHighScore(newScore);
        try {
          localStorage.setItem("googly_tetris_highscore", String(newScore));
        } catch {
          // Ignore
        }
      }
    } else {
      playTetrisSound("drop", soundEnabled);
    }

    setBoard(filteredBoard);
    spawnPiece();
  }, [currentPiece, board, level, score, lines, highScore, spawnPiece, soundEnabled]);

  // Move current piece down
  const moveDown = useCallback(() => {
    if (!currentPiece || !isPlaying || isPaused || gameOver) return;

    const movedPiece = { ...currentPiece, y: currentPiece.y + 1 };
    if (checkCollision(movedPiece, board)) {
      lockPiece();
    } else {
      setCurrentPiece(movedPiece);
    }
  }, [currentPiece, isPlaying, isPaused, gameOver, checkCollision, board, lockPiece]);

  // Move left
  const moveLeft = () => {
    if (!currentPiece || !isPlaying || isPaused || gameOver) return;
    const movedPiece = { ...currentPiece, x: currentPiece.x - 1 };
    if (!checkCollision(movedPiece, board)) {
      setCurrentPiece(movedPiece);
      playTetrisSound("move", soundEnabled);
    }
  };

  // Move right
  const moveRight = () => {
    if (!currentPiece || !isPlaying || isPaused || gameOver) return;
    const movedPiece = { ...currentPiece, x: currentPiece.x + 1 };
    if (!checkCollision(movedPiece, board)) {
      setCurrentPiece(movedPiece);
      playTetrisSound("move", soundEnabled);
    }
  };

  // Rotate piece
  const rotatePiece = () => {
    if (!currentPiece || !isPlaying || isPaused || gameOver) return;

    const rotatedShape = currentPiece.shape[0].map((_, index) =>
      currentPiece.shape.map((row) => row[index]).reverse()
    );

    const rotatedPiece = { ...currentPiece, shape: rotatedShape };

    // Wall kick check
    let offset = 0;
    if (checkCollision(rotatedPiece, board)) {
      if (!checkCollision({ ...rotatedPiece, x: rotatedPiece.x - 1 }, board)) {
        offset = -1;
      } else if (!checkCollision({ ...rotatedPiece, x: rotatedPiece.x + 1 }, board)) {
        offset = 1;
      } else {
        return;
      }
    }

    setCurrentPiece({ ...rotatedPiece, x: rotatedPiece.x + offset });
    playTetrisSound("rotate", soundEnabled);
  };

  // Hard drop
  const hardDrop = () => {
    if (!currentPiece || !isPlaying || isPaused || gameOver) return;

    let dropY = currentPiece.y;
    while (!checkCollision({ ...currentPiece, y: dropY + 1 }, board)) {
      dropY++;
    }

    setCurrentPiece({ ...currentPiece, y: dropY });
    setTimeout(() => {
      lockPiece();
    }, 10);
  };

  // Game loop tick
  useEffect(() => {
    if (!isPlaying || isPaused || gameOver) return;

    const speed = Math.max(100, 800 - (level - 1) * 70);
    gameLoopRef.current = setInterval(moveDown, speed);

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [isPlaying, isPaused, gameOver, level, moveDown]);

  // Keyboard Event Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying || isPaused || gameOver) return;

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        moveLeft();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        moveRight();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        moveDown();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        rotatePiece();
      } else if (e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        hardDrop();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  // Render merged board with current active piece
  const displayBoard = board.map((row) => [...row]);
  if (currentPiece) {
    for (let r = 0; r < currentPiece.shape.length; r++) {
      for (let c = 0; c < currentPiece.shape[r].length; c++) {
        if (currentPiece.shape[r][c] !== 0) {
          const boardY = currentPiece.y + r;
          const boardX = currentPiece.x + c;
          if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
            displayBoard[boardY][boardX] = currentPiece.color;
          }
        }
      }
    }
  }

  return (
    <div className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded-md p-3 font-mono shadow-2xl relative overflow-hidden flex flex-col justify-between">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-[var(--line)] pb-2 mb-2">
        <div className="flex items-center gap-1.5 text-[9px] text-[var(--acid)] font-bold tracking-widest uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--acid)] animate-pulse" />
          <span>GOOGLY.TETRIS // V1.0</span>
        </div>
        <div className="text-[9px] text-[var(--muted)]">
          HIGH: <span className="text-[var(--ink)] font-bold">{highScore}</span>
        </div>
      </div>

      {/* Main Game Container */}
      <div className="grid grid-cols-12 gap-2 items-start">
        {/* Left Side: 10x18 Matrix Screen */}
        <div className="col-span-8 bg-[#0a0a09] border border-[var(--line)] p-1 rounded-xs relative">
          <div
            className="grid gap-[1px]"
            style={{
              gridTemplateColumns: `repeat(${BOARD_WIDTH}, minmax(0, 1fr))`,
            }}
          >
            {displayBoard.map((row, r) =>
              row.map((cell, c) => (
                <div
                  key={`${r}-${c}`}
                  className="aspect-square rounded-[1px] transition-colors"
                  style={{
                    backgroundColor: cell !== 0 ? (cell as string) : "rgba(255,255,255,0.03)",
                    border: cell !== 0 ? "1px solid rgba(0,0,0,0.4)" : "1px solid rgba(255,255,255,0.02)",
                    boxShadow: cell !== 0 ? `0 0 6px ${cell}44` : "none",
                  }}
                />
              ))
            )}
          </div>

          {/* Game Over Overlay */}
          {gameOver && (
            <div className="absolute inset-0 bg-[#000]/85 flex flex-col items-center justify-center p-2 text-center z-20">
              <span className="text-xs text-[var(--acid)] font-bold mb-1">[GAME OVER]</span>
              <span className="text-[9px] text-[var(--muted)] mb-3">FINAL SCORE: {score}</span>
              <button
                type="button"
                className="mono text-[9px] bg-[var(--acid)] text-black px-3 py-1.5 rounded-xs font-bold hover:opacity-90 cursor-pointer"
                onClick={startGame}
              >
                PLAY AGAIN
              </button>
            </div>
          )}

          {/* Paused Overlay */}
          {isPaused && isPlaying && !gameOver && (
            <div className="absolute inset-0 bg-[#000]/75 flex items-center justify-center text-xs text-[var(--acid)] font-bold z-20">
              PAUSED
            </div>
          )}
        </div>

        {/* Right Side: Score, Next Piece & Telemetry */}
        <div className="col-span-4 space-y-2 text-[9px]">
          {/* Next Piece Box */}
          <div className="bg-[var(--surface)] border border-[var(--line)] p-2 rounded-xs">
            <span className="text-[8px] text-[var(--muted)] uppercase block mb-1">NEXT BLOCK</span>
            <div className="grid grid-cols-4 gap-[1px] aspect-square items-center justify-center p-1 bg-[#0a0a09]">
              {nextPiece.shape.map((row, r) =>
                row.map((cell, c) => (
                  <div
                    key={`next-${r}-${c}`}
                    className="aspect-square rounded-[1px]"
                    style={{
                      backgroundColor: cell !== 0 ? nextPiece.color : "transparent",
                    }}
                  />
                ))
              )}
            </div>
          </div>

          {/* Telemetry Stats */}
          <div className="bg-[var(--surface)] border border-[var(--line)] p-2 rounded-xs space-y-1.5">
            <div>
              <span className="text-[8px] text-[var(--muted)] block">SCORE</span>
              <span className="text-xs font-bold text-[var(--acid)]">{score}</span>
            </div>
            <div>
              <span className="text-[8px] text-[var(--muted)] block">LINES</span>
              <span className="text-xs font-bold text-[var(--ink)]">{lines}</span>
            </div>
            <div>
              <span className="text-[8px] text-[var(--muted)] block">LEVEL</span>
              <span className="text-xs font-bold text-[var(--ink)]">{level}</span>
            </div>
          </div>

          {/* Start / Pause Control Buttons */}
          <div className="space-y-1">
            {!isPlaying || gameOver ? (
              <button
                type="button"
                className="w-full mono text-[9px] bg-[var(--acid)] text-black font-bold py-1.5 rounded-xs hover:opacity-90 cursor-pointer flex items-center justify-center gap-1"
                onClick={startGame}
              >
                <Play size={10} /> <span>START</span>
              </button>
            ) : (
              <button
                type="button"
                className="w-full mono text-[9px] bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] py-1.5 rounded-xs hover:border-[var(--ink)] cursor-pointer flex items-center justify-center gap-1"
                onClick={() => setIsPaused((prev) => !prev)}
              >
                {isPaused ? <Play size={10} /> : <Pause size={10} />}
                <span>{isPaused ? "RESUME" : "PAUSE"}</span>
              </button>
            )}

            {isPlaying && (
              <button
                type="button"
                className="w-full mono text-[8px] text-[var(--muted)] hover:text-[var(--ink)] text-center py-0.5 cursor-pointer block"
                onClick={startGame}
              >
                RESET
              </button>
            )}
          </div>
        </div>
      </div>

      {/* On-Screen Touch / Click Console Gamepad Controls */}
      <div className="mt-2.5 pt-2.5 border-t border-[var(--line)]">
        <div className="grid grid-cols-5 gap-1.5">
          {/* MOVE LEFT BUTTON - ELECTRIC CYAN ICON */}
          <button
            type="button"
            aria-label="Move Left"
            className="group bg-[var(--surface)] hover:bg-[var(--surface-2)] border border-[var(--line)] py-2 rounded-xs flex items-center justify-center cursor-pointer transition-all shadow-[0_2px_0_rgba(0,0,0,0.4)] active:translate-y-[1px] active:shadow-none select-none"
            onClick={moveLeft}
          >
            <div className="text-[#38bdf8] drop-shadow-[0_0_6px_rgba(56,189,248,0.65)] group-hover:scale-115 transition-transform">
              <ArrowLeft size={16} strokeWidth={2.5} />
            </div>
          </button>

          {/* ROTATE BUTTON - NEON AMBER ICON */}
          <button
            type="button"
            aria-label="Rotate"
            className="group bg-[var(--surface)] hover:bg-[var(--surface-2)] border border-[var(--line)] py-2 rounded-xs flex items-center justify-center cursor-pointer transition-all shadow-[0_2px_0_rgba(0,0,0,0.4)] active:translate-y-[1px] active:shadow-none select-none"
            onClick={rotatePiece}
          >
            <div className="text-[#facc15] drop-shadow-[0_0_6px_rgba(250,204,21,0.65)] group-hover:scale-115 group-hover:rotate-45 transition-transform">
              <RotateCw size={16} strokeWidth={2.5} />
            </div>
          </button>

          {/* MOVE RIGHT BUTTON - ELECTRIC CYAN ICON */}
          <button
            type="button"
            aria-label="Move Right"
            className="group bg-[var(--surface)] hover:bg-[var(--surface-2)] border border-[var(--line)] py-2 rounded-xs flex items-center justify-center cursor-pointer transition-all shadow-[0_2px_0_rgba(0,0,0,0.4)] active:translate-y-[1px] active:shadow-none select-none"
            onClick={moveRight}
          >
            <div className="text-[#38bdf8] drop-shadow-[0_0_6px_rgba(56,189,248,0.65)] group-hover:scale-115 transition-transform">
              <ArrowRight size={16} strokeWidth={2.5} />
            </div>
          </button>

          {/* SOFT DROP BUTTON - EMBER ORANGE ICON */}
          <button
            type="button"
            aria-label="Soft Drop"
            className="group bg-[var(--surface)] hover:bg-[var(--surface-2)] border border-[var(--line)] py-2 rounded-xs flex items-center justify-center cursor-pointer transition-all shadow-[0_2px_0_rgba(0,0,0,0.4)] active:translate-y-[1px] active:shadow-none select-none"
            onClick={moveDown}
          >
            <div className="text-[#fb923c] drop-shadow-[0_0_6px_rgba(251,146,60,0.65)] group-hover:scale-115 transition-transform">
              <ArrowDown size={16} strokeWidth={2.5} />
            </div>
          </button>

          {/* HARD DROP BUTTON - ACID LIME ICON */}
          <button
            type="button"
            aria-label="Hard Drop"
            className="group bg-[var(--surface)] hover:bg-[var(--surface-2)] border border-[var(--line)] py-2 rounded-xs flex items-center justify-center cursor-pointer transition-all shadow-[0_2px_0_rgba(0,0,0,0.4)] active:translate-y-[1px] active:shadow-none select-none"
            onClick={hardDrop}
          >
            <div className="text-[#b6f64a] drop-shadow-[0_0_6px_rgba(182,246,74,0.7)] group-hover:scale-115 transition-transform">
              <ArrowDownToLine size={16} strokeWidth={2.5} />
            </div>
          </button>
        </div>
      </div>

      <div className="mt-1.5 text-[8px] text-[var(--muted)] text-center tracking-wider uppercase select-none">
        KEYS: ← → MOVE / ↑ ROTATE / SPACE DROP
      </div>
    </div>
  );
}
