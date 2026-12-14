import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createAgent } from "@ui-sdk/react/agent";
import { afterEach, expect, test, vi } from "vitest";
import LoginPage from "../app/(auth)/login/page";
import SignupPage from "../app/(auth)/signup/page";
import CanvasLobbyPage from "../app/canvas/page";
import Home from "../app/page";
import { RoomCanvas } from "../components/RoomCanvas";
import { TOKEN_KEY } from "../config";

const push = vi.fn();
const replace = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push, replace }) }));
const agent = createAgent();

afterEach(() => {
  push.mockClear();
  replace.mockClear();
  localStorage.clear();
});

function expectNamedControls(labels: string[]) {
  const components = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== "more");
  for (const entry of components)
    expect(
      entry.label,
      `${entry.component} ${entry.ref} has no name`,
    ).toBeTruthy();
  const names = components.map((entry) => entry.label);
  for (const label of labels)
    expect(names, `${label} is missing`).toContain(label);
}

test("sign in controls are named and agent can fill them", async () => {
  render(<LoginPage />);
  expectNamedControls(["Email address", "Password", "Sign in"]);
  const result = await agent.act({
    steps: [
      {
        ref: "Email address",
        action: "setValue",
        args: ["person@example.com"],
      },
      { ref: "Password", action: "setValue", args: ["examplepass"] },
    ],
  });
  expect(result.ok, result.error?.message).toBe(true);
  expect(screen.getByLabelText("Email address")).toHaveProperty(
    "value",
    "person@example.com",
  );
  expect(screen.getByLabelText("Password")).toHaveProperty(
    "value",
    "examplepass",
  );
  const toggle = screen.getByRole("button", { name: "Show password" });
  await userEvent.click(toggle);
  expect(screen.getByLabelText("Password")).toHaveProperty("type", "text");
});

test("sign up controls are named", () => {
  render(<SignupPage />);
  expectNamedControls([
    "Full name",
    "Username",
    "Email address",
    "Password",
    "Create account",
  ]);
});

test("room controls are named and agent can fill them", async () => {
  localStorage.setItem(TOKEN_KEY, "test");
  render(<CanvasLobbyPage />);
  expectNamedControls([
    "Room name",
    "Room ID",
    "Create room",
    "Open room",
    "Log out",
  ]);
  const result = await agent.act({
    steps: [
      { ref: "Room name", action: "setValue", args: ["Planning"] },
      { ref: "Room ID", action: "setValue", args: ["2048"] },
    ],
  });
  expect(result.ok, result.error?.message).toBe(true);
  expect(screen.getByLabelText("Room name")).toHaveProperty(
    "value",
    "Planning",
  );
  expect(screen.getByLabelText("Room ID")).toHaveProperty("value", "2048");
});

test("landing page gives a direct path to a canvas and a working mini canvas", async () => {
  render(<Home />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
    "Sketch the system",
  );
  expect(screen.getByRole("link", { name: /Open your canvas/ })).toHaveProperty(
    "pathname",
    "/canvas",
  );
  expect(screen.getByText("MINI CANVAS")).toBeTruthy();
  expect(screen.getByText("3 shapes · Local only")).toBeTruthy();
  expectNamedControls(["Rectangle tool", "Circle tool", "Add selected shape", "Clear preview canvas"]);
  await userEvent.click(screen.getByRole("button", { name: "Circle tool" }));
  expect(screen.getByRole("button", { name: "Circle tool" }).getAttribute("aria-pressed")).toBe("true");
  const addResult = await agent.act({ steps: [{ ref: "Add selected shape", action: "press" }] });
  expect(addResult.ok, addResult.error?.message).toBe(true);
  expect(screen.getByText("4 shapes · Local only")).toBeTruthy();
  const surface = screen.getByLabelText("Mini canvas drawing area. Choose a shape, then drag to draw.");
  expect(surface.querySelector('rect[width="850"][fill="#fffdfa"]')).toBeTruthy();
  expect(surface.querySelector('rect.preview-shape[fill="#fff5ec"]')).toBeTruthy();
  vi.spyOn(surface, "getBoundingClientRect").mockReturnValue({ left: 0, top: 0, width: 850, height: 420 } as DOMRect);
  Object.defineProperty(surface, "setPointerCapture", { value: vi.fn() });
  Object.defineProperty(surface, "hasPointerCapture", { value: () => false });
  fireEvent.pointerDown(surface, { pointerId: 1, pointerType: "mouse", button: 0, clientX: 100, clientY: 90 });
  fireEvent.pointerMove(surface, { pointerId: 1, pointerType: "mouse", clientX: 180, clientY: 170 });
  fireEvent.pointerUp(surface, { pointerId: 1, pointerType: "mouse", clientX: 180, clientY: 170 });
  expect(screen.getByText("5 shapes · Local only")).toBeTruthy();
  await userEvent.click(screen.getByRole("button", { name: "Clear preview canvas" }));
  expect(screen.getByText("0 shapes · Local only")).toBeTruthy();
  await userEvent.click(screen.getByRole("button", { name: "Restore example" }));
  expect(screen.getByText("3 shapes · Local only")).toBeTruthy();
  expect(screen.getAllByRole("link", { name: "Scribbly home" })).toHaveLength(2);
  expect(
    screen.getByRole("navigation", { name: "Footer navigation" }),
  ).toBeTruthy();
  expect(screen.getByRole("link", { name: "Back to top" })).toHaveProperty(
    "hash",
    "#top",
  );
});

test("drawing tools are named and selection updates", async () => {
  class MockSocket {
    static OPEN = 1;
    readyState = 0;
    addEventListener() {}
    send() {}
    close() {}
  }
  vi.stubGlobal("WebSocket", MockSocket);
  localStorage.setItem(TOKEN_KEY, "test");
  render(<RoomCanvas roomId="2048" />);
  expectNamedControls([
    "Drawing tools",
    "Rectangle tool",
    "Circle tool",
    "Log out",
  ]);
  const circle = screen.getByRole("button", { name: "Circle tool" });
  await userEvent.click(circle);
  expect(circle.getAttribute("aria-pressed")).toBe("true");
  expect(
    screen
      .getByRole("button", { name: "Rectangle tool" })
      .getAttribute("aria-pressed"),
  ).toBe("false");
  vi.unstubAllGlobals();
});
