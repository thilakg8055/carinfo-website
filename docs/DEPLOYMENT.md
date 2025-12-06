# Deployment Guide

## Prerequisites
- Node.js >= 16
- npm or yarn
- Git (for version control)

## Local Build

\`\`\`bash
npm run build
npm run preview
\`\`\`

## Vercel Deployment

### Option 1: CLI
\`\`\`bash
npm install -g vercel
vercel
\`\`\`

### Option 2: GitHub Integration
1. Push to GitHub
2. Go to vercel.com/dashboard
3. Import project
4. Set environment variables
5. Deploy

**Environment Variables (if needed):**
\`\`\`
VITE_API_BASE_URL=https://api.example.com
VITE_PRICING_API_KEY=your_key
\`\`\`

## Netlify Deployment

### Option 1: CLI
\`\`\`bash
npm install -g netlify-cli
netlify deploy
\`\`\`

### Option 2: Drag & Drop
1. Run `npm run build`
2. Go to netlify.com/drop
3. Drag the `dist` folder

### Option 3: Git Integration
1. Push to GitHub
2. Connect on netlify.com
3. Set build command: `npm run build`
4. Set publish directory: `dist`

## Docker Deployment

\`\`\`bash
docker build -t car-portal .
docker run -p 3000:3000 car-portal
\`\`\`

## AWS Amplify

\`\`\`bash
npm install -g @aws-amplify/cli
amplify init
amplify publish
\`\`\`

## Performance Optimization

1. **Code Splitting**: Already handled by Vite
2. **Image Optimization**: Use optimized car images
3. **Caching**: Set proper cache headers
4. **Minification**: Automatic with build

## Monitoring

Track:
- Build time
- Page load metrics
- Error rates
- User interactions

## Rollback

Keep previous builds accessible:
- Vercel: Automatic rollback from dashboard
- Netlify: Deploy previous build
- Docker: Tag images with version numbers
