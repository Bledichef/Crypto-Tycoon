# 🚀 Achat en Lot des Serveurs - Mining Farm

## ✨ **Nouvelle Fonctionnalité Implémentée :**

### **🎯 Objectif :**
Permettre d'acheter et d'installer **plusieurs serveurs d'un coup** dans les racks de mining, au lieu d'acheter un par un.

## 🔧 **Comment ça Marche :**

### **1. Sélecteur de Quantité :**
- **Boutons +/-** pour ajuster la quantité de serveurs à acheter
- **Affichage en temps réel** du coût total
- **Validation automatique** du budget disponible

### **2. Achat Intelligent :**
- **Quantité = 1** : Achat simple avec prompt de sélection de rack
- **Quantité > 1** : Ouverture automatique du modal d'achat en lot

### **3. Modal d'Achat en Lot :**
- **Liste des racks** disponibles avec leurs slots libres
- **Validation des contraintes** (slots, budget, compatibilité)
- **Installation en masse** des serveurs

## 🎮 **Interface Utilisateur :**

### **Sélecteur de Quantité :**
```
[ - ] 3 [ + ]
Quantité à acheter: 3
Coût total: 4,500€
```

### **Bouton d'Achat :**
- **Quantité = 1** : "Acheter et Installer"
- **Quantité > 1** : "Acheter 3 serveurs"

### **Modal d'Achat en Lot :**
```
🚀 Achat en Lot
Choisissez un rack pour installer vos serveurs en lot :

Rack Basique (2/8 slots)
├── Slots disponibles: 6
├── Serveurs à installer: 3
├── Coût total: 4,500€
└── [✅ Installer 3 serveur(s) Serveur Basique]
```

## 💰 **Calculs Automatiques :**

### **Coût Total :**
```javascript
const totalCost = server.cost * quantity
```

### **Validation Budget :**
```javascript
const canAffordBulk = gameState.fiat >= totalCost
```

### **Validation Slots :**
```javascript
const canFit = availableSlots >= quantity
```

## 🔄 **Flux d'Utilisation :**

### **1. Sélection de la Quantité :**
1. Cliquer sur **+** pour augmenter la quantité
2. Cliquer sur **-** pour diminuer la quantité
3. Observer le **coût total** qui se met à jour

### **2. Achat Simple (Quantité = 1) :**
1. Cliquer sur **"Acheter et Installer"**
2. Choisir le rack dans le **prompt**
3. Serveur installé **immédiatement**

### **3. Achat en Lot (Quantité > 1) :**
1. Cliquer sur **"Acheter X serveurs"**
2. **Modal s'ouvre** automatiquement
3. Choisir le rack dans la **liste**
4. Cliquer sur **"Installer X serveur(s)"**
5. Tous les serveurs installés **d'un coup**

## ⚡ **Avantages de l'Achat en Lot :**

### **1. Gain de Temps :**
- **Plus besoin** d'acheter un par un
- **Installation groupée** en une seule action
- **Interface unifiée** pour la gestion

### **2. Meilleur Contrôle :**
- **Vue d'ensemble** des coûts totaux
- **Validation préventive** des contraintes
- **Gestion des erreurs** améliorée

### **3. Expérience Utilisateur :**
- **Interface intuitive** avec boutons +/-
- **Feedback visuel** en temps réel
- **Modal contextuel** pour les achats complexes

## 🚨 **Gestion des Erreurs :**

### **Budget Insuffisant :**
```
❌ FIAT insuffisant pour acheter cette quantité !
```

### **Slots Insuffisants :**
```
❌ Pas assez de slots disponibles ! 
Rack: 5/8, Tentative: +3
```

### **Rack Invalide :**
```
❌ Rack invalide !
```

## 🎯 **Cas d'Usage Typiques :**

### **1. Démarrage Rapide :**
- Acheter **5 serveurs basiques** d'un coup
- Remplir rapidement un **rack de 8 slots**
- **Accélérer** la montée en puissance

### **2. Optimisation de Production :**
- Acheter **10 serveurs gaming** en une fois
- **Maximiser** le hash rate d'un rack
- **Réduire** le temps de configuration

### **3. Gestion de Budget :**
- **Calculer** le coût total avant achat
- **Planifier** les achats par lots
- **Optimiser** l'utilisation du FIAT

## 🔧 **Fonctions Techniques Ajoutées :**

### **Nouveaux États :**
```javascript
const [serverQuantities, setServerQuantities] = useState({})
const [showBulkPurchaseModal, setShowBulkPurchaseModal] = useState(false)
const [selectedRackForBulk, setSelectedRackForBulk] = useState(null)
```

### **Nouvelles Fonctions :**
```javascript
const handleBulkPurchase = (rackId, server, quantity)
const calculateTotalBulkCost = (server, quantity)
const canAffordBulk = (server, quantity)
const getAvailableSlots = (rackId)
```

## 🎉 **Résultat Final :**

### **Avant (Achat Unitaire) :**
- ❌ Acheter 1 serveur → Choisir rack → Installer
- ❌ Acheter 1 serveur → Choisir rack → Installer
- ❌ Acheter 1 serveur → Choisir rack → Installer
- **Total : 3 actions répétitives**

### **Après (Achat en Lot) :**
- ✅ Sélectionner quantité : 3
- ✅ Cliquer "Acheter 3 serveurs"
- ✅ Choisir rack dans le modal
- ✅ Installer en une fois
- **Total : 4 actions simples**

---

**🚀 Objectif Atteint :** Achat en lot des serveurs pour une gestion plus efficace des racks de mining !
