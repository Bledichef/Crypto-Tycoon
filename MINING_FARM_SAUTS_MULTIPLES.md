# 🚀 Sauts Multiples pour les Slots - Mining Farm

## ✨ **Nouvelle Interface Implémentée :**

### **🎯 Objectif :**
Permettre d'augmenter les slots des serveurs par **gros sauts** au lieu d'incrémenter un par un, pour une configuration plus rapide et efficace.

## 🔧 **Comment ça Marche :**

### **1. Sauts Multiples :**
- **+5** : Augmente les slots de 5 en une fois
- **+10** : Augmente les slots de 10 en une fois  
- **+25** : Augmente les slots de 25 en une fois
- **-5, -10, -25** : Diminue les slots de la même manière

### **2. Contrôle Fin :**
- **+1/-1** : Pour les ajustements précis
- **Boutons +/-** : Contrôle fin en bas de l'interface

### **3. Affichage Central :**
- **Nombre de slots** affiché en grand au centre
- **Mise à jour en temps réel** lors des sauts

## 🎮 **Interface Utilisateur :**

### **Affichage Principal :**
```
                   15
                  slots
```

### **Boutons de Sauts :**
```
[ -5 ] [ +5 ]
[ -10 ] [ +10 ]  
[ -25 ] [ +25 ]
```

### **Contrôle Fin :**
```
[ - ] Contrôle fin [ + ]
```

## 💰 **Exemples d'Utilisation :**

### **Serveur Basique (1 slot par défaut) :**
- **Cliquer +5** → 6 slots
- **Cliquer +10** → 16 slots
- **Cliquer +25** → 41 slots
- **Cliquer -10** → 31 slots

### **Serveur Gaming (2 slots par défaut) :**
- **Cliquer +5** → 7 slots
- **Cliquer +10** → 17 slots
- **Cliquer +25** → 42 slots

### **Serveur Workstation (3 slots par défaut) :**
- **Cliquer +5** → 8 slots
- **Cliquer +10** → 18 slots
- **Cliquer +25** → 43 slots

## ⚡ **Avantages des Sauts Multiples :**

### **1. Rapidité :**
- **Plus besoin** de cliquer 25 fois sur +1
- **Configuration rapide** avec quelques clics
- **Gain de temps** considérable

### **2. Flexibilité :**
- **Sauts adaptés** à chaque situation
- **Contrôle fin** disponible si nécessaire
- **Combinaison** des deux approches

### **3. Ergonomie :**
- **Interface intuitive** avec boutons clairs
- **Feedback visuel** immédiat
- **Organisation logique** des boutons

## 🔄 **Flux d'Utilisation :**

### **1. Configuration Rapide :**
1. **Choisir la quantité** de serveurs
2. **Utiliser les sauts** (+5, +10, +25) pour approcher la valeur souhaitée
3. **Ajuster finement** avec +1/-1 si nécessaire

### **2. Exemple Pratique :**
- **Objectif** : 47 slots
- **Étape 1** : Cliquer +25 → 27 slots
- **Étape 2** : Cliquer +10 → 37 slots  
- **Étape 3** : Cliquer +10 → 47 slots
- **Résultat** : 3 clics au lieu de 47 !

### **3. Ajustement :**
- **Si trop haut** : Utiliser -5, -10, -25
- **Si trop bas** : Utiliser +5, +10, +25
- **Précision** : Utiliser +1/-1

## 🎯 **Cas d'Usage Typiques :**

### **1. Configuration de Rack Petit (4 slots) :**
- **Serveur Basique** : +3 → 4 slots (1 clic)
- **Serveur Gaming** : +2 → 4 slots (1 clic)
- **Serveur Workstation** : +1 → 4 slots (1 clic)

### **2. Configuration de Rack Moyen (8 slots) :**
- **Serveur Basique** : +7 → 8 slots (1 clic)
- **Serveur Gaming** : +6 → 8 slots (1 clic)
- **Serveur Workstation** : +5 → 8 slots (1 clic)

### **3. Configuration de Rack Grand (16 slots) :**
- **Serveur Basique** : +15 → 16 slots (1 clic)
- **Serveur Gaming** : +14 → 16 slots (1 clic)
- **Serveur Workstation** : +13 → 16 slots (1 clic)

## 🚨 **Gestion des Limites :**

### **Minimum :**
- **Toujours ≥ 1** slot
- **Boutons -** désactivés si minimum atteint
- **Protection automatique** contre les valeurs négatives

### **Maximum :**
- **Aucune limite** théorique
- **Validation** des slots disponibles dans les racks
- **Gestion des erreurs** si trop de slots

## 🔧 **Fonctions Techniques :**

### **Boutons de Sauts :**
```javascript
// Saut de +5
onClick={() => setServerSlots(prev => ({
  ...prev,
  [server.id]: (prev[server.id] || server.slotsPerServer || 1) + 5
}))}

// Saut de -10 (avec protection minimum)
onClick={() => setServerSlots(prev => ({
  ...prev,
  [server.id]: Math.max(1, (prev[server.id] || server.slotsPerServer || 1) - 10)
}))}
```

### **Protection des Limites :**
```javascript
// Protection minimum
Math.max(1, newValue)

// Protection maximum (si nécessaire)
Math.min(maxSlots, newValue)
```

## 🎉 **Résultat Final :**

### **Avant (Incrémentation +1/-1) :**
- ❌ Pour aller à 50 slots : 50 clics sur +
- ❌ Pour ajuster de 47 à 50 : 3 clics sur +
- ❌ Configuration lente et répétitive

### **Après (Sauts Multiples) :**
- ✅ Pour aller à 50 slots : 2 clics (+25, +25)
- ✅ Pour ajuster de 47 à 50 : 1 clic (+3)
- ✅ **Configuration ultra-rapide** et efficace

## 📊 **Comparaison des Méthodes :**

### **Méthode Ancienne (+1/-1) :**
```
Objectif: 50 slots
Départ: 1 slot
Actions: +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1 +1
Total: 49 clics
```

### **Méthode Nouvelle (Sauts Multiples) :**
```
Objectif: 50 slots
Départ: 1 slot
Actions: +25 +25
Total: 2 clics
```

**Gain de temps : 24.5x plus rapide !** 🚀

---

**🚀 Objectif Atteint :** Interface de sauts multiples pour une configuration ultra-rapide des slots des serveurs !
