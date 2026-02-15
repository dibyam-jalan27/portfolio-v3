# Dibyam Jalan - Portfolio v3

This is the source code for my personal portfolio website, built with React, Vite, TailwindCSS, and Framer Motion.

## 🚀 Quick Start

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run Development Server**
    ```bash
    npm run dev
    ```

## 📦 Deployment (Vercel)

Since the repository is already initialized locally, follow these steps to deploy:

1.  **Create a New Repository on GitHub**
    - Go to [GitHub.new](https://github.new)
    - Name it `portfolio-v3` (or similar)
    - Do **not** initialize with README/gitignore (keep it empty)

2.  **Push Code**
    Run these commands in your terminal:
    ```bash
    git remote add origin https://github.com/dibyam-jalan27/portfolio-v3.git
    git push -u origin main
    ```
    *(Replace the URL if you named it differently)*

3.  **Deploy to Vercel**
    - Go to [Vercel Dashboard](https://vercel.com/dashboard)
    - Click **"Add New Project"**
    - Import from **GitHub**
    - Select your `portfolio-v3` repo
    - Click **"Deploy"**

Everything is configured to work out of the box!
    tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
