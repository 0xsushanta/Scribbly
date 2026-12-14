"use client";

import { useRef, useState } from "react";
import { Circle, Plus, RotateCcw, Square, Trash2 } from "lucide-react";
import { Toggle, ToggleGroup, ToggleIcon } from "@ui-sdk/react/toggle";
import { BrandMark } from "@/components/Brand";
import { Button } from "@/components/Button";

type Tool = "rectangle" | "circle";
type Shape = {
  id: number;
  tool: Tool;
  x: number;
  y: number;
  width: number;
  height: number;
  title?: string;
  detail?: string;
};

const example: Shape[] = [
  { id: 1, tool: "rectangle", x: 74, y: 148, width: 175, height: 120, title: "Start", detail: "a new idea" },
  { id: 2, tool: "rectangle", x: 311, y: 148, width: 214, height: 120, title: "Map it", detail: "with your team" },
  { id: 3, tool: "circle", x: 599, y: 132, width: 152, height: 152, title: "See it", detail: "clearly" },
];

function point(event: React.PointerEvent<SVGSVGElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  const scale = Math.min(box.width / 850, box.height / 420);
  const left = box.left + (box.width - 850 * scale) / 2;
  const top = box.top + (box.height - 420 * scale) / 2;
  return {
    x: Math.max(0, Math.min(850, (event.clientX - left) / scale)),
    y: Math.max(0, Math.min(420, (event.clientY - top) / scale)),
  };
}

function shapeFromDrag(tool: Tool, start: { x: number; y: number }, end: { x: number; y: number }): Shape {
  const x = Math.min(start.x, end.x);
  const y = Math.min(start.y, end.y);
  const width = Math.abs(end.x - start.x);
  const height = Math.abs(end.y - start.y);
  if (tool === "circle") {
    const size = Math.min(width, height);
    return { id: 0, tool, x: x + (width - size) / 2, y: y + (height - size) / 2, width: size, height: size };
  }
  return { id: 0, tool, x, y, width, height };
}

function DrawnShape({ shape, draft = false }: { shape: Shape; draft?: boolean }) {
  const className = `preview-shape${draft ? " preview-shape--draft" : ""}`;
  const fill = draft ? "#f9cfae" : "#fff5ec";
  return (
    <g>
      {shape.tool === "circle" ? (
        <circle className={className} cx={shape.x + shape.width / 2} cy={shape.y + shape.height / 2} r={shape.width / 2} fill={fill} stroke="#c96625" strokeWidth="2" />
      ) : (
        <rect className={className} x={shape.x} y={shape.y} width={shape.width} height={shape.height} rx="14" fill={fill} stroke="#c96625" strokeWidth="2" />
      )}
      {shape.title && (
        <g textAnchor="middle" pointerEvents="none">
          <text x={shape.x + shape.width / 2} y={shape.y + shape.height / 2 - 6} fill="#171719" className="diagram-label">{shape.title}</text>
          <text x={shape.x + shape.width / 2} y={shape.y + shape.height / 2 + 19} fill="#66686c" className="diagram-detail">{shape.detail}</text>
        </g>
      )}
    </g>
  );
}

export function CanvasPreview() {
  const [tool, setTool] = useState<Tool>("rectangle");
  const [shapes, setShapes] = useState<Shape[]>(example);
  const [draft, setDraft] = useState<Shape | null>(null);
  const [showExample, setShowExample] = useState(true);
  const nextId = useRef(4);
  const start = useRef<{ x: number; y: number } | null>(null);

  function addShape() {
    const offset = ((shapes.length - 3 + 12) % 5) * 22;
    setShapes((current) => [...current, {
      id: nextId.current++, tool,
      x: 340 + offset, y: 94 + offset,
      width: tool === "circle" ? 100 : 150,
      height: 100,
    }]);
  }

  function finish(event: React.PointerEvent<SVGSVGElement>) {
    if (!start.current) return;
    const shape = shapeFromDrag(tool, start.current, point(event));
    if (shape.width >= 12 && shape.height >= 12) {
      setShapes((current) => [...current, { ...shape, id: nextId.current++ }]);
    }
    start.current = null;
    setDraft(null);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  }

  return (
    <div className="board-shell">
      <div className="board-top">
        <div className="board-top-name">
          <BrandMark className="board-mini-mark" />
          <strong>Scribbly</strong>
          <span className="board-studio-label">MINI CANVAS</span>
        </div>
        <span className="board-local">Local preview</span>
      </div>
      <div className="board-body">
        <svg
          className="board-diagram board-drawing-surface"
          viewBox="0 0 850 420"
          preserveAspectRatio="xMidYMid meet"
          aria-label="Mini canvas drawing area. Choose a shape, then drag to draw."
          onPointerDown={(event) => {
            if (event.button !== 0 && event.pointerType === "mouse") return;
            start.current = point(event);
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (!start.current) return;
            setDraft(shapeFromDrag(tool, start.current, point(event)));
          }}
          onPointerUp={finish}
          onPointerCancel={() => { start.current = null; setDraft(null); }}
        >
          <defs>
            <pattern id="preview-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#d9d5d0" />
            </pattern>
          </defs>
          <rect width="850" height="420" fill="#fffdfa" />
          <rect width="850" height="420" fill="url(#preview-grid) #fffdfa" />
          {showExample && (
            <g className="preview-connectors" aria-hidden="true">
              <path d="M250 208 H310 M525 208 H595" fill="none" stroke="#b54b00" strokeWidth="3" />
              <path d="m302 201 9 7-9 7 M587 201 l9 7-9 7" fill="none" stroke="#b54b00" strokeWidth="3" />
            </g>
          )}
          {shapes.map((shape) => <DrawnShape key={shape.id} shape={shape} />)}
          {draft && <DrawnShape shape={draft} draft />}
        </svg>
      </div>
      <div className="board-actions">
        <div className="board-toolbox">
          <ToggleGroup
            aria-label="Preview drawing tools"
            value={[tool]}
            deselectable={false}
            onValueChange={(value) => { if (value[0]) setTool(value[0] as Tool); }}
          >
            <Toggle value="rectangle" aria-label="Rectangle tool"><ToggleIcon><Square size={18} /></ToggleIcon></Toggle>
            <Toggle value="circle" aria-label="Circle tool"><ToggleIcon><Circle size={18} /></ToggleIcon></Toggle>
          </ToggleGroup>
          <span className="board-tool-divider" />
          <Button variant="ghost" size="sm" onClick={addShape} aria-label="Add selected shape" title="Add selected shape"><Plus size={17} /></Button>
          <Button
            variant="ghost" size="sm"
            onClick={() => {
              if (shapes.length) { setShapes([]); setShowExample(false); }
              else { setShapes(example); setShowExample(true); }
            }}
            aria-label={shapes.length ? "Clear preview canvas" : "Restore example"}
            title={shapes.length ? "Clear canvas" : "Restore example"}
          >
            {shapes.length ? <Trash2 size={17} /> : <RotateCcw size={17} />}
          </Button>
        </div>
      </div>
      <div className="board-bottom">
        <span>DRAG TO DRAW</span>
        <span aria-live="polite">{shapes.length} {shapes.length === 1 ? "shape" : "shapes"} · Local only</span>
      </div>
    </div>
  );
}
