import React, { useState } from 'react';
import { Mail, Send, Github, Linkedin, CheckCircle, AlertCircle, ExternalLink, FileDown, Copy, Loader2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Contact() {
  const { profile } = usePortfolio();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, submitted: false, error: null });

    // Utilisation du token sécurisé FormSubmit pour ne pas exposer l'adresse email en clair
    const tokenOrEmail = profile.contact.formSubmitToken || profile.contact.email;
    const endpoint = `https://formsubmit.co/ajax/${tokenOrEmail}`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Nouveau message de ${formData.name} depuis votre Portfolio`,
          _template: "table",
          _captcha: "false"
        }),
      });

      const data = await response.json();

      if (response.ok && (data.success === "true" || data.success === true)) {
        setStatus({ submitting: false, submitted: true, error: null });
        setFormData({ name: '', email: '', message: '' });
      } else {
        const errorMsg = data.message || "Erreur de transmission.";
        if (errorMsg.toLowerCase().includes("activate")) {
          throw new Error("Activation requise : cliquez sur le lien 'ACTIVATE FORM' reçu dans votre boîte Gmail pour autoriser l'envoi.");
        }
        throw new Error(errorMsg);
      }
    } catch (err) {
      console.error("Erreur lors de l'envoi :", err);
      setStatus({
        submitting: false,
        submitted: false,
        error: err.message || "Une erreur est survenue. Veuillez vérifier votre connexion ou m'écrire directement par email.",
      });
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
            Échange & Opportunités
          </h2>
          <p className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Me Contacter
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Une question, une proposition de stage ou un projet ? Je suis à votre écoute.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Informations et Coordonnées Directes */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 rounded-2xl bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border shadow-sm">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">
                Coordonnées Directes
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">
                Vous pouvez me joindre directement par email ou sur mes réseaux professionnels.
              </p>

              <div className="space-y-4">
                {/* Email direct avec bouton de copie */}
                <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/40 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[11px] text-gray-400">Email professionnel</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                        {profile.contact.email}
                      </p>
                    </div>
                  </div>
                  
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Copier l'adresse email"
                    className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-white dark:hover:bg-gray-800 transition-colors shrink-0"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                {copied && (
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium px-1">
                    ✓ Adresse email copiée dans le presse-papier !
                  </p>
                )}

                {/* GitHub */}
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-blue-500/50 bg-gray-50/50 dark:bg-gray-800/40 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gray-900 text-white dark:bg-gray-700">
                      <Github className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        Profil GitHub
                      </p>
                      <p className="text-xs text-gray-400">
                        Consulter mes dépôts de code
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
                </a>

                {/* LinkedIn */}
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-blue-500/50 bg-gray-50/50 dark:bg-gray-800/40 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-600 text-white">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        Profil LinkedIn
                      </p>
                      <p className="text-xs text-gray-400">
                        Réseau et parcours professionnel
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
                </a>

                {/* CV Téléchargeable */}
                <a
                  href={profile.contact.cvPath}
                  download="CV_Abdoul_Fatao_Savadogo.pdf"
                  className="flex items-center justify-between p-3.5 rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/20 hover:bg-blue-100/50 dark:hover:bg-blue-950/40 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-600 text-white">
                      <FileDown className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        Curriculum Vitae
                      </p>
                      <p className="text-xs text-blue-600 dark:text-blue-400">
                        Télécharger en format PDF
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded bg-blue-100 dark:bg-blue-900/40">
                    PDF
                  </span>
                </a>
              </div>
            </div>

          </div>

          {/* Formulaire d'envoi direct de message */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border shadow-sm">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">
                Envoyer un message directement
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">
                Remplissez ce formulaire : votre message me sera transmis directement par email.
              </p>

              {/* Message de succès */}
              {status.submitted && (
                <div className="p-4 rounded-xl mb-6 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 flex items-center gap-3 text-xs animate-in fade-in duration-200">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <span className="font-bold">Message envoyé avec succès !</span>
                    <p className="text-emerald-700 dark:text-emerald-300 mt-0.5">
                      Merci pour votre message, je vous répondrai dans les meilleurs délais.
                    </p>
                  </div>
                </div>
              )}

              {/* Message d'erreur */}
              {status.error && (
                <div className="p-4 rounded-xl mb-6 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 flex items-center gap-3 text-xs">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  <span>{status.error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Votre nom complet
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ex: Jean Dupont"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/80 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Votre adresse email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="nom@exemple.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/80 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Votre message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Détaillez ici l'objet de votre prise de contact..."
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/80 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status.submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition-all shadow-md active:scale-[0.99]"
                >
                  {status.submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmission en cours...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Envoyer mon message</span>
                    </>
                  )}
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
