// Version simplifiée pour tester l'export
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const sendEmail = async (formData: ContactFormData): Promise<{ success: boolean; message: string }> => {
  return {
    success: true,
    message: 'Test réussi !'
  };
};

export const validateForm = (formData: ContactFormData): { isValid: boolean; errors: string[] } => {
  return {
    isValid: true,
    errors: []
  };
};





















