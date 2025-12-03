## Security Policy

### Reporting a Vulnerability

If you discover a security vulnerability in Biinge:

- **Do not** open a public GitHub issue.
- Instead, please contact the maintainer privately (for example, via the contact details in the repository description or project website).
- Include as much detail as possible:
  - A description of the issue
  - Steps to reproduce
  - Any potential impact you foresee

We will:

- Acknowledge receipt of your report.
- Investigate the issue and work on a fix.
- Coordinate a responsible disclosure timeline with you if appropriate.

### Handling Secrets

Biinge is designed to run with secrets provided via environment variables:

- Do **not** commit:
  - `.env` files
  - API keys
  - Cloud credentials
  - Service account JSON files
- Use the provided `backend.env.example`, `frontend.env.example`, and `transcript.env.example` files as templates instead.

If you accidentally commit a secret:

- Revoke/rotate the secret immediately in the corresponding provider (GCP, email provider, etc.).
- Rewrite git history to remove the secret, then force-push.


