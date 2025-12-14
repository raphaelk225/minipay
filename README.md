# minipay
Mini plateforme de paiement (NestJS + React) simulant un agrégateur fintech. Permet l’initiation, la confirmation et la vérification de transactions via une API sécurisée.

## Environment setup

Ce projet utilise des variables d’environnement pour gérer les paramètres sensibles
(connexion à la base de données, secrets JWT, configuration du serveur).

```bash
cp backend/.env.example backend/.env

