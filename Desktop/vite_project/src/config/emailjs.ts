// Configuration EmailJS
// Remplacez ces valeurs par vos propres clés EmailJS

export const EMAILJS_CONFIG = {
  SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
  TEMPLATE_ID: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
  PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY',
  TO_EMAIL: import.meta.env.VITE_TO_EMAIL || 'votre-email@example.com'
};

// Instructions pour configurer EmailJS :
// 1. Allez sur https://www.emailjs.com/
// 2. Créez un compte gratuit
// 3. Créez un service email (Gmail, Outlook, etc.)
// 4. Créez un template d'email
// 5. Récupérez vos clés API
// 6. Créez un fichier .env à la racine du projet avec :
//    VITE_EMAILJS_SERVICE_ID=votre_service_id
//    VITE_EMAILJS_TEMPLATE_ID=votre_template_id
//    VITE_EMAILJS_PUBLIC_KEY=votre_public_key
//    VITE_TO_EMAIL=votre-email@example.com
