# 🚀 Slots Multiples pour les Serveurs - Mining Farm

## ✨ **Nouvelle Fonctionnalité Implémentée :**

### **🎯 Objectif :**
Permettre d'utiliser **plusieurs slots à la fois** pour chaque serveur, rendant les serveurs plus puissants mais occupant plus d'espace dans les racks.

## 🔧 **Comment ça Marche :**

### **1. Slots par Serveur :**
- **Serveur Basique** : 1 slot (par défaut)
- **Serveur Gaming** : 2 slots (par défaut) 
- **Serveur Workstation** : 3 slots (par défaut)

### **2. Sélecteur de Slots :**
- **Boutons +/-** pour ajuster le nombre de slots par serveur
- **Calcul automatique** du coût total (serveur × slots)
- **Validation des slots** disponibles dans les racks

### **3. Impact des Slots Multiples :**
- **Plus de slots = Plus puissant**
- **Hash Rate** multiplié par le nombre de slots
- **Consommation d'énergie** multipliée par le nombre de slots
- **Coût** multiplié par le nombre de slots

## 🎮 **Interface Utilisateur :**

### **Sélecteur de Quantité :**
```
[ - ] 3 [ + ]
Quantité à acheter: 3
Coût total: 4,500€
```

### **Sélecteur de Slots :**
```
[ - ] 2 [ + ]
Slots par serveur: 2
(Plus de slots = Plus puissant)

Slots totaux nécessaires: 6
Hash rate par serveur: +0.6/min
Énergie par serveur: +50/min
```

### **Bouton d'Achat :**
- **Quantité = 1** : "Acheter et Installer"
- **Quantité > 1** : "Acheter 3 serveurs"

## 💰 **Calculs Automatiques :**

### **Coût Total :**
```javascript
const totalCost = server.cost × quantity × slotsPerServer
```

### **Slots Totaux Nécessaires :**
```javascript
const totalSlotsNeeded = quantity × slotsPerServer
```

### **Hash Rate par Serveur :**
```javascript
const hashRatePerServer = server.hashRate × slotsPerServer
```

### **Énergie par Serveur :**
```javascript
const energyPerServer = server.energyConsumption × slotsPerServer
```

## 🔄 **Flux d'Utilisation :**

### **1. Configuration du Serveur :**
1. **Sélectionner la quantité** avec les boutons +/-
2. **Ajuster les slots par serveur** avec les boutons +/-
3. **Observer les calculs** qui se mettent à jour en temps réel

### **2. Achat Simple (Quantité = 1) :**
1. Cliquer sur **"Acheter et Installer"**
2. Choisir le rack dans le **prompt**
3. **Validation automatique** des slots disponibles
4. Serveur installé avec ses **slots multiples**

### **3. Achat en Lot (Quantité > 1) :**
1. Cliquer sur **"Acheter X serveurs"**
2. **Modal s'ouvre** automatiquement
3. Choisir le rack dans la **liste**
4. **Validation des slots** totaux nécessaires
5. Tous les serveurs installés **d'un coup**

## ⚡ **Avantages des Slots Multiples :**

### **1. Flexibilité :**
- **Personnaliser** la puissance de chaque serveur
- **Optimiser** l'utilisation des racks
- **Adapter** aux besoins de production

### **2. Puissance :**
- **Serveur Basique** : 1 slot = +0.1/min, 2 slots = +0.2/min
- **Serveur Gaming** : 2 slots = +0.6/min, 4 slots = +1.2/min
- **Serveur Workstation** : 3 slots = +1.5/min, 6 slots = +3.0/min

### **3. Stratégie :**
- **Racks petits** : Serveurs avec peu de slots
- **Racks grands** : Serveurs avec beaucoup de slots
- **Optimisation** : Équilibrer puissance et espace

## 🚨 **Gestion des Erreurs :**

### **Slots Insuffisants :**
```
❌ Ce rack n'a pas assez de slots disponibles ! 
Serveur: 3 slots, Rack: 2 slots libres
```

### **Budget Insuffisant :**
```
❌ FIAT insuffisant pour ce serveur avec ses slots !
```

### **Validation des Racks :**
```
❌ Pas assez de slots disponibles ! 
Rack: 5/8, Tentative: +6 slots
```

## 🎯 **Cas d'Usage Typiques :**

### **1. Optimisation de Rack Petit (4 slots) :**
- **Option A** : 4 serveurs basiques (1 slot chacun) = +0.4/min
- **Option B** : 2 serveurs gaming (2 slots chacun) = +0.6/min
- **Option C** : 1 serveur workstation (3 slots) + 1 serveur basique = +0.6/min

### **2. Maximisation de Rack Grand (16 slots) :**
- **Option A** : 16 serveurs basiques = +1.6/min
- **Option B** : 8 serveurs gaming = +2.4/min
- **Option C** : 5 serveurs workstation + 1 serveur basique = +2.6/min

### **3. Stratégie Hybride :**
- **Serveurs puissants** pour la production principale
- **Serveurs légers** pour combler les slots restants
- **Équilibre** entre puissance et flexibilité

## 🔧 **Fonctions Techniques Ajoutées :**

### **Nouveaux États :**
```javascript
const [serverSlots, setServerSlots] = useState({}) // Slots par serveur
```

### **Nouvelles Fonctions :**
```javascript
const calculateTotalSlotsNeeded = (server, quantity, slotsPerServer)
const canRackAccommodate = (rack, server, quantity, slotsPerServer)
const handleAddServer = (rackId, server, slotsPerServer)
const handleBulkPurchase = (rackId, server, quantity, slotsPerServer)
```

### **Modifications des Serveurs :**
```javascript
{
  id: 'gaming-server',
  name: 'Serveur Gaming',
  slotsPerServer: 2, // Nouveau : slots par défaut
  // ... autres propriétés
}
```

## 🎉 **Résultat Final :**

### **Avant (Slots Uniques) :**
- ❌ Serveur Gaming : +0.3/min, 1 slot
- ❌ Serveur Workstation : +0.5/min, 1 slot
- ❌ Pas de flexibilité dans la puissance

### **Après (Slots Multiples) :**
- ✅ Serveur Gaming : +0.3/min à +1.2/min (1 à 4 slots)
- ✅ Serveur Workstation : +0.5/min à +2.0/min (1 à 4 slots)
- ✅ **Flexibilité totale** dans la configuration

## 📊 **Exemples de Configurations :**

### **Rack Basique (4 slots) :**
```
Configuration A: 4 serveurs basiques
├── Slots: 1+1+1+1 = 4
├── Hash Rate: 0.1+0.1+0.1+0.1 = 0.4/min
└── Coût: 500×4 = 2,000€

Configuration B: 2 serveurs gaming
├── Slots: 2+2 = 4
├── Hash Rate: 0.3+0.3 = 0.6/min
└── Coût: 1,500×2 = 3,000€

Configuration C: 1 serveur workstation + 1 serveur basique
├── Slots: 3+1 = 4
├── Hash Rate: 0.5+0.1 = 0.6/min
└── Coût: 3,000+500 = 3,500€
```

---

**🚀 Objectif Atteint :** Slots multiples pour les serveurs, offrant une flexibilité totale dans la configuration des racks de mining !
