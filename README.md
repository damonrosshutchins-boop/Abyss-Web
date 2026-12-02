<div align="center">
    <img src="https://raw.githubusercontent.com/AbyssServices/Abyss-Web/main/.github/sources/branding.png">
    <p>Abyss is an advanced proxy service that provides modern unblocking for all users who use it.</p>
</div>

![inpreview](https://cdn.paxton.rip/B0TnxDf0no00/direct.png)

> [!IMPORTANT]
> If you fork this project, consider giving it a star in the original repository!

**Join Our [Discord Community](https://discord.gg/goabyss) for support, more links, and an active community!**

## Features

- About:Blank Cloaking
- https://play.geforcenow.com
- https://pc.shadow.tech/login
- Tab Cloaking
- Wide collection of apps & games
- Clean, Easy to use UI
- Inspect Element
- Various Themes
- Built-in Tab System
- Now.gg Support
- Fast Speeds

## Deployment

### GitHub Pages

This repository includes a GitHub Actions workflow (`.github/workflows/pages.yml`) that publishes the static frontend to GitHub Pages. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The workflow publishes:

- `static/` as the site
- `services/uv/` as `/class/`
- `services/dynamic/` as `/work/`

The frontend derives its base path at runtime, so it works from a project page such as `https://damonrosshutchins-boop.github.io/Abyss-Web/` without changing asset paths.

GitHub Pages cannot run the Node server or a Bare transport. The static frontend therefore connects to the Cloudflare Worker in `bare-worker/`, which implements Bare v2 for Ultraviolet and Bare v3 for Dynamic, including HTTP and WebSocket proxying. Deploy it with:

```sh
cd bare-worker
npx wrangler deploy
```

Then set `REMOTE_BARE` in `static/config.js` to the Worker URL. This repository currently uses `https://abyss-bare.damonrosshutchins.workers.dev/`.

The Worker is a public proxy by design: anyone who knows its URL can route traffic through it. If that is not acceptable, add a Cloudflare rate limit or an origin/token check before relying on it for a high-traffic deployment.

Dynamic is experimental. It handles the tested HTML, CSS, script and Web Worker paths, but some sites create absolute third-party resources in ways that still bypass the proxy. Use Ultraviolet when compatibility matters most.

### Server Deployment

You must run these commands on your server:  
`git clone https://github.com/AbyssServices/Abyss-Web`  
`cd Abyss-Web`  
`npm install`  
`npm start`

### Updating

`cd Abyss-Web`  
`git pull --force --allow-unrelated-histories`

<a target="_blank" href="https://heroku.com/deploy/?template=https://github.com/AbyssServices/Abyss-Web"><img alt="Deploy to Heroku" src="https://binbashbanana.github.io/deploy-buttons/buttons/remade/heroku.svg"></a>
<a target="_blank" href="https://vercel.com/new/clone?repository-url=https://github.com/AbyssServices/Abyss-Web"><img alt="Deploy to Vercel" src="https://binbashbanana.github.io/deploy-buttons/buttons/remade/vercel.svg"></a>

#### What happened to Replit Deployment?

As of January 1st, 2024, Replit is [no longer free](https://blog.replit.com/hosting-changes). Try GitHub Codespaces instead.

### GitHub Codespaces

1. Create a GitHub account if you haven't already.
2. Click "Code" (green button) and then "Create Codespace on main."
3. In the terminal at the bottom, paste `pnpm i && pnpm start`.
4. Respond to the application popup by clicking "Make public."
   > [!IMPORTANT]
   > Make sure you click the "Make public." button, or the proxy won't function properly.
5. Access the deployed website from the ports tab.
6. For subsequent uses in the same codespace, just run `pnpm start`

### Solution for if there is no popup.

1. Run `pnpm i`, and before `pnpm start`, prepend `PORT=8080`, replacing 8080 with another port. For example, `PORT=6969 pnpm start`.
3. Go to the ports tab, Click Forward A Port, And type the port number.
4. Right-click Visibility and set Port Visibility to Public.

> [!NOTE]
> We are committed to making Abyss easy and personalized however, as of now we need your support in making it ad-free. Consider keeping ads so Abyss can run freely or contribute by being a supporter.

## Report Issues

If you encounter problems, open an issue on GitHub, and we'll address it promptly.

> [!TIP]
> If you're having trouble, don't hesitate to reach out to us on [Discord](https://discord.gg/goabyss) for personalized support.
