# 🛒 MyTech – Application E-commerce (Angular)

MyTech est une application e-commerce développée avec **Angular**, utilisant un **faux backend (json-server)** pour la gestion des données (produits, catégories, panier, commandes, promotions, etc.).

Le projet peut évoluer vers un **vrai backend Node.js + base de données**.



## 🚀 Technologies utilisées

### Frontend

* **Angular**
* **TypeScript**
* **Bootstrap 4**
* **Font Awesome**
* **Owl Carousel**
* **HTML / CSS**

### Backend (actuel)

* **json-server** (Fake REST API)

### Backend (optionnel – futur)

* **Node.js**
* **Express.js**
* **MongoDB / MySQL**

---

## 📁 Structure du projet



## 🗄️ Données (Fake Backend)

Les données sont stockées dans `db.json` :

* `Category`
* `Product`
* `Cart`
* `Orders`
* `PromoCodes`
* `Logo`
* `discountProductList`

---

## ▶️ Lancer le projet sur une nouvelle machine

### 1️⃣ Prérequis

* Node.js **>= 18**
* npm
* Angular CLI

Vérifier :


node -v
npm -v
ng version


Installer Angular CLI si nécessaire :


npm install -g @angular/cli

### 2️⃣ Installer les dépendances

Dans le dossier du projet :


npm install


### 3️⃣ Lancer le fake backend (json-server)


npm install -g json-server
json-server --watch db.json --port 3000


API disponible :

* [http://localhost:3000/Product](http://localhost:3000/Product)
* [http://localhost:3000/Category](http://localhost:3000/Category)
* [http://localhost:3000/Cart](http://localhost:3000/Cart)
* [http://localhost:3000/Orders](http://localhost:3000/Orders)

---

### 4️⃣ Lancer Angular

Dans un autre terminal :

ng serve


Application disponible sur :


http://localhost:4200




## ⚠️ Remarques importantes

* Les données **ne sont pas persistantes** (fake backend)
* Les changements sont stockés uniquement dans `db.json`
* Idéal pour :

  * projet étudiant
  * démonstration
  * prototype

---

## 🔮 Évolutions possibles

* ✅ Authentification (JWT)
* ✅ Vrai backend Node.js / Express
* ✅ Base de données MongoDB
* ✅ Dashboard Admin
* ✅ Paiement en ligne

---

## 👨‍💻 Auteur

Projet réalisé par **Rim**
📚 Projet Angular – E-commerce
🎓 Objectif : apprentissage frontend & backend

