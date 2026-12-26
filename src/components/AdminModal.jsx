import React, { useState, useRef } from 'react';
import { 
  X, Camera, Plus, Trash2, Save, Download, RotateCcw, 
  User, Code, FolderGit2, Check, AlertCircle, Lock, LogOut, Loader2 
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { processUploadedPhoto } from '../utils/imageUpload';

export default function AdminModal({ isOpen, onClose }) {
  const { 
    profile, 
    skills, 
    projects, 
    logout,
    changePassword,
    updateProfile, 
    updatePhoto, 
    resetPhoto,
    addSkill, 
    removeSkill, 
    addProject, 
    removeProject, 
    resetToDefaults, 
    exportData 
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState('profile');
  const [feedback, setFeedback] = useState(null);
  const [photoProcessing, setPhotoProcessing] = useState(null);
  
  // Formulaire Profil
  const [profileForm, setProfileForm] = useState({
    name: profile.name,
    role: profile.role,
    headline: profile.headline,
    email: profile.contact.email,
    github: profile.contact.github,
    linkedin: profile.contact.linkedin,
  });

  // Formulaire Compétence
  const [skillForm, setSkillForm] = useState({
    categoryId: 'frontend',
    name: '',
    description: '',
  });

  // Formulaire Projet
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    technologies: '',
    githubUrl: '',
    demoUrl: '',
  });

  // Formulaire Mot de passe
  const [passForm, setPassForm] = useState({
    currentPass: '',
    newPass: '',
    confirmPass: '',
  });

  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const showFeedback = (msg, isError = false) => {
    setFeedback({ msg, isError });
    setTimeout(() => setFeedback(null), 3500);
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setPhotoProcessing('Préparation de la photo...');
      const dataUrl = await processUploadedPhoto(file, (msg) => setPhotoProcessing(msg));
      const result = updatePhoto(dataUrl);
      if (result && result.success === false) {
        showFeedback(result.message, true);
        return;
      }
      showFeedback('Photo de profil mise à jour.');
    } catch (err) {
      console.error('Erreur import photo :', err);
      showFeedback(
        err?.message ||
          "Impossible de lire cette photo. Essayez un fichier JPG, PNG, WebP ou HEIC.",
        true
      );
    } finally {
      setPhotoProcessing(null);
      if (e.target) e.target.value = '';
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      name: profileForm.name,
      role: profileForm.role,
      headline: profileForm.headline,
      contact: {
        email: profileForm.email,
        github: profileForm.github,
        linkedin: profileForm.linkedin,
      }
    });
    showFeedback("Informations du profil enregistrées !");
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!skillForm.name.trim()) return;

    addSkill(skillForm.categoryId, {
      name: skillForm.name.trim(),
      description: skillForm.description.trim() || undefined,
    });

    setSkillForm({ ...skillForm, name: '', description: '' });
    showFeedback("Compétence ajoutée au portfolio !");
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!projectForm.title.trim() || !projectForm.description.trim()) return;

    const techArray = projectForm.technologies
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    addProject({
      title: projectForm.title.trim(),
      description: projectForm.description.trim(),
      technologies: techArray,
      githubUrl: projectForm.githubUrl.trim(),
      demoUrl: projectForm.demoUrl.trim(),
    });

    setProjectForm({
      title: '',
      description: '',
      technologies: '',
      githubUrl: '',
      demoUrl: '',
    });
    showFeedback("Projet ajouté à votre portfolio !");
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (passForm.newPass !== passForm.confirmPass) {
      showFeedback("Les nouveaux mots de passe ne correspondent pas.", true);
      return;
    }

    const res = changePassword(passForm.currentPass, passForm.newPass);
    if (res.success) {
      setPassForm({ currentPass: '', newPass: '', confirmPass: '' });
      showFeedback(res.message);
    } else {
      showFeedback(res.message, true);
    }
  };

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-gray-900 w-full max-w-3xl rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* En-tête */}
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between bg-gray-50/60 dark:bg-gray-800/50">
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white">
              Administration du portfolio
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Modifications enregistrées dans ce navigateur.
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLogout}
              title="Verrouiller et se déconnecter"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-950/70 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Verrouiller</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Feedback message */}
        {feedback && (
          <div className={`mx-6 mt-4 p-3 rounded-xl border text-xs flex items-center gap-2 ${
            feedback.isError
              ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
              : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
          }`}>
            {feedback.isError ? (
              <AlertCircle className="w-4 h-4 shrink-0" />
            ) : (
              <Check className="w-4 h-4 shrink-0" />
            )}
            <span>{feedback.msg}</span>
          </div>
        )}

        {/* Onglets */}
        <div className="flex border-b border-gray-200 dark:border-gray-800 px-6 pt-2 bg-gray-50/30 dark:bg-gray-900 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`pb-3 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 whitespace-nowrap transition-all ${
              activeTab === 'profile'
                ? 'border-[#2A82C9] text-[#56B4F5]'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Photo & Profil</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('skills')}
            className={`pb-3 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 whitespace-nowrap transition-all ${
              activeTab === 'skills'
                ? 'border-[#2A82C9] text-[#56B4F5]'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <Code className="w-4 h-4" />
            <span>Compétences</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('projects')}
            className={`pb-3 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 whitespace-nowrap transition-all ${
              activeTab === 'projects'
                ? 'border-[#2A82C9] text-[#56B4F5]'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <FolderGit2 className="w-4 h-4" />
            <span>Projets</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('security')}
            className={`pb-3 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 whitespace-nowrap transition-all ${
              activeTab === 'security'
                ? 'border-[#2A82C9] text-[#56B4F5]'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Sécurité / Mot de passe</span>
          </button>
        </div>

        {/* Contenu de la modale */}
        <div className="p-6 overflow-y-auto flex-grow space-y-6">
          
          {/* ONGLET 1 : PROFIL & PHOTO */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30 flex flex-col sm:flex-row items-center gap-5">
                <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-blue-500/50 shrink-0 bg-gray-200 dark:bg-gray-700">
                  <img
                    src={profile.photo.src}
                    alt="Aperçu"
                    onError={(e) => { e.currentTarget.src = profile.photo.fallback; }}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="text-center sm:text-left space-y-2 flex-grow">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                    Votre Photo de Profil
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    Sélectionnez une photo depuis votre appareil (JPG, PNG, WebP, AVIF et photos iPhone HEIC/HEIF automatiquement converties).
                  </p>
                  
                  <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handlePhotoUpload}
                      accept="image/*,.heic,.heif,.HEIC,.HEIF"
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={Boolean(photoProcessing)}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#2A82C9] hover:bg-[#3898EC] disabled:opacity-60 transition-colors shadow-sm"
                    >
                      {photoProcessing ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>{photoProcessing}</span>
                        </>
                      ) : (
                        <>
                          <Camera className="w-3.5 h-3.5" />
                          <span>Choisir une photo</span>
                        </>
                      )}
                    </button>

                    {profile.photo?.src?.startsWith('data:image/') && (
                      <button
                        type="button"
                        onClick={() => {
                          resetPhoto();
                          showFeedback('Photo personnalisée retirée.');
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Retirer la photo</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      Rôle professionnel
                    </label>
                    <input
                      type="text"
                      value={profileForm.role}
                      onChange={(e) => setProfileForm({ ...profileForm, role: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Accroche professionnelle (Hero)
                  </label>
                  <textarea
                    rows={3}
                    value={profileForm.headline}
                    onChange={(e) => setProfileForm({ ...profileForm, headline: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      Email de contact
                    </label>
                    <input
                      type="email"
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      Lien GitHub
                    </label>
                    <input
                      type="url"
                      placeholder="https://github.com/..."
                      value={profileForm.github}
                      onChange={(e) => setProfileForm({ ...profileForm, github: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      Lien LinkedIn
                    </label>
                    <input
                      type="url"
                      placeholder="https://linkedin.com/in/..."
                      value={profileForm.linkedin}
                      onChange={(e) => setProfileForm({ ...profileForm, linkedin: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-sm"
                  >
                    <Save className="w-4 h-4" />
                    <span>Enregistrer mon profil</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* ONGLET 2 : COMPÉTENCES */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              <form onSubmit={handleAddSkill} className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Ajouter une nouvelle compétence
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Catégorie
                    </label>
                    <select
                      value={skillForm.categoryId}
                      onChange={(e) => setSkillForm({ ...skillForm, categoryId: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs text-gray-900 dark:text-white"
                    >
                      {skills.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Technologie / Outil
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: TypeScript, Docker..."
                      value={skillForm.name}
                      onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs text-gray-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Courte précision
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Création d'interfaces..."
                      value={skillForm.description}
                      onChange={(e) => setSkillForm({ ...skillForm, description: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs text-gray-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Ajouter à mon portfolio</span>
                  </button>
                </div>
              </form>

              <div className="space-y-4">
                <h4 className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase">
                  Vos compétences actuelles ({skills.reduce((acc, c) => acc + c.items.length, 0)})
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {skills.map((cat) => (
                    <div key={cat.id} className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800/40">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-xs text-gray-900 dark:text-white">
                          {cat.category}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 font-semibold">
                          {cat.items.length}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        {cat.items.length === 0 ? (
                          <p className="text-[11px] text-gray-400 italic">Aucune compétence pour le moment.</p>
                        ) : (
                          cat.items.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between p-1.5 rounded-lg bg-gray-50 dark:bg-gray-800/70 text-xs">
                              <span className="font-medium text-gray-800 dark:text-gray-200">
                                {item.name}
                              </span>
                              <button
                                type="button"
                                onClick={() => removeSkill(cat.id, item.name)}
                                title="Supprimer"
                                className="text-gray-400 hover:text-rose-500 p-1 rounded transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ONGLET 3 : PROJETS */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <form onSubmit={handleAddProject} className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Ajouter un projet réel
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Titre du projet
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: API Gestion de Stock"
                      value={projectForm.title}
                      onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs text-gray-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Technologies (séparées par des virgules)
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Java, Spring Boot, PostgreSQL"
                      value={projectForm.technologies}
                      onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs text-gray-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                    Courte description
                  </label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Description concise des objectifs et réalisations..."
                    value={projectForm.description}
                    onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs text-gray-900 dark:text-white resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Lien GitHub (optionnel)
                    </label>
                    <input
                      type="url"
                      placeholder="https://github.com/..."
                      value={projectForm.githubUrl}
                      onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs text-gray-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Lien Démo en ligne (optionnel)
                    </label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={projectForm.demoUrl}
                      onChange={(e) => setProjectForm({ ...projectForm, demoUrl: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs text-gray-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Publier ce projet</span>
                  </button>
                </div>
              </form>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase">
                  Projets affichés ({projects.length})
                </h4>

                {projects.length === 0 ? (
                  <p className="text-xs text-gray-500 italic">Aucun projet ajouté pour le moment.</p>
                ) : (
                  projects.map((proj) => (
                    <div key={proj.id} className="p-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800/40 flex items-center justify-between gap-4">
                      <div>
                        <h5 className="font-bold text-sm text-gray-900 dark:text-white">
                          {proj.title}
                        </h5>
                        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
                          {proj.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeProject(proj.id)}
                        className="text-gray-400 hover:text-rose-500 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ONGLET 4 : SÉCURITÉ / MOT DE PASSE */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl border border-blue-200 dark:border-blue-900/50 bg-blue-50/50 dark:bg-blue-950/20 text-xs text-blue-800 dark:text-blue-300 leading-relaxed">
                <p className="font-semibold mb-1">Protection de votre portfolio :</p>
                Ce mot de passe empêche quiconque d'autre de modifier votre photo, vos compétences ou vos coordonnées. Vous pouvez le changer ici à tout moment.
              </div>

              <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Mot de passe actuel
                  </label>
                  <input
                    type="password"
                    required
                    value={passForm.currentPass}
                    onChange={(e) => setPassForm({ ...passForm, currentPass: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Nouveau mot de passe
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="Au moins 3 caractères"
                    value={passForm.newPass}
                    onChange={(e) => setPassForm({ ...passForm, newPass: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Confirmer le nouveau mot de passe
                  </label>
                  <input
                    type="password"
                    required
                    value={passForm.confirmPass}
                    onChange={(e) => setPassForm({ ...passForm, confirmPass: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-sm"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Mettre à jour le mot de passe</span>
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>

        {/* Pied de page */}
        <div className="px-6 py-3 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={exportData}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-800 font-medium transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Exporter mes données (JSON)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (confirm("Réinitialiser toutes vos modifications et restaurer les données d'origine ?")) {
                  resetToDefaults();
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 font-medium transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Réinitialiser</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg font-semibold text-white bg-gray-900 dark:bg-gray-700 hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors"
          >
            Fermer
          </button>
        </div>

      </div>
    </div>
  );
}
