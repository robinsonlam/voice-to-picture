# 🎨 Voice to Picture

A Vue3 Nuxt app that lets you search for child-friendly images using your voice!

## Features

- 🎤 Voice recognition for hands-free searching
- 🖼️ Beautiful image gallery powered by Unsplash
- 🛡️ Child-friendly content filtering
- 🎨 Modern, colorful UI with Tailwind CSS
- 📱 Responsive design for all devices
- 🚀 Deployed on GitHub Pages

## Usage

1. Click the microphone button
2. Speak your search query (e.g., "cute puppies", "colorful flowers", "space")
3. View the beautiful images that match your search!

## Development

```bash
# Install dependencies
npm install

# Create .env file with your Unsplash API key
cp .env.example .env
# Edit .env and add your Unsplash API key from https://unsplash.com/developers

# Start dev server
npm run dev

# Build for production
npm run build

# Generate static site for GitHub Pages
npm run generate
```

## Configuration

To use this app, you need an Unsplash API access key:

1. Sign up at [Unsplash Developers](https://unsplash.com/developers)
2. Create a new application
3. Copy your Access Key
4. Add it to your `.env` file or GitHub repository secrets (for deployment)

For GitHub Pages deployment, add your Unsplash API key as a repository secret named `UNSPLASH_ACCESS_KEY`.

## Tech Stack

- Vue 3
- Nuxt 4
- Tailwind CSS
- Unsplash API
- Web Speech API

## Deployment

The app automatically deploys to GitHub Pages when pushing to the main branch.

