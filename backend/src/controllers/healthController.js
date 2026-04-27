export function getHealth(_request, response) {
  response.json({
    status: "ok",
    service: "lead-api",
    timestamp: new Date().toISOString(),
  });
}
