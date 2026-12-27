import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Play, Info } from "lucide-react";

interface GridNode {
  row: number;
  col: number;
  isStart: boolean;
  isEnd: boolean;
  isWall: boolean;
  isVisited: boolean;
  isPath: boolean;
}

export function PathVisualizer() {
  const host = useRef<HTMLDivElement>(null);
  const [columns, setColumns] = useState<number | null>(null);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      setColumns(width < 362 ? 9 : width < 510 ? 12 : 18);
    });
    observer.observe(host.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={host} className="map-host w-full mx-auto">
      {columns && <PathGrid key={columns} columns={columns} />}
    </div>
  );
}

function PathGrid({ columns: COLS }: { columns: number }) {
  const ROWS = 12;
  const START_ROW = 2;
  const START_COL = 2;
  const END_ROW = 9;
  const END_COL = COLS - 3;

  const [grid, setGrid] = useState<GridNode[][]>([]);
  const timer = useRef<number>();
  const brush = useRef<boolean | null>(null);
  const [cursor, setCursor] = useState(0);
  const [isSolving, setIsSolving] = useState(false);
  const [pathFound, setPathFound] = useState<boolean | null>(null);
  const [nodesVisitedCount, setNodesVisitedCount] = useState(0);
  const [pathLength, setPathLength] = useState(0);

  // Initialize/reset grid
  const initializeGrid = (clearWalls = true) => {
    const newGrid: GridNode[][] = [];
    for (let r = 0; r < ROWS; r++) {
      const currentRow: GridNode[] = [];
      for (let c = 0; c < COLS; c++) {
        const isStart = r === START_ROW && c === START_COL;
        const isEnd = r === END_ROW && c === END_COL;

        // Keep existing walls if clearWalls is false
        let isWall = false;
        if (!clearWalls && grid[r] && grid[r][c]) {
          isWall = grid[r][c].isWall;
        }

        currentRow.push({
          row: r,
          col: c,
          isStart,
          isEnd,
          isWall,
          isVisited: false,
          isPath: false,
        });
      }
      newGrid.push(currentRow);
    }
    setGrid(newGrid);
    setPathFound(null);
    setNodesVisitedCount(0);
    setPathLength(0);
  };

  useEffect(() => {
    initializeGrid(true);
    return () => window.clearTimeout(timer.current);
  }, []);

  function paint(cell: GridNode, wall: boolean) {
    if (isSolving || cell.isStart || cell.isEnd || cell.isWall === wall) return;
    setGrid((prev) =>
      prev.map((row) =>
        row.map((node) => ({
          ...node,
          isVisited: false,
          isPath: false,
          isWall: node.row === cell.row && node.col === cell.col ? wall : node.isWall,
        })),
      ),
    );
    setPathFound(null);
    setPathLength(0);
    setNodesVisitedCount(0);
  }

  function draw(e: React.PointerEvent<HTMLDivElement>) {
    if (brush.current === null || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const box = e.currentTarget.getBoundingClientRect();
    const row = Math.floor(((e.clientY - box.top) * ROWS) / box.height);
    const col = Math.floor(((e.clientX - box.left) * COLS) / box.width);
    if (grid[row]?.[col]) paint(grid[row][col], brush.current);
  }

  function move(e: React.KeyboardEvent<HTMLButtonElement>, row: number, col: number) {
    const directions: Record<string, number[]> = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
    };
    const delta = directions[e.key];
    if (!delta) return;
    e.preventDefault();
    const next = grid[row + delta[0]]?.[col + delta[1]];
    if (!next) return;
    const index = next.row * COLS + next.col;
    setCursor(index);
    (e.currentTarget.parentElement?.children[index] as HTMLButtonElement)?.focus();
  }

  // Generate a random layout of obstacles
  const generateRandomMaze = () => {
    if (isSolving) return;
    const newGrid: GridNode[][] = [];
    for (let r = 0; r < ROWS; r++) {
      const currentRow: GridNode[] = [];
      for (let c = 0; c < COLS; c++) {
        const isStart = r === START_ROW && c === START_COL;
        const isEnd = r === END_ROW && c === END_COL;
        const isWall = !isStart && !isEnd && Math.random() < 0.28; // ~28% obstacle density

        currentRow.push({
          row: r,
          col: c,
          isStart,
          isEnd,
          isWall,
          isVisited: false,
          isPath: false,
        });
      }
      newGrid.push(currentRow);
    }
    setGrid(newGrid);
    setPathFound(null);
    setNodesVisitedCount(0);
    setPathLength(0);
  };

  // Visual A* Solver Loop
  const runAStar = () => {
    if (isSolving) return;
    setIsSolving(true);
    setPathFound(null);

    // Reset previous search markings first
    initializeGrid(false);

    // Re-fetch current grid state
    const currentGrid = grid.map((r) => r.map((node) => ({ ...node, isVisited: false, isPath: false })));

    const startNode = currentGrid[START_ROW][START_COL];

    // Priority lists
    const openSet: GridNode[] = [startNode];

    // Track parenting for path reconstruction
    const cameFrom = new Map<string, string>(); // 'row,col' -> 'parentRow,parentCol'

    // G values (real distance from start)
    const gScore = new Map<string, number>();
    gScore.set(`${START_ROW},${START_COL}`, 0);

    // F values (real distance + heuristic estimate)
    const fScore = new Map<string, number>();
    const h = (n: GridNode) => Math.abs(n.row - END_ROW) + Math.abs(n.col - END_COL); // Manhattan distance
    fScore.set(`${START_ROW},${START_COL}`, h(startNode));

    // Array to record animation sequence
    const visitedInOrder: GridNode[] = [];
    const pathNodes: GridNode[] = [];
    let success = false;

    while (openSet.length > 0) {
      // Find node with lowest F score in openSet
      openSet.sort((a, b) => {
        const fa = fScore.get(`${a.row},${a.col}`) ?? Infinity;
        const fb = fScore.get(`${b.row},${b.col}`) ?? Infinity;
        return fa - fb;
      });

      const current = openSet.shift()!;

      // If we reached the target, reconstruct path
      if (current.row === END_ROW && current.col === END_COL) {
        success = true;
        let currKey = `${END_ROW},${END_COL}`;
        while (cameFrom.has(currKey)) {
          const [pr, pc] = cameFrom.get(currKey)!.split(",").map(Number);
          if (!(pr === START_ROW && pc === START_COL)) {
            pathNodes.push(currentGrid[pr][pc]);
          }
          currKey = `${pr},${pc}`;
        }
        pathNodes.reverse();
        break;
      }

      // Leave the start marker visible during search
      if (!(current.row === START_ROW && current.col === START_COL)) {
        visitedInOrder.push(current);
      }

      // Check all 4 orthogonal directions
      const directions = [
        [-1, 0], // North
        [1, 0], // South
        [0, -1], // West
        [0, 1], // East
      ];

      for (const [dr, dc] of directions) {
        const nr = current.row + dr;
        const nc = current.col + dc;

        // Verify boundaries
        if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;

        const neighbor = currentGrid[nr][nc];
        if (neighbor.isWall) continue; // obstacle bypass

        const tentativeG = (gScore.get(`${current.row},${current.col}`) ?? Infinity) + 1;
        const neighborG = gScore.get(`${nr},${nc}`) ?? Infinity;

        if (tentativeG < neighborG) {
          cameFrom.set(`${nr},${nc}`, `${current.row},${current.col}`);
          gScore.set(`${nr},${nc}`, tentativeG);
          fScore.set(`${nr},${nc}`, tentativeG + h(neighbor));

          if (!openSet.some((node) => node.row === nr && node.col === nc)) {
            openSet.push(neighbor);
          }
        }
      }
    }

    // Trigger frame animations
    animateSearch(visitedInOrder, pathNodes, success);
  };

  const animateSearch = (visited: GridNode[], path: GridNode[], success: boolean) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const index = (node: GridNode) => node.row * COLS + node.col;
      const marked = new Set(visited.map(index));
      const route = new Set(path.map(index));
      setGrid((prev) =>
        prev.map((row) =>
          row.map((node) => ({
            ...node,
            isVisited: marked.has(index(node)),
            isPath: route.has(index(node)),
          })),
        ),
      );
      setNodesVisitedCount(visited.length);
      setPathLength(success ? path.length + 1 : 0);
      setPathFound(success);
      setIsSolving(false);
      return;
    }
    let visitedIdx = 0;

    const animateVisitedStep = () => {
      if (visitedIdx < visited.length) {
        const node = visited[visitedIdx];
        setGrid((prevGrid) => {
          const newGrid = prevGrid.map((r) => r.map((n) => ({ ...n })));
          newGrid[node.row][node.col].isVisited = true;
          return newGrid;
        });
        setNodesVisitedCount(visitedIdx + 1);
        visitedIdx++;
        timer.current = window.setTimeout(animateVisitedStep, 25);
      } else {
        // visited animations complete, draw final path
        if (success) {
          animatePath(path);
        } else {
          setPathFound(false);
          setIsSolving(false);
        }
      }
    };

    animateVisitedStep();
  };

  const animatePath = (path: GridNode[]) => {
    let pathIdx = 0;

    const animatePathStep = () => {
      if (pathIdx < path.length) {
        const node = path[pathIdx];
        setGrid((prevGrid) => {
          const newGrid = prevGrid.map((r) => r.map((n) => ({ ...n })));
          newGrid[node.row][node.col].isPath = true;
          return newGrid;
        });
        setPathLength(pathIdx + 1);
        pathIdx++;
        timer.current = window.setTimeout(animatePathStep, 45);
      } else {
        setPathLength(path.length + 1);
        setPathFound(true);
        setIsSolving(false);
      }
    };

    animatePathStep();
  };

  return (
    <div className="glass border border-white/[0.05] w-full max-w-4xl mx-auto rounded-lg overflow-hidden flex flex-col lg:flex-row font-mono text-xs select-none shadow-2xl">
      {/* Path Finding Grid */}
      <div className="min-w-0 flex-grow p-3 sm:p-5 bg-black/40 flex flex-col justify-between gap-4">
        <span className="text-[11px] font-bold text-primary uppercase tracking-widest">
          Grid map · S = start · G = goal
        </span>

        {/* Draw Area */}
        <div
          className="maze grid touch-none gap-[1px] bg-white/[0.02] p-[1px] rounded border border-white/[0.05] overflow-hidden select-none w-full"
          style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
          role="group"
          aria-label="Obstacle map. Move with arrow keys. Press space to toggle a wall."
          onPointerDown={(e) => {
            if (isSolving) return;
            const tile = (e.target as HTMLElement).closest("button");
            if (!tile) return;
            const index = Number(tile.dataset.index);
            const cell = grid[Math.floor(index / COLS)][index % COLS];
            setCursor(index);
            if (cell.isStart || cell.isEnd) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            brush.current = !cell.isWall;
            paint(cell, brush.current);
          }}
          onPointerMove={draw}
          onLostPointerCapture={() => {
            brush.current = null;
          }}
        >
          {grid.map((row, rIdx) =>
            row.map((node, cIdx) => {
              let bgClass = "bg-[#060606]";
              const index = rIdx * COLS + cIdx;

              if (node.isStart) bgClass = "bg-green-500";
              else if (node.isEnd) bgClass = "bg-red-400";
              else if (node.isWall) bgClass = "bg-white/50";
              else if (node.isPath) {
                bgClass = "bg-primary";
              } else if (node.isVisited) {
                bgClass = "bg-primary/20";
              }

              return (
                <button
                  key={index}
                  data-index={index}
                  tabIndex={cursor === index ? 0 : -1}
                  aria-label={`Row ${rIdx + 1}, column ${cIdx + 1}, ${node.isStart ? "start" : node.isEnd ? "goal" : node.isWall ? "wall" : "clear"}`}
                  onKeyDown={(e) => move(e, rIdx, cIdx)}
                  onClick={(e) => {
                    if (e.detail === 0) paint(node, !node.isWall);
                  }}
                  className={`aspect-square w-full transition-colors cursor-pointer ${bgClass}`}
                >
                  {node.isStart ? "S" : node.isEnd ? "G" : ""}
                </button>
              );
            }),
          )}
        </div>

        {/* Telemetry info */}
        <div
          role="status"
          className="flex flex-wrap gap-2 justify-between text-[11px] text-muted-foreground pt-3 px-1 border-t border-white/[0.05]"
        >
          <span>
            EXPLORED: <span className="text-white font-bold">{nodesVisitedCount}</span>
          </span>
          <span>
            PATH: <span className="text-white font-bold">{pathLength} steps</span>
          </span>
          <span>
            STATUS:{" "}
            {pathFound === true ? (
              <span className="text-green-400 font-bold">SOLVED</span>
            ) : pathFound === false ? (
              <span className="text-red-400 font-bold">NO PATH FOUND</span>
            ) : isSolving ? (
              <span className="text-primary font-bold animate-pulse">PLANNING...</span>
            ) : (
              <span className="text-muted-foreground font-bold">STANDBY</span>
            )}
          </span>
        </div>
      </div>

      {/* Control Panel (Right) */}
      <div className="w-full lg:w-80 shrink-0 p-6 border-t lg:border-t-0 lg:border-l border-white/[0.05] bg-black/20 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div>
            <h3 className="text-xs font-bold text-white mb-1 uppercase tracking-wider">A* path planner</h3>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Draw walls on the grid or generate a maze. Start the solver to find the shortest route from S to
              G. Use the arrow keys and space to edit with a keyboard.
            </p>
          </div>

          <div className="p-4 bg-white/[0.01] border border-white/[0.05] rounded flex items-start gap-3">
            <Info className="w-4 h-4 text-accent shrink-0 mt-0.5" />
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              A* ranks each cell by the steps taken so far plus the estimated distance to the goal. The robot
              can move one cell up, down, left or right.
            </p>
          </div>
        </div>

        {/* Solver controls */}
        <div className="flex flex-col gap-2 pt-4 border-t border-white/[0.05]">
          <Button variant="outline" className="lab-action w-full" onClick={runAStar} disabled={isSolving}>
            <Play className="w-4 h-4 mr-2" /> Start A* Solver
          </Button>
          <div className="grid grid-cols-2 gap-1.5 select-none">
            <Button
              variant="ghost"
              className="text-muted-foreground hover:text-white font-mono text-[11px] tracking-wider uppercase h-9 rounded shadow-none px-1"
              onClick={generateRandomMaze}
              disabled={isSolving}
            >
              Random Maze
            </Button>
            <Button
              variant="ghost"
              className="text-muted-foreground hover:text-white font-mono text-[11px] tracking-wider uppercase h-9 rounded shadow-none px-1"
              onClick={() => initializeGrid(true)}
              disabled={isSolving}
            >
              Clear Grid
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
