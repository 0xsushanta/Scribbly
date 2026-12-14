"use client";

import { TOKEN_KEY, getWsBackend } from "@/config";
import { DrawTool, initDraw } from "@/draw";
import { ArrowLeft, Circle, LogOut, Shapes, Square } from "lucide-react";
import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "./Button";

type ConnectionState = "connecting" | "connected" | "error";

export function RoomCanvas({ roomId }: { roomId: string }) {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const selectedToolRef = useRef<DrawTool>("rect");

  const [selectedTool, setSelectedTool] = useState<DrawTool>("rect");
  const [connectionState, setConnectionState] =
    useState<ConnectionState>("connecting");
  const [error, setError] = useState("");

  useEffect(() => {
    selectedToolRef.current = selectedTool;
  }, [selectedTool]);

  useEffect(() => {
    const token = window.localStorage.getItem(TOKEN_KEY);
    if (!token) {
      router.replace("/login");
      return;
    }

    const wsBackend = getWsBackend();
    const wsUrl = (() => {
      try {
        const url = new URL(wsBackend);
        url.searchParams.set("token", token);
        return url.toString();
      } catch {
        const separator = wsBackend.includes("?") ? "&" : "?";
        return `${wsBackend}${separator}token=${encodeURIComponent(token)}`;
      }
    })();

    const socket = new WebSocket(wsUrl);
    let drawCleanup: (() => void) | null = null;
    let unmounted = false;
    let hasConnected = false;

    socket.addEventListener("open", async () => {
      hasConnected = true;
      setConnectionState("connected");
      setError("");
      socket.send(JSON.stringify({ type: "join_room", roomId }));

      if (!canvasRef.current) {
        return;
      }

      drawCleanup = await initDraw(
        canvasRef.current,
        roomId,
        socket,
        () => selectedToolRef.current,
      );
    });

    socket.addEventListener("error", () => {
      setConnectionState("error");
      setError("Unable to connect to realtime server.");
    });

    socket.addEventListener("close", () => {
      if (unmounted) {
        return;
      }
      setConnectionState("error");
      setError(
        hasConnected
          ? "Realtime connection closed."
          : "Unable to connect to realtime server.",
      );
    });

    return () => {
      unmounted = true;
      drawCleanup?.();

      if (socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({ type: "leave_room", roomId }));
      }
      socket.close();
    };
  }, [roomId, router]);

  const handleLogout = () => {
    window.localStorage.removeItem(TOKEN_KEY);
    router.replace("/login");
  };

  return (
    <main className="canvas-page">
      <header className="canvas-header">
        <div className="canvas-header-left">
          <Link href="/canvas" className="canvas-back">
            <ArrowLeft size={17} aria-hidden="true" />
            <span>Rooms</span>
          </Link>
          <span className="canvas-divider" />
          <span className="canvas-room-icon">
            <Shapes size={18} aria-hidden="true" />
          </span>
          <div className="canvas-heading">
            <strong>Room {roomId}</strong>
            <span>Shared canvas</span>
          </div>
        </div>
        <div className="canvas-header-right">
          <span
            className={`connection-pill connection-pill--${connectionState}`}
            role="status"
          >
            <span className="connection-dot" />
            {connectionState === "connected"
              ? "Live"
              : connectionState === "connecting"
                ? "Connecting"
                : "Offline"}
          </span>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut size={16} aria-hidden="true" />
            <span>Log out</span>
          </Button>
        </div>
      </header>
      {error && (
        <div className="canvas-error" role="alert">
          {error}
        </div>
      )}
      <div className="canvas-stage">
        <div className="canvas-board">
          <canvas
            ref={canvasRef}
            className="canvas-surface"
            aria-label={`Drawing area for room ${roomId}`}
          />
        </div>
        <div className="canvas-toolbar-wrap">
          <span className="canvas-toolbar-label">TOOLS</span>
          <ToggleGroup
            value={[selectedTool]}
            onValueChange={(value) => {
              if (value[0] === "rect" || value[0] === "circle")
                setSelectedTool(value[0]);
            }}
            deselectable={false}
            aria-label="Drawing tools"
            className="canvas-toolbar"
          >
            <Toggle value="rect" aria-label="Rectangle tool">
              <Square size={18} aria-hidden="true" />
              <span>Rectangle</span>
            </Toggle>
            <Toggle value="circle" aria-label="Circle tool">
              <Circle size={18} aria-hidden="true" />
              <span>Circle</span>
            </Toggle>
          </ToggleGroup>
          <span className="canvas-toolbar-hint">Drag to draw</span>
        </div>
      </div>
    </main>
  );
}
