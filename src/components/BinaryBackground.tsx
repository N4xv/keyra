import { useEffect, useRef } from "react";

export function BinaryBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const fontSize = 13;
    const spacingX = 28;
    const spacingY = 28;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    type Cell = {
      x: number;
      y: number;
      char: "0" | "1";
      alpha: number;
      targetAlpha: number;
      speed: number;
    };

    let cells: Cell[] = [];

    const initCells = () => {
      cells = [];
      const cols = Math.ceil(width / spacingX);
      const rows = Math.ceil(height / spacingY);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          cells.push({
            x: c * spacingX + spacingX / 2,
            y: r * spacingY + spacingY / 2,
            char: Math.random() > 0.5 ? "1" : "0",
            alpha: Math.random() * 0.08,
            targetAlpha: Math.random() * 0.12,
            speed: 0.002 + Math.random() * 0.004,
          });
        }
      }
    };

    initCells();

    let animationFrameId: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = `${fontSize}px monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (const cell of cells) {
        if (Math.abs(cell.alpha - cell.targetAlpha) < 0.01) {
          cell.targetAlpha = Math.random() * 0.14;
          if (Math.random() > 0.85) {
            cell.char = cell.char === "1" ? "0" : "1";
          }
        }
        cell.alpha += cell.alpha < cell.targetAlpha ? cell.speed : -cell.speed;

        // Color gris/pizarra muy suave para fondo blanco
        ctx.fillStyle = `rgba(15, 23, 42, ${Math.max(0.02, cell.alpha)})`;
        ctx.fillText(cell.char, cell.x, cell.y);
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initCells();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-white pointer-events-none select-none">
      {/* Cuadricula fina gris muy sutil */}
      <div
        className="absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "56px 56px",
        }}
      />

      {/* Matriz de 0 y 1 */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        style={{
          maskImage:
            "radial-gradient(ellipse 95% 90% at 50% 50%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 95% 90% at 50% 50%, black 40%, transparent 100%)",
        }}
      />
    </div>
  );
}