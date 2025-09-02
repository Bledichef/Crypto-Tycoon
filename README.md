# 🚀 Crypto Tycoon

Un jeu de simulation crypto incrémental où tu construis ton empire minier depuis ton garage !

## 🎮 Concept

**Crypto Tycoon** est un jeu de simulation qui te permet de :

- **Commencer** dans ton garage avec un vieux PC
- **Miner** tes premiers coins crypto
- **Construire** une ferme de mining
- **Investir** dans de nouvelles cryptos
- **Lancer** ton propre exchange
- **Devenir** le plus gros magnat crypto du monde 🌍

## 🛠️ Technologies Utilisées

- **Frontend** : React 18 + Vite
- **Styling** : Tailwind CSS + Framer Motion
- **State Management** : Zustand
- **Animations** : Framer Motion
- **Icônes** : Lucide React

## 🚀 Installation et Démarrage

### Prérequis
- Node.js 16+ 
- npm ou yarn

### Installation
```bash
# Cloner le projet
git clone <repository-url>
cd crypto-tycoon

# Installer les dépendances
npm install

# Lancer en mode développement
npm run dev
```

Le jeu sera accessible sur `http://localhost:3000`

### Build de production
```bash
npm run build
npm run preview
```

## 🎯 Gameplay

### Phase 1 : Garage 🏠
- Commence avec un vieux PC qui mine 0.01 coin/minute
- Achète des upgrades (GPU, RAM, SSD, refroidissement)
- Débloque la ferme de mining à 0.1 coin/minute

### Phase 2 : Ferme de Mining 🏭
- Construis des racks de serveurs
- Gère la consommation électrique
- Débloque l'exchange à 5.0 coins/minute

### Phase 3 : Exchange 💱
- Trade tes cryptos (Bitcoin, Ethereum)
- Gère ton portefeuille
- Débloque l'empire à 100,000€

### Phase 4 : Empire 👑
- Construis des centrales électriques
- Embauche des employés spécialisés
- Système de prestige avec bonus permanents

## 💰 Système de Ressources

- **Coins** : Générés par tes rigs de mining
- **Énergie** : Nécessaire pour miner (centrales, solaire, nucléaire)
- **Influence** : Gagnée via publicité et événements
- **Argent FIAT** : Pour payer électricité, locaux, employés

## ⚡ Fonctionnalités Clés

### Mining Automatique
- Les rigs minent automatiquement en continu
- Hash rate calculé en temps réel
- Sauvegarde automatique toutes les 30 secondes

### Événements Aléatoires
- **Crash du marché** : Prix -20%
- **Bull Run** : Prix +30%
- **Hack** : Hash rate temporairement réduit
- **Halving** : Récompense de mining réduite

### Système de Prestige
- Reset ton empire pour gagner des bonus permanents
- Chaque cycle devient plus rapide et rentable
- Bonus de hash rate cumulatif

## 🎨 Interface Utilisateur

- **Design moderne** avec thème crypto
- **Animations fluides** avec Framer Motion
- **Responsive** pour tous les appareils
- **Thème sombre** optimisé pour les yeux
- **Polices** : Orbitron (crypto) + Inter (interface)

## 📱 Responsive Design

Le jeu s'adapte parfaitement à :
- 🖥️ Desktop (1920x1080+)
- 💻 Laptop (1366x768+)
- 📱 Tablette (768x1024+)
- 📱 Mobile (375x667+)

## 🔧 Configuration

### Variables d'environnement
```bash
# .env.local
VITE_APP_TITLE=Crypto Tycoon
VITE_APP_VERSION=1.0.0
```

### Personnalisation des couleurs
Modifie `tailwind.config.js` pour changer le thème :
```javascript
colors: {
  crypto: {
    primary: '#00D4AA',    // Vert crypto
    secondary: '#FF6B35',  // Orange
    accent: '#FFD700',     // Or
    // ... autres couleurs
  }
}
```

## 🚀 Déploiement

### Vercel
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Uploader le dossier dist/
```

### GitHub Pages
```bash
npm run build
# Configurer GitHub Actions pour le déploiement
```

## 🧪 Tests

```bash
# Lancer les tests
npm test

# Tests en mode watch
npm run test:watch

# Couverture de code
npm run test:coverage
```

## 📊 Performance

- **Bundle size** : < 500KB gzippé
- **First Contentful Paint** : < 1.5s
- **Largest Contentful Paint** : < 2.5s
- **Cumulative Layout Shift** : < 0.1

## 🔮 Roadmap

### Version 1.1
- [ ] Mode multijoueur
- [ ] Classements mondiaux
- [ ] Tournois hebdomadaires
- [ ] Système d'achievements

### Version 1.2
- [ ] Nouvelles cryptos
- [ ] DeFi et staking
- [ ] NFT et métavers
- [ ] API externe pour prix réels

### Version 1.3
- [ ] Mode mobile natif
- [ ] Push notifications
- [ ] Sauvegarde cloud
- [ ] Synchronisation multi-appareils

## 🤝 Contribution

Les contributions sont les bienvenues ! 

1. Fork le projet
2. Crée une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit tes changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvre une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🙏 Remerciements

- **React Team** pour l'excellent framework
- **Tailwind CSS** pour le système de design
- **Framer Motion** pour les animations
- **Lucide** pour les icônes
- **Zustand** pour la gestion d'état

## 📞 Support

- **Issues** : [GitHub Issues](https://github.com/username/crypto-tycoon/issues)
- **Discussions** : [GitHub Discussions](https://github.com/username/crypto-tycoon/discussions)
- **Email** : support@cryptotycoon.com

---

**🚀 Prêt à devenir le prochain magnat crypto ? Lance le jeu et commence ton aventure !**

*Made with ❤️ by l'équipe Crypto Tycoon*
