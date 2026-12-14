import Link from "next/link";
import { Brand, BrandMark } from "@/components/Brand";
import { ArrowLeft, Shapes, UsersRound } from "lucide-react";
import type { ReactNode } from "react";

export function AuthShell({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <main className="auth-page">
      <div className="auth-side">
        <Brand />
        <div className="auth-side-message">
          <p className="eyebrow">SHARED WHITEBOARD</p>
          <h2>
            Sketch it.
            <br />
            <em>Share it.</em>
          </h2>
          <p>
            Create a room, draw a diagram, and share the same canvas with your
            team.
          </p>
          <div className="auth-side-points">
            <span>
              <Shapes size={18} aria-hidden="true" /> Draw shapes
            </span>
            <span>
              <UsersRound size={18} aria-hidden="true" /> Share a room
            </span>
          </div>
        </div>
        <p className="auth-side-foot">One room. One shared canvas.</p>
      </div>
      <div className="auth-main">
        <Link className="auth-back" href="/">
          <ArrowLeft size={17} aria-hidden="true" /> Back to home
        </Link>
        <div className="auth-card">
          <BrandMark className="auth-card-mark" />
          <h1>{title}</h1>
          <p className="auth-description">{description}</p>
          {children}
          <p className="auth-footer">{footer}</p>
        </div>
      </div>
    </main>
  );
}
