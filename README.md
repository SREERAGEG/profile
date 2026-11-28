# Sreerag EG — Personal Engineering Portfolio

Static, zero-dependency portfolio website for **Sreerag EG** (Python Backend, Distributed Automation & Platform Engineer), designed for direct hosting on GitHub Pages.

## Live Sections
- **Hero & Impact Telemetry:** Core positioning, live availability status, and verified production metrics (`40%` throughput improvement, `4-Node` AWS ECS/SQS fleet, `233` automation modules).
- **Interactive System Architecture:** Click/hover node explorer for the **Distributed Healthcare Claim Automation Gateway** (`FastAPI -> AWS SQS -> AWS ECS Fleet -> Playwright + Pandas -> US Healthcare Portals`).
- **Engineering Experience Timeline:** Production roles across **GetCopayHelp (Kalki Safalya Pvt. Ltd.)**, **Aspire Systems**, and freelance automation modernization.
- **Featured Engineering Projects:** Bento grid highlighting distributed gateways, autonomous LLM AST code generation, Selenium-to-Playwright migration, schema-driven data extraction, and Gemini API systems.
- **Technical Arsenal & Credentials:** Categorized engineering domains, B.Tech CSE degree, and verified certifications.
- **Contact & Direct Resume Download:** One-click email copy (`sreerageg@gmail.com`), LinkedIn, GitHub, and downloadable PDF resume (`./assets/Sreerag_EG_Resume.pdf`).

## Deploying to GitHub Pages (3 Steps)
1. Push this repository (`index.html`, `styles.css`, `app.js`, `.nojekyll`, and `assets/`) to your `main` branch on GitHub.
2. Open your GitHub repository and navigate to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.

GitHub Pages will publish the site at `https://<username>.github.io/<repo-name>/` with all relative asset paths (`./styles.css`, `./app.js`, `./assets/Sreerag_EG_Resume.pdf`) working out of the box.

## Local Preview
Serve the repository root with any static file server:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.
