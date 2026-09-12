import React, { createContext, useContext, useState, useEffect } from 'react';
import { profileData as initialProfile } from '../data/profile';
import { skillsData as initialSkills } from '../data/skills';
import { projectsData as initialProjects } from '../data/projects';

const PortfolioContext = createContext(null);

const STORAGE_KEY = 'afs_portfolio_custom_data_v1';
const PASS_KEY = 'afs_admin_password_v1';
const DEFAULT_PASSWORD = 'admin'; // Mot de passe initial que l'utilisateur peut changer

export function PortfolioProvider({ children }) {
  // Données du portfolio (profil, compétences, projets)
  const [data, setData] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          return {
            profile: { ...initialProfile, ...parsed.profile },
            skills: parsed.skills || initialSkills,
            projects: parsed.projects || initialProjects,
          };
        }
      } catch (err) {
        console.error("Erreur lors de la lecture du stockage local :", err);
      }
    }
    return {
      profile: initialProfile,
      skills: initialSkills,
      projects: initialProjects,
    };
  });

  // Mot de passe administrateur
  const [adminPassword, setAdminPassword] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(PASS_KEY) || DEFAULT_PASSWORD;
    }
    return DEFAULT_PASSWORD;
  });

  // État de connexion admin de la session actuelle
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('afs_admin_logged') === 'true';
    }
    return false;
  });

  // Sauvegarde automatique des données
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.error("Erreur sauvegarde données :", err);
    }
  }, [data]);

  // Fonction de connexion
  const login = (inputPassword) => {
    if (inputPassword === adminPassword) {
      setIsAdminAuthenticated(true);
      sessionStorage.setItem('afs_admin_logged', 'true');
      return true;
    }
    return false;
  };

  // Fonction de déconnexion
  const logout = () => {
    setIsAdminAuthenticated(false);
    sessionStorage.removeItem('afs_admin_logged');
  };

  // Modifier le mot de passe admin
  const changePassword = (currentPass, newPass) => {
    if (currentPass !== adminPassword) {
      return { success: false, message: "Le mot de passe actuel est incorrect." };
    }
    if (!newPass || newPass.trim().length < 3) {
      return { success: false, message: "Le nouveau mot de passe doit comporter au moins 3 caractères." };
    }
    const cleanPass = newPass.trim();
    setAdminPassword(cleanPass);
    localStorage.setItem(PASS_KEY, cleanPass);
    return { success: true, message: "Mot de passe modifié avec succès !" };
  };

  // Mettre à jour les informations du profil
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
        }
      }
    }));
  };

  // Mettre à jour la photo
  const updatePhoto = (photoDataUrl) => {
    setData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        photo: {
          ...prev.profile.photo,
          src: photoDataUrl,
        }
      }
    }));
  };

  // Ajouter une compétence
  const addSkill = (categoryId, skill) => {
    setData((prev) => {
      const updatedSkills = prev.skills.map((cat) => {
        if (cat.id === categoryId || cat.category.toLowerCase() === categoryId.toLowerCase()) {
          return {
            ...cat,
            items: [...cat.items, skill],
          };
        }
        return cat;
      });
      return { ...prev, skills: updatedSkills };
    });
  };

  // Supprimer une compétence
  const removeSkill = (categoryId, skillName) => {
    setData((prev) => {
      const updatedSkills = prev.skills.map((cat) => {
        if (cat.id === categoryId || cat.category.toLowerCase() === categoryId.toLowerCase()) {
          return {
            ...cat,
            items: cat.items.filter((item) => item.name !== skillName),
          };
        }
        return cat;
      });
      return { ...prev, skills: updatedSkills };
    });
  };

  // Ajouter un projet
  const addProject = (project) => {
    setData((prev) => ({
      ...prev,
      projects: [
        {
          ...project,
          id: project.id || `proj-${Date.now()}`,
        },
        ...prev.projects,
      ]
    }));
  };

  // Supprimer un projet
  const removeProject = (projectId) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== projectId),
    }));
  };

  // Réinitialiser les données aux valeurs par défaut
  const resetToDefaults = () => {
    localStorage.removeItem(STORAGE_KEY);
    setData({
      profile: initialProfile,
      skills: initialSkills,
      projects: initialProjects,
    });
  };

  // Exporter les données
  const exportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "portfolio_data.json");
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
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
}
