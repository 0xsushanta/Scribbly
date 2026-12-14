import Link from "next/link";
import { Brand, BrandMark } from "@/components/Brand";
import { CanvasPreview } from "@/components/CanvasPreview";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Github,
  History,
  Square,
  UsersRound,
} from "lucide-react";

const capabilities = [
  {
    number: "01",
    icon: Square,
    title: "Draw a diagram",
    description:
      "Use rectangles and circles to turn a loose thought into a diagram people can follow.",
  },
  {
    number: "02",
    icon: UsersRound,
    title: "Work in one room",
    description:
      "Share a room ID and sketch on the same canvas with your team in real time.",
  },
  {
    number: "03",
    icon: History,
    title: "Return to the room",
    description:
      "Return to a room to see the shapes already there and continue the conversation.",
  },
];

export default function Home() {
  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <div className="site-container header-inner">
          <Link href="/" className="brand header-brand" aria-label="Scribbly home">
            <BrandMark />
            Scribbly
          </Link>
          <nav className="header-nav" aria-label="Main navigation">
            <div className="site-nav">
              <a href="#product">Product</a>
              <a href="#how-it-works">How it works</a>
            </div>
            <div className="header-actions">
              <Link className="text-link" href="/login">
                Log in
              </Link>
              <Link className="pill-link pill-link--accent" href="/signup">
                Get started <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      </header>
      <main>
        <section className="hero-section">
          <div className="site-container hero-inner">
            <p className="hero-badge">
              <span /> THE SHARED CANVAS
            </p>
            <h1>
              Sketch the system.
              <br />
              <span>Share the thinking.</span>
            </h1>
            <p className="hero-description">
              Draw a diagram with your team in one shared room. Start with a few
              shapes, share the room ID, and keep the conversation beside the
              work.
            </p>
            <div className="hero-actions">
              <Link
                className="pill-link pill-link--accent pill-link--large"
                href="/canvas"
              >
                Open your canvas <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                className="pill-link pill-link--light pill-link--large"
                href="https://github.com/0xsushanta/Scribbly"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} aria-hidden="true" /> View on GitHub
              </a>
            </div>
            <p className="hero-note">Create a room or join one with an ID.</p>
            <div className="hero-visual">
              <CanvasPreview />
            </div>
          </div>
        </section>
        <section className="capabilities-section" id="product">
          <div className="site-container">
            <div className="section-heading">
              <p className="eyebrow">BUILT FOR THE FIRST DRAFT</p>
              <h2>
                Get the idea out.
                <br />
                Keep everyone with you.
              </h2>
              <p>
                Use shape tools, share a room ID, and come back to the same
                canvas.
              </p>
            </div>
            <div className="capabilities-grid">
              {capabilities.map((item) => (
                <article className="capability-card" key={item.number}>
                  <div className="capability-top">
                    <span>{item.number}</span>
                    <item.icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="how-section" id="how-it-works">
          <div className="site-container how-inner">
            <div>
              <p className="eyebrow">THREE STEPS</p>
              <h2>
                From room to
                <br />
                rough sketch.
              </h2>
            </div>
            <ol>
              <li>
                <strong>01 / Create</strong>
                <span>Start a room and give it a name.</span>
              </li>
              <li>
                <strong>02 / Draw</strong>
                <span>Choose a shape and drag on the canvas.</span>
              </li>
              <li>
                <strong>03 / Share</strong>
                <span>Send the room ID to the people building with you.</span>
              </li>
            </ol>
          </div>
        </section>
        <section className="cta-section">
          <div className="site-container cta-inner">
            <p className="eyebrow">OPEN A ROOM</p>
            <h2>Make the idea visible.</h2>
            <p>One canvas is all it takes to get started.</p>
            <Link
              className="pill-link pill-link--accent pill-link--large"
              href="/canvas"
            >
              Go to workspace <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="site-container footer-main">
          <div className="footer-brand">
            <Brand />
            <p>Sketch ideas together in a shared room.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <div>
              <h2>Explore</h2>
              <a href="#product">Product</a>
              <a href="#how-it-works">How it works</a>
              <Link href="/canvas">Open canvas</Link>
            </div>
            <div>
              <h2>Connect</h2>
              <Link href="/login">Log in</Link>
              <Link href="/signup">Create account</Link>
              <a
                href="https://github.com/0xsushanta/Scribbly"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
        <div className="site-container footer-bottom">
          <span>© Scribbly</span>
          <a href="#top">
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
