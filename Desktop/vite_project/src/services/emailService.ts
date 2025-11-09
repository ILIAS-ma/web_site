// emailService.ts
import emailjs from '@emailjs/browser';

// Typage du formulaire
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Configuration EmailJS
export const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_eqtfnx1',
  TEMPLATE_ID: 'template_fzz7mxk',
  PUBLIC_KEY: '8oDfhSGlFOjqOC1kI',
  TO_EMAIL: 'votre-email@example.com' // Remplacez par votre vraie adresse email
};

// Fonction pour envoyer l'email
export const sendEmail = async (
  formData: ContactFormData
): Promise<{ success: boolean; message: string }> => {
  try {
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
      to_email: EMAILJS_CONFIG.TO_EMAIL
    };

    console.log('Configuration EmailJS:', EMAILJS_CONFIG);
    console.log('Paramètres du template:', templateParams);

    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      templateParams,
      EMAILJS_CONFIG.PUBLIC_KEY
    );

    console.log('Réponse EmailJS:', response);

    return { success: true, message: 'Email envoyé avec succès !' };
  } catch (error) {
    console.error('Erreur EmailJS :', error);
    return { success: false, message: 'Impossible d’envoyer le message. Réessayez plus tard.' };
  }
};

// Validation simple du formulaire
export const validateForm = (formData: ContactFormData): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!formData.name.trim()) errors.push('Nom requis');
  if (!formData.email.trim()) errors.push('Email requis');
  else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.push('Email invalide');
  if (!formData.subject.trim()) errors.push('Sujet requis');
  if (!formData.message.trim()) errors.push('Message requis');

  return { isValid: errors.length === 0, errors };
};
