# Nilay Srivastava — Portfolio

[View the portfolio](https://nilay-srivastava.vercel.app)

The previous `new-p-jade.vercel.app` address redirects to this URL.

A React and Vite portfolio featuring work in machine learning, computer vision and full-stack development.

## Featured live projects

| Project | Live app | Highlights |
| --- | --- | --- |
| OpsPilot | https://opspilot-jade.vercel.app | Support-ops agent over MCP, approval-gated tools, LoRA intent router and held-out evaluation |
| TrustGraph Review | https://main.ddjyqasxhf3qa.amplifyapp.com | Fraud-ring detection with a graph neural network, human decisions and a serverless AWS backend |
| InstaKart | https://instakart-nilay.onrender.com | Situation-aware carts, Groq with a built-in fallback, Supabase accounts and inventory administration |
| Expression Atlas | https://expression-atlas-nilay.onrender.com | Own scratch-trained residual CNN, FERPlus evaluation, portrait and webcam analysis |
| Voib | https://voib-nilay.onrender.com | Original instrumentals, persistent player, official YouTube collection and Stripe test subscriptions |

Thumbnails are actual screenshots of the deployed applications. Project entries and live links are maintained in `src/components/sections/Projects.jsx`. Research projects without hosted apps link to project details rather than being presented as live demos.

## Development

Use Node 22.13 or newer in the 22.x line, or Node 24.

```sh
npm ci
npm run dev
npm run build
```

The Vercel project is connected to this repository's `main` branch. The three Render-hosted demos and OpsPilot's Render-hosted API may take about a minute to wake after inactivity.
