import React, { createContext, useContext, useState, useEffect } from 'react';
import { profileData as initialProfile } from '../data/profile';
import { skillsData as initialSkills } from '../data/skills';
import { projectsData as initialProjects } from '../data/projects';

const PortfolioContext = createContext(null);

const OLD_STORAGE_KEY = 'afs_portfolio_custom_data_v3';
const STORAGE_KEY = 'afs_portfolio_custom_data_v4';
const PASS_KEY = 'afs_admin_password_v1';
const DEFAULT_PASSWORD = 'admin';

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedV2 = localStorage.getItem(STORAGE_KEY);
        if (savedV2) {
          const parsed = JSON.parse(savedV2);
          return {
            profile: {
              ...initialProfile,
              ...(parsed.profile || {}),
              about: { ...initialProfile.about, ...(parsed.profile?.about || {}) },
              contact: { ...initialProfile.contact, ...(parsed.profile?.contact || {}) },
              photo: { ...initialProfile.photo, ...(parsed.profile?.photo || {}) },
              experiences: parsed.profile?.experiences || initialProfile.experiences,
              education: parsed.profile?.education || initialProfile.education,
              languages: parsed.profile?.languages || initialProfile.languages,
            },
            skills: parsed.skills || initialSkills,
            projects: parsed.projects || initialProjects,
          };
        }

        const savedV1 = localStorage.getItem(OLD_STORAGE_KEY);
        if (savedV1) {
          const parsedV1 = JSON.parse(savedV1);
          const customPhotoSrc = parsedV1?.profile?.photo?.src;
          const keepPhoto =
            typeof customPhotoSrc === 'string' && customPhotoSrc.startsWith('data:image/');
          return {
            profile: {
              ...initialProfile,
              photo: keepPhoto
                ? { ...initialProfile.photo, src: customPhotoSrc }
                : initialProfile.photo,
            },
            skills: initialSkills,
            projects: initialProjects,
          };
        }
      } catch (err) {
        console.error('Erreur lecture localStorage :', err);
      }
    }
    return {
      profile: initialProfile,
      skills: initialSkills,
      projects: initialProjects,
    };
  });

  const [adminPassword, setAdminPassword] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(PASS_KEY) || DEFAULT_PASSWORD;
    }
    return DEFAULT_PASSWORD;
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('afs_admin_logged') === 'true';
    }
    return false;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.error('Erreur sauvegarde localStorage :', err);
    }
  }, [data]);

  const login = (inputPassword) => {
    if (inputPassword === adminPassword) {
      setIsAdminAuthenticated(true);
      sessionStorage.setItem('afs_admin_logged', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdminAuthenticated(false);
    sessionStorage.removeItem('afs_admin_logged');
  };

  const changePassword = (currentPass, newPass) => {
    if (currentPass !== adminPassword) {
      return { success: false, message: 'Le mot de passe actuel est incorrect.' };
    }
    if (!newPass || newPass.trim().length < 3) {
      return {
        success: false,
        message: 'Le nouveau mot de passe doit comporter au moins 3 caractères.',
      };
    }
    const cleanPass = newPass.trim();
    setAdminPassword(cleanPass);
    localStorage.setItem(PASS_KEY, cleanPass);
    return { success: true, message: 'Mot de passe modifié.' };
  };

  const updateProfile = (newFields) => {
    setData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...newFields,
        contact: {
          ...prev.profile.contact,
          ...(newFields.contact || {}),
        },
        photo: {
          ...prev.profile.photo,
          ...(newFields.photo || {}),
        },
      },
    }));
  };

  const updatePhoto = (photoDataUrl) => {
    const nextData = {
      ...data,
      profile: {
        ...data.profile,
        photo: {
          ...data.profile.photo,
          src: photoDataUrl,
        },
      },
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
      setData(nextData);
      return { success: true };
    } catch {
      return {
        success: false,
        message:
          'Stockage du navigateur saturé. Choisissez une image plus légère ou réinitialisez les données.',
      };
    }
  };

  const resetPhoto = () => {
    setData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        photo: { ...initialProfile.photo },
      },
    }));
  };

  const addSkill = (categoryId, skill) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.map((cat) =>
        cat.id === categoryId || cat.category.toLowerCase() === categoryId.toLowerCase()
          ? { ...cat, items: [...cat.items, skill] }
          : cat
      ),
    }));
  };

  const removeSkill = (categoryId, skillName) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.map((cat) =>
        cat.id === categoryId || cat.category.toLowerCase() === categoryId.toLowerCase()
          ? { ...cat, items: cat.items.filter((item) => item.name !== skillName) }
          : cat
      ),
    }));
  };

  const addProject = (project) => {
    setData((prev) => ({
      ...prev,
      projects: [{ ...project, id: project.id || `proj-${Date.now()}` }, ...prev.projects],
    }));
  };

  const removeProject = (projectId) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== projectId),
    }));
  };

  const resetToDefaults = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(OLD_STORAGE_KEY);
    setData({
      profile: initialProfile,
      skills: initialSkills,
      projects: initialProjects,
    });
  };

  const exportData = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'portfolio_data.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <PortfolioContext.Provider
      value={{
        profile: data.profile,
        skills: data.skills,
        projects: data.projects,
        isAdminAuthenticated,
        login,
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
        exportData,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
