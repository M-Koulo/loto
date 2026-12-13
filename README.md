# Tirage 5/90 (hors connexion, sans inscription)

Aucun serveur à configurer. Internet sert seulement à installer et à construire l'APK.

## 1. Installation (Node.js LTS)
    npx create-expo-app@latest mon-tirage-v2 --template blank
    cd mon-tirage-v2
    npx expo install @react-native-async-storage/async-storage expo-crypto react-native-safe-area-context @expo/vector-icons expo-font expo-status-bar expo-splash-screen
Copiez ensuite tout le contenu de ce dossier dans `mon-tirage-v2` en remplaçant les fichiers.

## 2. APK
    npm install -g eas-cli
    eas login
    eas build -p android --profile preview
L'icône et l'écran de démarrage se vérifient sur l'APK installé.

## Limite du mode hors connexion
La règle « un tirage par jour » s'appuie sur la date du téléphone. Avancer la date,
effacer les données ou réinstaller l'application permet de la contourner.
