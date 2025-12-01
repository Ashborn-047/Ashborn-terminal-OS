# Deployment Guide

This project supports dual deployment to both **GitHub Pages** (static mirror) and **Vercel** (primary live environment).

## Quick Start

### Deploy to Vercel (Primary)
1. Connect your GitHub repository to Vercel
2. Vercel will auto-detect the Vite framework
3. The build will use `npm run build:vercel`
4. Live URL: `https://your-project.vercel.app`

### Deploy to GitHub Pages (Mirror)
1. Push to the `main` branch
2. GitHub Actions will automatically build and deploy
3. Live URL: `https://ashborn-047.github.io/drifter-terminal-v1/`

## Build Commands

```bash
# Local development
npm run dev

# Build for Vercel (no base path)
npm run build:vercel

# Build for GitHub Pages (with /drifter-terminal-v1/ base path)
npm run build:gh

# Standard build (same as Vercel)
npm run build
```

## How It Works

### GitHub Pages Deployment
- **Trigger**: Automatic on push to `main` branch
- **Workflow**: `.github/workflows/deploy.yml`
- **Base Path**: `/drifter-terminal-v1/` (configured via `VITE_DEPLOY_TARGET` env var)
- **Output**: `dist/` folder deployed to `gh-pages` branch
- **URL**: `https://ashborn-047.github.io/drifter-terminal-v1/`

### Vercel Deployment
- **Trigger**: Automatic on push to any branch
- **Config**: `vercel.json`
- **Base Path**: `/` (root)
- **Build Command**: `npm run build:vercel`
- **URL**: Custom Vercel domain

## Configuration Files

### `.github/workflows/deploy.yml`
GitHub Actions workflow for automated GitHub Pages deployment.

### `vercel.json`
Vercel configuration with SPA routing support.

### `vite.config.ts`
Conditional base path configuration:
- GitHub Pages: `/drifter-terminal-v1/`
- Vercel/Local: `/`

### `public/.nojekyll`
Disables Jekyll processing on GitHub Pages.

## Environment Variables

### `VITE_DEPLOY_TARGET`
- `github-pages`: Builds with `/drifter-terminal-v1/` base path
- Not set or any other value: Builds with `/` base path

## Troubleshooting

### Assets not loading on GitHub Pages
- Ensure `.nojekyll` file exists in `public/` folder
- Verify base path is set correctly in `vite.config.ts`
- Check that `VITE_DEPLOY_TARGET=github-pages` is set during build

### 404 errors on page refresh
- For Vercel: Check `vercel.json` has SPA rewrites configured
- For GitHub Pages: This is expected behavior for SPAs on GitHub Pages

### Build fails in GitHub Actions
- Check Node version matches (should be 20)
- Verify `npm ci` completes successfully
- Review build logs in Actions tab

## Repository Settings

### GitHub Pages
1. Go to repository Settings → Pages
2. Source: Deploy from a branch
3. Branch: `gh-pages` / `root`
4. Save

### Vercel
1. Import project from GitHub
2. Framework Preset: Vite
3. Build Command: `npm run build:vercel`
4. Output Directory: `dist`
5. Deploy
