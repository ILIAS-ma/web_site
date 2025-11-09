# Configuration EmailJS - Guide Complet

## 🚀 Étapes pour configurer EmailJS

### 1. Créer un compte EmailJS

1. Allez sur [https://www.emailjs.com/](https://www.emailjs.com/)
2. Créez un compte gratuit
3. Connectez-vous à votre dashboard

### 2. Configurer un service email

1. Dans le dashboard, allez dans **Email Services**
2. Cliquez sur **Add New Service**
3. Choisissez votre fournisseur d'email (Gmail, Outlook, etc.)
4. Suivez les instructions pour connecter votre compte email
5. Notez le **Service ID** généré

### 3. Créer un template d'email

1. Allez dans **Email Templates**
2. Cliquez sur **Create New Template**
3. Utilisez ce template :

```html
Sujet: {{subject}} Nouveau message de {{from_name}} ({{from_email}}) Message:
{{message}} --- Ce message a été envoyé depuis votre site web.
```

4. Notez le **Template ID** généré

### 4. Récupérer votre clé publique

1. Allez dans **Account** > **General**
2. Copiez votre **Public Key**

### 5. Configurer les variables d'environnement

1. Créez un fichier `.env` à la racine de votre projet
2. Copiez le contenu du fichier `env.example`
3. Remplacez les valeurs par vos propres clés :

```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxxxx
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
VITE_TO_EMAIL=votre-email@example.com
```

### 6. Redémarrer le serveur de développement

```bash
pnpm run dev
```

## ✅ Test du formulaire

Une fois configuré, votre formulaire de contact :

- ✅ Valide les champs obligatoires
- ✅ Vérifie le format de l'email
- ✅ Affiche des messages de feedback
- ✅ Envoie les emails via EmailJS
- ✅ Réinitialise le formulaire après envoi réussi

## 🔧 Variables du template EmailJS

Le template utilise ces variables :

- `{{from_name}}` - Nom de l'expéditeur
- `{{from_email}}` - Email de l'expéditeur
- `{{subject}}` - Sujet du message
- `{{message}}` - Contenu du message
- `{{to_email}}` - Votre email de réception

## 🛠️ Dépannage

### Erreur "Configuration EmailJS manquante"

- Vérifiez que le fichier `.env` existe
- Vérifiez que toutes les variables commencent par `VITE_`
- Redémarrez le serveur de développement

### Erreur d'envoi d'email

- Vérifiez vos clés API dans le dashboard EmailJS
- Vérifiez que votre service email est actif
- Vérifiez que le template utilise les bonnes variables

### Email non reçu

- Vérifiez votre dossier spam
- Vérifiez que `VITE_TO_EMAIL` est correct
- Vérifiez les logs dans la console du navigateur
