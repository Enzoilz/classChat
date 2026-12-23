# ClassChat

## Présentation

ClassChat est une application web de messagerie développée dans le cadre de ma formation Développeur Web et Web Mobile (DWWM).

L'objectif est de permettre aux stagiaires d'un centre de formation de communiquer au sein de leur classe grâce à différents salons de discussion.

L'application permet de consulter les salons disponibles, d'accéder à leurs conversations, de consulter l'historique des messages et d'échanger en temps réel grâce à Socket.io.

## Fonctionnalités

### Gestion des salons
- Affichage de la liste des salons disponibles.
- Création de nouveaux salons.
- Attribution d'un nom et d'une description à chaque salon.
- Accès aux différentes conversations.

### Gestion des messages
- Envoi de messages dans un salon.
- Consultation de l'historique des messages.
- Affichage de l'auteur du message.
- Affichage de la date et de l'heure d'envoi.
- Enregistrement des messages dans MongoDB.

### Communication en temps réel
- Communication avec Socket.io.
- Rejoindre une room correspondant au salon sélectionné.
- Réception instantanée des nouveaux messages.
- Actualisation automatique de la conversation sans rechargement de la page.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| Node.js | Environnement d'exécution |
| Express.js | Framework backend |
| TypeScript | Typage et structuration du code |
| MongoDB | Base de données |
| Mongoose | Gestion des modèles et des données |
| Socket.io | Communication en temps réel |
| HTML5 | Structure de l'interface |
| CSS3 | Mise en forme |
| JavaScript | Interactions frontend |
| Nodemon | Redémarrage automatique du serveur |

## Architecture du projet

```text
classChat/
│
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── src/
│   ├── bin/
│   │   └── www
│   │
│   ├── config/
│   │   └── db.ts
│   │
│   ├── controller/
│   │   ├── message.controller.ts
│   │   └── rooms.controller.ts
│   │
│   ├── middleware/
│   │   ├── error.middleware.ts
│   │   └── success.middleware.ts
│   │
│   ├── models/
│   │   ├── message.models.ts
│   │   └── rooms.models.ts
│   │
│   ├── routes/
│   │   ├── index.ts
│   │   ├── message.ts
│   │   └── rooms.ts
│   │
│   └── app.ts
│
├── .env.example
├── .gitignore
├── nodemon.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Installation

### Prérequis

Avant de commencer, vous devez disposer de :

- Node.js
- npm
- MongoDB (installation locale ou MongoDB Atlas)
- Git

### 1. Cloner le dépôt

```bash
git clone https://github.com/Enzoilz/classChat.git
```

### 2. Accéder au projet

```bash
cd classChat
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Configurer les variables d'environnement

Créer un fichier `.env` à la racine du projet.

```env
MONGO_URI=mongodb://127.0.0.1:27017/classchat
JWTSECRET=your_secret_key
JWTEXPIRE=1h30
```

**Configuration :**
- `MONGO_URI` : adresse de connexion à MongoDB.
- `JWTSECRET` : clé secrète prévue pour JWT.
- `JWTEXPIRE` : durée d'expiration prévue pour JWT.

### 5. Démarrer le serveur

```bash
npm start
```

Le serveur démarre sur le port 3000.

Accéder à l'application depuis votre navigateur :

http://localhost:3000

## API REST

L'application expose plusieurs routes permettant de gérer les salons et les messages.

### Salons

| Méthode | Route | Description |
|---|---|---|
| GET | `/api/rooms` | Récupérer tous les salons |
| POST | `/api/rooms/create` | Créer un salon |

**Exemple de création d'un salon :**

```json
{
  "name": "JavaScript",
  "description": "Salon dédié au JavaScript"
}
```

### Messages

| Méthode | Route | Description |
|---|---|---|
| GET | `/api/rooms/:slug/messages` | Récupérer les messages d'un salon |
| POST | `/api/rooms/:slug/messages` | Envoyer un message |

**Exemple d'envoi d'un message :**

```json
{
  "content": "Bonjour tout le monde !",
  "author": "Enzo"
}
```

## Base de données

MongoDB est utilisé pour stocker les salons et les messages.

### Collection Rooms

Chaque salon possède les propriétés suivantes :

- `name` : nom du salon.
- `description` : description du salon.
- `slug` : identifiant utilisé pour accéder au salon.

### Collection Messages

Chaque message possède les propriétés suivantes :

- `content` : contenu du message.
- `author` : auteur du message.
- `room` : référence vers le salon associé.
- `createdAt` : date de création.
- `updatedAt` : date de dernière modification.

Les dates sont automatiquement gérées par Mongoose grâce à l'option `timestamps`.

## Fonctionnement de Socket.io

Socket.io permet d'assurer la communication en temps réel entre les utilisateurs.

Lorsqu'un utilisateur sélectionne un salon :

1. Le frontend émet l'événement `join-room` avec le slug du salon.
2. Le serveur vérifie l'existence du salon dans MongoDB.
3. Le socket rejoint la room correspondante.
4. Lorsqu'un nouveau message est envoyé, celui-ci est enregistré dans MongoDB.
5. Le serveur diffuse l'événement `new-message` aux utilisateurs présents dans cette room.
6. Les messages apparaissent automatiquement dans l'interface.

Cela permet de communiquer sans actualiser la page.

## Auteur

**Enzo Lopes**

Projet réalisé dans le cadre de la formation Développeur Web et Web Mobile (DWWM).
