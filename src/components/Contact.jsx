import React, { useState } from 'react';
import { Check, Copy, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import MotionBlock from './MotionBlock';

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

    const tokenOrEmail = profile.contact.formSubmitToken || profile.contact.email;
    const endpoint = `https://formsubmit.co/ajax/${tokenOrEmail}`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Nouveau message de ${formData.name} depuis votre Portfolio`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json();

      if (response.ok && (data.success === 'true' || data.success === true)) {
        setStatus({ submitting: false, submitted: true, error: null });
        setFormData({ name: '', email: '', message: '' });
      } else {
        const errorMsg = data.message || 'Erreur de transmission.';
        if (errorMsg.toLowerCase().includes('activate')) {
          throw new Error(
            "Activation requise : cliquez sur le lien 'ACTIVATE FORM' reçu dans votre boîte Gmail pour autoriser l'envoi."
          );
        }
        throw new Error(errorMsg);
      }
    } catch (err) {
      setStatus({
        submitting: false,
        submitted: false,
        error:
          err.message ||
          "Une erreur est survenue. Veuillez vérifier votre connexion ou m'écrire directement par email.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#0A0F16] border-t border-[#56B4F5]/14"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <MotionBlock className="lg:col-span-5">
            <h2 className="font-display font-extrabold text-white tracking-[-0.025em] text-3xl sm:text-4xl lg:text-[2.7rem] leading-[1.08]">
              Discutons d&apos;un stage ou d&apos;une collaboration.
            </h2>
            <div className="w-20 h-[2px] bg-[#2A82C9] mt-4" />
            <p className="text-sm sm:text-base text-[#9DB3C9] mt-5 leading-relaxed">
              Disponible pour échanger par email, téléphone ou sur LinkedIn au sujet de projets web,
              réseaux ou cybersécurité.
            </p>

            <dl className="mt-10 divide-y divide-[#56B4F5]/16 border-t border-b border-[#56B4F5]/16 text-sm">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="overflow-hidden">
                  <dt className="text-xs uppercase tracking-wider text-[#7F9AB5] mb-0.5">Email</dt>
                  <dd className="font-medium text-white truncate">
                    <a
                      href={`mailto:${profile.contact.email}`}
                      className="hover:text-[#56B4F5] transition-colors"
                    >
                      {profile.contact.email}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copier l'adresse email"
                  className="px-3 py-1.5 rounded-md text-xs font-medium text-[#CBD6E2] border border-[#56B4F5]/30 hover:border-[#2A82C9] hover:text-white transition-colors inline-flex items-center gap-1.5 shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#56B4F5]" />
                      <span>Copié</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copier</span>
                    </>
                  )}
                </button>
              </div>

              {profile.contact.phone && (
                <div className="py-4">
                  <dt className="text-xs uppercase tracking-wider text-[#7F9AB5] mb-0.5">
                    Téléphone
                  </dt>
                  <dd className="font-medium text-white">
                    <a
                      href={`tel:${profile.contact.phone.replace(/\s+/g, '')}`}
                      className="hover:text-[#56B4F5] transition-colors"
                    >
                      {profile.contact.phone}
                    </a>
                  </dd>
                </div>
              )}

              {profile.contact.location && (
                <div className="py-4">
                  <dt className="text-xs uppercase tracking-wider text-[#7F9AB5] mb-0.5">
                    Localisation
                  </dt>
                  <dd className="font-medium text-white">
                    {profile.contact.location}, Burkina Faso
                  </dd>
                </div>
              )}

              <div className="py-4 flex flex-wrap items-center gap-6">
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white hover:text-[#56B4F5] underline underline-offset-4 decoration-[#56B4F5]/35 hover:decoration-[#56B4F5] transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white hover:text-[#56B4F5] underline underline-offset-4 decoration-[#56B4F5]/35 hover:decoration-[#56B4F5] transition-colors"
                >
                  GitHub
                </a>
                <a
                  href={profile.contact.cvPath}
                  download="CV_Abdoul_Fatao_Savadogo.pdf"
                  className="font-medium text-[#56B4F5] hover:text-white underline underline-offset-4 decoration-[#56B4F5]/55 hover:decoration-white transition-colors"
                >
                  Télécharger le CV (PDF)
                </a>
              </div>
            </dl>
          </MotionBlock>

          <MotionBlock delay={100} className="lg:col-span-7 lg:pl-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              {status.submitted && (
                <div className="p-4 rounded-md bg-[#11221B] border border-emerald-500/35 text-emerald-200 flex items-start gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <p>Merci, votre message a été envoyé. Je vous répondrai dès que possible.</p>
                </div>
              )}

              {status.error && (
                <div className="p-4 rounded-md bg-[#241517] border border-rose-500/35 text-rose-200 flex items-start gap-3 text-sm">
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <span>{status.error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-[#A9BACB] mb-2">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ex: Moussa Diallo"
                    className="w-full px-4 py-3 rounded-md bg-[#0F1824] border border-[#56B4F5]/22 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#2A82C9] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-[#A9BACB] mb-2">
                    Adresse email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="nom@entreprise.com"
                    className="w-full px-4 py-3 rounded-md bg-[#0F1824] border border-[#56B4F5]/22 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#2A82C9] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-medium text-[#A9BACB] mb-2">
                  Votre message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Décrivez votre besoin, le poste ou le projet concerné..."
                  className="w-full px-4 py-3 rounded-md bg-[#0F1824] border border-[#56B4F5]/22 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#2A82C9] transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={status.submitting}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md font-display font-semibold text-sm bg-[#2A82C9] text-white hover:bg-[#3898EC] active:scale-[0.98] disabled:opacity-60 transition-all w-full sm:w-auto"
              >
                {status.submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Envoi en cours...</span>
                  </>
                ) : (
                  <span>Envoyer le message</span>
                )}
              </button>
            </form>
          </MotionBlock>
        </div>
      </div>
    </section>
  );
}
