// Deep health check used by Helm. Reports only whether config is present, never values.
export default function handler(req, res) {
  const checks = {
    groqKey: !!process.env.GROQ_API_KEY,
  };
  const ok = Object.values(checks).every(Boolean);
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ ok, checks });
}
