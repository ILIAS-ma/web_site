import { CometCardDemo } from './components/CometCardDemo'
import { TimelineDemo } from './components/TimelineDemo'
import { CardHoverEffectDemo } from './components/CardHoverEffectDemo.tsx'
import Particles from './components/Particles';
import { AnimatedPinDemo } from './components/AnimatedPinDemo';
import ShinyText from './components/ShinyText';
import './App.css'
import './global-styles.css'

// Ajouter le scroll smooth au HTML
document.documentElement.style.scrollBehavior = 'smooth';
import CurvedLoop from './components/CurvedLoop';
import StaggeredMenu from './components/StaggeredMenu'
import { Label } from './components/label'
import { Input } from './components/input'
import * as EmailService from './services/emailService';
type ContactFormData = EmailService.ContactFormData;
const { sendEmail, validateForm } = EmailService;

import { useState } from 'react'



function App() {
  // États pour le formulaire
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const menuItems = [
    { label: 'Home', ariaLabel: 'Retour en haut de la page', link: '#top' },
    { label: 'À propos', ariaLabel: 'En savoir plus sur moi', link: '#about' },
    { label: 'Mes projets', ariaLabel: 'Voir mes projets', link: '#comet-projects' },
    { label: 'Contact', ariaLabel: 'Me contacter', link: '#contact' }
  ];

  const socialItems = [
    { label: 'GitHub', link: 'https://github.com/iliasbounabat' },
    { label: 'LinkedIn', link: 'https://www.linkedin.com/in/ilias-bounabat/' }
  ];


  // Fonction pour gérer les changements dans les champs du formulaire
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Effacer le message d'erreur/succès quand l'utilisateur tape
    if (submitMessage) {
      setSubmitMessage(null);
    }
  };

  // Fonction pour gérer la soumission du formulaire
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Valider le formulaire
    const validation = validateForm(formData);
    if (!validation.isValid) {
      setSubmitMessage({
        type: 'error',
        text: validation.errors.join(', ')
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      const result = await sendEmail(formData);
      setSubmitMessage({
        type: result.success ? 'success' : 'error',
        text: result.message
      });

      // Réinitialiser le formulaire en cas de succès
      if (result.success) {
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
      }
    } catch (error) {
      setSubmitMessage({
        type: 'error',
        text: 'Une erreur inattendue est survenue. Veuillez réessayer.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div id="top" style={{ height: '100vh', background: '#ffffff', position: 'relative', overflow: 'hidden' }}>
       <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
         <Particles
           particleColors={["#000000", "#000000"]}
           particleCount={450}
           particleSpread={10}
           speed={0.1}
           particleBaseSize={100}
           moveParticlesOnHover={true}
           alphaParticles={false}
           disableRotation={false}
           className="h-full"
         />
       </div>
       <div style={{
             position: 'absolute',
             top: '50%',
             left: '50%',
             transform: 'translate(-50%, -50%)',
             textAlign: 'center',
             color: 'var(--color-text)',
             zIndex: 1
           }}>
             <h1 style={{
               margin: 0,
               fontSize: 'clamp(48px, 8vw, 120px)',
               fontWeight: 900,
               letterSpacing: '-0.02em',
               fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
               color: '#6b7280'
             }}>
               <ShinyText text="Ilias Bounabat" speed={3} />
             </h1>
             <p style={{
               marginTop: '12px',
               fontSize: 'clamp(18px, 3vw, 28px)',
               color: '#9ca3af',
               fontWeight: 600,
               fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
               letterSpacing: '0.05em',
               textTransform: 'uppercase'
             }}>
               développeur web
             </p>
           </div>

       {/* StaggeredMenu avec grand z-index */}
       <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 9999, pointerEvents: 'none' }}>
         <StaggeredMenu
           position="right"
           items={menuItems}
           socialItems={socialItems}
           displaySocials={true}
           displayItemNumbering={true}
           isFixed={true}
           onMenuOpen={() => console.log('Menu opened')}
           onMenuClose={() => console.log('Menu closed')}
         />
       </div>

      </div>
      <CometCardDemo/>
      {/* Section À propos */}
      <section id="about">
        <TimelineDemo/>
      </section>
      
      {/* Section Mes projets */}
      <section id="projects">
        <div id="comet-projects">
     
        </div>
        <div id="curved-loop">
          <CurvedLoop marqueeText="Code ✦ Design ✦ Create ✦ Deploy ✦" />
        </div>
        <div id="card-hover">
          <CardHoverEffectDemo/>
        </div>
      </section>
      
      {/* Section Mes Réalisations - Cartes Pin 3D */}
      <section id="realisations" style={{ 
        padding: '80px 20px', 
        background: 'linear-gradient(to bottom,#dfe3e6  , #f8f9fa, #e9ecef, #dee2e6, #000000)', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center',
        minHeight: '100vh',
        position: 'relative'
      }}>
        <h2 className="text-3xl md:text-4xl font-bold mb-10 fade-in-up">
          <ShinyText text="Mes Réalisations" speed={3} />
        </h2>
        {/* Effet de particules pour la section réalisations */}
        <div className="floating-particles">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="floating-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 6}s`,
                background: `rgba(${Math.random() > 0.5 ? '177, 158, 239' : '82, 39, 255'}, 0.4)`
              }}
            />
          ))}
        </div>
        
        <AnimatedPinDemo />
      </section>

       {/* Section Formulaire de Contact */}
       <section id="contact" style={{ 
        padding: '80px 20px', 
        background: '#000000', 
         display: 'flex', 
         flexDirection: 'column', 
         alignItems: 'center',
         minHeight: '100vh',
         position: 'relative'
       }}>
        {/* Effet de particules pour la section contact */}
        <div className="floating-particles">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="floating-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 6}s`,
                background: `rgba(${Math.random() > 0.5 ? '177, 158, 239' : '82, 39, 255'}, 0.4)`
              }}
            />
          ))}
        </div>

        {/* Formulaire de contact avec nouveau design */}
        <div className="mt-20 mb-16 flex justify-center">
          <div className="w-full max-w-7xl mx-auto px-6">
            <div className="bg-black/80 backdrop-blur-md border border-white/10 rounded-2xl p-12 shadow-[0_8px_32px_rgb(0_0_0/0.4)]">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                <ShinyText text="Contactez-moi" speed={3} />
              </h2>
              
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                {/* Texte informatif à gauche */}
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-blue-300 mb-4">
                      Prêt pour votre prochain projet ?
                    </h3>
                    <p className="text-white text-lg leading-relaxed" style={{ color: '#ffffff' }}>
                      Je suis passionné par le développement web et toujours à la recherche de nouveaux défis créatifs. 
                      Que ce soit pour créer une application web moderne, optimiser un site existant, ou développer 
                      une solution sur mesure, je serais ravi de collaborer avec vous.
                    </p>
                    <p className="text-white text-base leading-relaxed" style={{ color: '#ffffff' }}>
                      <span className="text-blue-300 font-semibold">Mes spécialités :</span> Développement Full-Stack, 
                      UX/UI Design, Applications Web Responsives, et Solutions E-commerce.
                    </p>
                  </div>
                </div>

                {/* Formulaire à droite */}
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <p className="text-white text-lg">
                      Discutons de votre projet ensemble
                    </p>
                  </div>
                  
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Message de feedback */}
            {submitMessage && (
              <div className={`feedback-message ${submitMessage.type === 'success' ? 'feedback-success' : 'feedback-error'}`}>
                {submitMessage.text}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="name" className="modern-label">
                Nom complet
              </Label>
              <Input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Votre nom complet"
                disabled={isSubmitting}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-gray-500 focus:outline-none transition-all duration-300"
              />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="email" className="modern-label">
                Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="votre@email.com"
                disabled={isSubmitting}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-gray-500 focus:outline-none transition-all duration-300"
              />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="subject" className="modern-label">
                Sujet
              </Label>
               <Input
                 id="subject"
                 name="subject"
                 type="text"
                 value={formData.subject}
                 onChange={handleInputChange}
                 placeholder="Sujet de votre message"
                 disabled={isSubmitting}
                 className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-gray-500 focus:outline-none transition-all duration-300"
               />
            </div>
            
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label htmlFor="message" className="modern-label">
                Message
              </Label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Votre message..."
                rows={6}
                disabled={isSubmitting}
                 className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-gray-500 focus:outline-none transition-all duration-300 resize-vertical"
              />
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-6 bg-white hover:bg-white/90 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              <ShinyText text={isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'} speed={2} />
            </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>

  )
}

export default App
