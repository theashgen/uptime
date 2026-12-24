export interface HealthResponse {
  status: "ok";
}

export interface CheckJob {
  monitorId: string;
  /** ISO 8601 timestamp in UTC. Retries keep the original scheduled time. */
  scheduledAt: string;
}
