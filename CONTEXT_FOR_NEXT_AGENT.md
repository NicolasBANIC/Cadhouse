# Prompt de Contexte pour le Prochain Agent

## 🎯 MISSION GLOBALE
Développement d'un site web professionnel multi-pages pour l'agence d'architecture **CADHOUSE** avec design haut de gamme, animations avancées et tests E2E.

---

## ✅ CE QUI A ÉTÉ FAIT

### **1. Site Web Complet (100% terminé)**

Tous les fichiers HTML, CSS et JavaScript ont été créés :

**Pages créées (5)** :
- `index.html` - Page d'accueil avec section héro immersive
- `services.html` - 10 services professionnels avec tarifs
- `realisations.html` - 8 projets portfolio avec images
- `apropos.html` - Présentation de l'agence et Mathieu HUBER
- `contact.html` - Formulaire de contact complet + carte

**Fichiers techniques** :
- `style.css` - Design sombre élégant (#151519), responsive complet
- `script.js` - Menu burger, animations GSAP, LocomotiveScroll, formulaire

**Caractéristiques implémentées** :
- ✅ Hero section avec 3 colonnes d'images verticales
- ✅ Effet de dispersion des images au scroll (GSAP + ScrollTrigger)
- ✅ LocomotiveScroll pour smooth scrolling
- ✅ Menu burger responsive
- ✅ 10 services avec descriptions et prix
- ✅ 8 projets avec images Unsplash libres de droit
- ✅ Formulaire de contact fonctionnel (simulation)
- ✅ Footer structuré sur toutes les pages
- ✅ Design responsive (desktop, tablet, mobile)

**Serveur** :
- Serveur HTTP Python lancé en arrière-plan sur **port 8000**
- Process ID : 27212
- URL : `http://localhost:8000`
- ⚠️ Le serveur est ACTIF, ne pas le relancer

---

## ❌ PROBLÈME RENCONTRÉ : PLAYWRIGHT

### **Symptôme**
Erreur systématique lors de l'exécution des tests :
```
Error: Playwright Test did not expect test() to be called here.
Most common reasons include:
- You are calling test() in a configuration file.
- You are calling test() in a file that is imported by the configuration file.
- You have two different versions of @playwright/test.
```

### **Fichiers de tests créés (8 fichiers dans `e2e/`)** :
1. `navigation.spec.js` - Tests de navigation entre pages
2. `hero.spec.js` - Tests de la section héro
3. `contact.spec.js` - Tests du formulaire de contact
4. `services.spec.js` - Tests de la page services
5. `realisations.spec.js` - Tests de la page réalisations
6. `responsive.spec.js` - Tests responsive et menu burger
7. `about-footer.spec.js` - Tests page à propos et footer
8. `simple.spec.js` - Test minimal de diagnostic

**Total** : ~30 tests unitaires prêts

### **Configuration actuelle** :
- `@playwright/test@1.57.0` installé
- `playwright.config.js` configuré
- `testDir: './e2e'`
- Chromium installé

### **Tentatives effectuées (SANS SUCCÈS)** :
1. ✗ Réinstallation complète de node_modules (3 fois)
2. ✗ Suppression du package `playwright` en conflit
3. ✗ Modification de `playwright.config.js` (avec/sans defineConfig)
4. ✗ Renommage `tests/` → `e2e/`
5. ✗ Test avec fichier simple sans `test.describe()`
6. ✗ Vérification des versions de packages
7. ✗ Nettoyage de package-lock.json

### **État actuel** :
- Package : `@playwright/test@1.57.0` (seul, sans `playwright`)
- Config : `playwright.config.js` sans `defineConfig`
- Dossier : `e2e/` (renommé depuis `tests/`)
- Tous les tests utilisent : `require('@playwright/test')`

---

## 🎯 CE QU'IL RESTE À FAIRE

### **PRIORITÉ 1 : Résoudre Playwright**

**Hypothèses à explorer** :
1. **Problème de cache Node.js** : Vider le cache npm ou supprimer `.cache`
2. **Conflit avec script.js** : Le fichier `script.js` à la racine pourrait interférer
3. **Problème de configuration** : Tester avec une config Playwright par défaut générée
4. **Version de Node.js** : Node v22.19.0 pourrait avoir un problème de compatibilité
5. **Chemins Windows** : Les backslashes dans les chemins pourraient causer des problèmes

**Solutions à essayer** :

```bash
# Option A : Supprimer complètement Playwright et repartir de zéro
cd c:\Users\Banic\Documents\CadhouseFinal2
rmdir /s /q node_modules .playwright
del package-lock.json playwright.config.js
npm cache clean --force
npm install -D @playwright/test@latest
npx playwright install chromium

# Option B : Renommer script.js temporairement
rename script.js _script.js.bak
npx playwright test simple

# Option C : Créer un dossier de test isolé
mkdir test-isolated
cd test-isolated
npm init -y
npm install -D @playwright/test
# Copier un seul fichier de test et tester

# Option D : Utiliser un autre framework de test
# Si Playwright ne fonctionne pas, passer à Cypress ou Jest + Puppeteer
```

### **PRIORITÉ 2 : Exécuter les tests**

Une fois Playwright fonctionnel :
```bash
npm test                    # Tous les tests
npm run test:headed        # Avec interface visible
npm run test:ui            # Mode UI interactif
```

### **PRIORITÉ 3 : Vérification visuelle**

Ouvrir le navigateur sur `http://localhost:8000` et vérifier :
- ✅ Hero section avec images dispersées au scroll
- ✅ Navigation entre toutes les pages
- ✅ Menu burger sur mobile
- ✅ Formulaire de contact
- ✅ Animations fluides

---

## 📂 STRUCTURE DU PROJET

```
CadhouseFinal2/
├── index.html
├── services.html
├── realisations.html
├── apropos.html
├── contact.html
├── style.css
├── script.js
├── playwright.config.js
├── package.json
├── e2e/
│   ├── navigation.spec.js
│   ├── hero.spec.js
│   ├── contact.spec.js
│   ├── services.spec.js
│   ├── realisations.spec.js
│   ├── responsive.spec.js
│   ├── about-footer.spec.js
│   └── simple.spec.js
└── node_modules/
```

---

## 💡 INFORMATIONS IMPORTANTES

1. **Le serveur HTTP Python tourne en arrière-plan** (PID 27212) - Ne pas le relancer
2. **Les tests sont prêts** - Il suffit de résoudre l'erreur Playwright
3. **Le site est fonctionnel** - Peut être testé manuellement dès maintenant
4. **Images Unsplash** - Toutes les images utilisent des URLs publiques
5. **Brief original** - Disponible dans `c:\Users\Banic\AppData\Local\Temp\zencoder\pasted\files\20251230093146-5jq712.txt`

---

## 🚀 COMMANDES RAPIDES

```bash
# Se placer dans le projet
cd c:\Users\Banic\Documents\CadhouseFinal2

# Vérifier le serveur
curl http://localhost:8000

# Lister les tests (si Playwright fonctionne)
npx playwright test --list

# Debug Playwright
npx playwright test --debug

# Ouvrir le site dans le navigateur
start http://localhost:8000
```

---

## 🔍 DÉTAILS TECHNIQUES PLAYWRIGHT

### Erreur exacte :
```
Error: Playwright Test did not expect test() to be called here.
   at simple.spec.js:3
   at TestTypeImpl._currentSuite
   at TestTypeImpl._createTest
```

### Fichier playwright.config.js actuel :
```javascript
module.exports = {
  testDir: './e2e',
  timeout: 30000,
  use: {
    baseURL: 'http://localhost:8000',
  },
  webServer: {
    command: 'python -m http.server 8000',
    url: 'http://localhost:8000',
    reuseExistingServer: true,
  },
};
```

### Exemple de test (simple.spec.js) :
```javascript
const { test, expect } = require('@playwright/test');

test('basic test', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/CADHOUSE/);
});
```

**Note** : Même ce test minimal échoue avec l'erreur ci-dessus.

---

## 📝 ALTERNATIVES SI PLAYWRIGHT NE FONCTIONNE PAS

Si le problème Playwright persiste après toutes les tentatives :

### Option 1 : Cypress
```bash
npm install -D cypress
npx cypress open
# Migrer les tests vers Cypress
```

### Option 2 : Jest + Puppeteer
```bash
npm install -D jest puppeteer jest-puppeteer
# Adapter les tests pour Jest
```

### Option 3 : Tests manuels documentés
Créer un fichier `MANUAL_TESTS.md` avec :
- Liste des fonctionnalités à tester
- Résultats attendus
- Captures d'écran

---

## 🎯 OBJECTIF FINAL

Une fois les tests passés, le projet sera **100% complet** :
- ✅ Site web fonctionnel
- ✅ Design professionnel
- ✅ Animations avancées
- ✅ Responsive
- ✅ Tests E2E validés

**Bon courage pour la résolution du problème Playwright !** 🚀
