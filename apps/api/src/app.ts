import express from "express";
import type { HealthResponse } from "@uptime/contracts";

export const app = express();
app.disable("x-powered-by");
app.get("/health", (_request, response) => {
  response.json({ status: "ok" } satisfies HealthResponse);
});
