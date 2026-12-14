"use client";

import { createAgent, registerTools } from "@ui-sdk/react/agent";
import { useEffect } from "react";

const agent = createAgent();

export function AgentBridge() {
  useEffect(() => registerTools(agent, { allow: (step) => !step.confirm }), []);
  return null;
}
