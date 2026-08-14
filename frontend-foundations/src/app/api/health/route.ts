export async function GET() {
  return Response.json({
    status: "ok",
    service: "student-planner",
    timestamp: new Date().toISOString(),
  });
}