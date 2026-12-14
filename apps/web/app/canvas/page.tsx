"use client";

import { Button } from "@/components/Button";
import { Brand } from "@/components/Brand";
import { TOKEN_KEY, getApiBackend } from "@/config";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import axios from "axios";
import { ArrowLeft, ArrowRight, LogIn, LogOut, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

export default function CanvasLobbyPage() {
  const router = useRouter();
  const [roomName, setRoomName] = useState("");
  const [joinRoomId, setJoinRoomId] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!window.localStorage.getItem(TOKEN_KEY)) router.replace("/login");
  }, [router]);

  const createRoom = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsCreating(true);
    try {
      const token = window.localStorage.getItem(TOKEN_KEY);
      if (!token) {
        router.replace("/login");
        return;
      }
      const response = await axios.post(
        `${getApiBackend()}/room`,
        { name: roomName.trim() || `room-${Date.now()}` },
        { headers: { Authorization: token } },
      );
      router.push(`/canvas/${response.data.id}`);
    } catch (err) {
      setError(readErrorMessage(err));
    } finally {
      setIsCreating(false);
    }
  };

  const joinRoom = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const normalizedRoomId = joinRoomId.trim();
    if (!/^\d+$/.test(normalizedRoomId)) {
      setError("Enter a numeric room ID.");
      return;
    }
    router.push(`/canvas/${normalizedRoomId}`);
  };

  const logout = () => {
    window.localStorage.removeItem(TOKEN_KEY);
    router.replace("/login");
  };

  return (
    <main className="workspace-page">
      <header className="workspace-header">
        <div className="workspace-wrap workspace-header-inner">
          <Brand />
          <div className="workspace-header-actions">
            <Link href="/" className="workspace-back">
              <ArrowLeft size={17} aria-hidden="true" /> Home
            </Link>
            <Button variant="ghost" size="sm" onClick={logout}>
              <LogOut size={16} aria-hidden="true" /> Log out
            </Button>
          </div>
        </div>
      </header>
      <div className="workspace-wrap workspace-main">
        <div className="workspace-intro">
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h1>
            What will you <em>sketch today?</em>
          </h1>
          <p>Create a room or open one with its ID.</p>
        </div>
        <div className="workspace-cards">
          <form
            onSubmit={createRoom}
            className="workspace-card workspace-card--primary"
          >
            <div className="workspace-card-icon">
              <Plus size={23} aria-hidden="true" />
            </div>
            <div>
              <p className="workspace-card-kicker">START FRESH</p>
              <h2>Create a room</h2>
              <p>Name the room, then share its ID with your team.</p>
            </div>
            <Field name="roomName">
              <FieldLabel>Room name</FieldLabel>
              <Input
                value={roomName}
                onValueChange={setRoomName}
                placeholder="e.g. Product brainstorm"
                autoComplete="off"
              />
            </Field>
            <Button type="submit" disabled={isCreating}>
              {isCreating ? "Creating room…" : "Create room"}
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
          </form>
          <form onSubmit={joinRoom} className="workspace-card">
            <div className="workspace-card-icon">
              <LogIn size={23} aria-hidden="true" />
            </div>
            <div>
              <p className="workspace-card-kicker">JUMP BACK IN</p>
              <h2>Join a room</h2>
              <p>Enter a room ID to open its shared canvas.</p>
            </div>
            <Field name="roomId">
              <FieldLabel>Room ID</FieldLabel>
              <Input
                value={joinRoomId}
                onValueChange={setJoinRoomId}
                inputMode="numeric"
                pattern="[0-9]+"
                placeholder="e.g. 2048"
                required
              />
            </Field>
            <Button type="submit" variant="outline">
              Open room
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
          </form>
        </div>
        {error && (
          <p className="workspace-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </main>
  );
}

function readErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error))
    return (
      (error.response?.data as { msg?: string; message?: string } | undefined)
        ?.msg ??
      (error.response?.data as { msg?: string; message?: string } | undefined)
        ?.message ??
      error.message
    );
  return error instanceof Error
    ? error.message
    : "Unable to create the room. Check your connection and try again.";
}
