# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/125b2dfb-f880-4f33-9e9b-ec9822e2de6a

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/125b2dfb-f880-4f33-9e9b-ec9822e2de6a) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

# Playcast Connect

Une plateforme moderne pour connecter les joueurs et les amateurs de jeux.

## 🚀 Démarrage rapide

### Installation locale

```bash
# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Build pour production
npm run build
```

## 🌍 Déploiement sur Vercel

### Méthode 1 : GitHub + Vercel (Recommandée ⭐)

1. **Poussez votre code sur GitHub**
   ```bash
   git add .
   git commit -m "Prêt pour le déploiement Vercel"
   git push origin main
   ```

2. **Déployez sur Vercel**
   - Allez sur [vercel.com](https://vercel.com)
   - Connectez-vous avec GitHub
   - Cliquez sur "Add New" → "Project"
   - Sélectionnez le repository `playcast-connect-main`
   - Cliquez sur "Deploy"
   - Vercel détectera automatiquement Vite et configurera tout !

3. **Votre site sera en ligne** avec une URL gratuite comme :
   ```
   https://playcast-connect.vercel.app
   ```

### Méthode 2 : CLI Vercel

```bash
# Installer Vercel CLI
npm install -g vercel

# Déployer
vercel
```

## 📁 Structure du projet

```
src/
├── pages/          # Pages principales (Index, Auth, Feed, Games, Profile)
├── components/     # Composants React réutilisables
├── hooks/          # Hooks personnalisés
├── lib/            # Utilitaires (utils.ts)
└── assets/         # Images et ressources
```

## ✨ Fonctionnalités

- 🎮 Catalogue de jeux
- 👥 Profil utilisateur
- 💬 Système de chat
- 🎯 Fil d'actualité
- 🌙 Mode sombre/clair

## 🛠 Technologies

- **React 18** - UI Framework
- **TypeScript** - Type safety
- **Vite** - Build tool ultra-rapide
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **React Hook Form** - Gestion des formulaires
- **Shadcn/ui** - Composants UI de qualité
- **TanStack Query** - Gestion des données
- **Recharts** - Graphiques

## 📝 Commandes disponibles

```bash
npm run dev        # Démarrer le serveur de développement
npm run build      # Compiler pour production
npm run preview    # Prévisualiser la build
npm run lint       # Vérifier le code avec ESLint
```

## 📄 Licence

MIT

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/125b2dfb-f880-4f33-9e9b-ec9822e2de6a) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
