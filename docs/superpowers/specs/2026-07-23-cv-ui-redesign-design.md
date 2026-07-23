# CV Application - Redesign UI/UX

## Overview

Redesign complet de l'interface utilisateur de l'application CV avec un thème cyberpunk créatif, des animations dynamiques et une mise en page sidebar + contenu.

## Design Choices

### Theme: Cyberpunk Épuré

- Fond sombre avec accents néon
- Effets de glow subtils sur les bordures
- Contraste fort entre éléments

### Layout: Sidebar + Contenu

- Sidebar fixe à gauche (250px) pour la navigation
- Zone contenu principal à droite avec onglets édition/apercçu
- Responsive: sidebar → menu hamburger sur mobile

### Animations: Dynamiques

- Scale au hover pour boutons et cartes
- Transitions slide/fade pour les sections
- Staggered entrance pour les formulaires
- Spring physics pour la navigation active

### Typographie: Inter

- Police Google Fonts Inter
- Hiérarchie claire: titres bold, corps regular, labels medium

---

## Color Palette

```
Background principal : #0a0a0a (quasi-noir)
Background sidebar : #111111 (gris très sombre)
Background cartes : #1a1a1a (gris sombre)

Accent primaire : #00f5ff (cyan néon)
Accent secondaire : #ff00ff (magenta)
Accent tertiaire : #8b5cf6 (violet)

Texte principal : #ffffff (blanc pur)
Texte secondaire : #a0a0a0 (gris clair)
Texte muted : #606060 (gris moyen)

Borders : #2a2a2a (gris foncé)
Border active : #00f5ff (cyan néon)

Glow effect : 0 0 10px rgba(0, 245, 255, 0.3)
```

## Typography

```
Font family: Inter (Google Fonts)
h1: 2rem, 700 (bold), #ffffff
h2: 1.5rem, 600 (semibold), #ffffff
body: 1rem, 400 (regular), #ffffff
small: 0.875rem, 400 (regular), #a0a0a0
labels: 0.875rem, 500 (medium), #606060
```

---

## Layout Structure

### App Layout

```
┌─────────────────────────────────────────────────┐
│                  Sidebar (250px)                │
│  ┌───────────────────────────────────────────┐  │
│  │           Logo / Titre "CV Builder"       │  │
│  │                                           │  │
│  │  ┌─────────────────────────────────────┐  │  │
│  │  │  ● General                          │  │  │
│  │  │  ○ Practical Experience             │  │  │
│  │  │  ○ Education                        │  │  │
│  │  └─────────────────────────────────────┘  │  │
│  │                                           │  │
│  │           ─────────────────               │  │
│  │                                           │  │
│  │  ┌─────────────────────────────────────┐  │  │
│  │  │      📄 Aperçu CV                   │  │  │
│  │  └─────────────────────────────────────┘  │  │
│  │                                           │  │
│  │  ┌─────────────────────────────────────┐  │  │
│  │  │      📥 Export PDF                   │  │  │
│  │  └─────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────┘  │
├─────────────────────────────────────────────────┤
│                                                 │
│              Zone contenu principal              │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │     Titre section (ex: "General")       │   │
│  │                                         │   │
│  │  ┌─────────────────────────────────┐   │   │
│  │  │  Formulaire de saisie           │   │   │
│  │  │  OU                            │   │   │
│  │  │  Aperçu de la section          │   │   │
│  │  └─────────────────────────────────┘   │   │
│  │                                         │   │
│  │           [Bouton toggle]               │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
└─────────────────────────────────────────────────┘
```

### Comportement

- Sidebar: Fixe à gauche, ne scrolle pas
- Contenu principal: Scrolle verticalement si nécessaire
- Navigation: Clic sur un élément → affiche la section correspondante
- Toggle edit/preview: Bouton dans la zone contenu pour basculer entre formulaire et aperçu
- Responsive: Sur mobile, la sidebar devient un menu hamburger en haut

---

## Component Design

### Inputs / Champs de formulaire

```
┌─────────────────────────────────────┐
│ Label (gris moyen, 0.875rem)        │
│ ┌─────────────────────────────────┐ │
│ │ Placeholder text...             │ │
│ └─────────────────────────────────┘ │
│                                     │
│ Border: 1px solid #2a2a2a           │
│ Focus: border #00f5ff + glow        │
│ Background: #1a1a1a                 │
│ Radius: 8px                         │
│ Padding: 12px                       │
└─────────────────────────────────────┘
```

### Boutons

```
┌─────────────────────────────────────┐
│        Button Label                 │
└─────────────────────────────────────┘

Background: #00f5ff (cyan)
Text: #0a0a0a (noir)
Radius: 8px
Padding: 12px 24px
Hover: scale(1.02) + glow intensifié
Active: scale(0.98)
```

### Cartes / Sections

```
┌─────────────────────────────────────┐
│                                     │
│  Contenu de la section              │
│                                     │
└─────────────────────────────────────┘

Background: #1a1a1a
Border: 1px solid #2a2a2a
Radius: 12px
Padding: 24px
Hover: border #00f5ff (subtil)
```

### Navigation sidebar

```
┌─────────────────────────────────────┐
│  ● General                          │
└─────────────────────────────────────┘

Item actif: 
  - Background: rgba(0, 245, 255, 0.1)
  - Border-left: 3px solid #00f5ff
  - Text: #00f5ff

Item inactif:
  - Background: transparent
  - Border-left: 3px solid transparent
  - Text: #a0a0a0

Hover: background rgba(255, 255, 255, 0.05)
```

### Icônes

- Library: Lucide React (déjà installé)
- Taille: 20px par défaut
- Couleur: hérite du texte ou #00f5ff pour les accents

---

## Animations Framer Motion

### Transitions de page / sections

```typescript
// Entrée de section
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.4, ease: "easeOut" }}

// Sortie de section
exit={{ opacity: 0, y: -20 }}
```

### Hover effects

```typescript
// Boutons
whileHover={{ scale: 1.02 }}
whileTap={{ scale: 0.98 }}

// Cartes
whileHover={{ scale: 1.01, borderColor: "#00f5ff" }}

// Items sidebar
whileHover={{ x: 4 }}
whileTap={{ scale: 0.98 }}
```

### Animations d'entrée

```typescript
// Staggered entrance pour les formulaires
container: {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

item: {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}
```

### Toggle edit/preview

```typescript
// Switch entre formulaire et aperçu
initial={{ opacity: 0, rotateX: -10 }}
animate={{ opacity: 1, rotateX: 0 }}
transition={{ duration: 0.3 }}
```

### Navigation sidebar

```typescript
// Indicateur actif
layoutId: "activeTab"
transition={{ type: "spring", stiffness: 500, damping: 30 }}
```

---

## Data Flow

### State global (App.tsx)

```typescript
const [activeSection, setActiveSection] = useState("general");
const [isEditMode, setIsEditMode] = useState(true);
const [generalInfo, setGeneralInfo] = useState<GeneralInformation>({...});
const [practicalExperiences, setPracticalExperiences] = useState<PracticalInformation[]>([...]);
const [educationalEntries, setEducationalEntries] = useState<EducationalInformation[]>([...]);
```

### Props flow

```
App
├── Sidebar (activeSection, setActiveSection)
└── MainContent
    ├── SectionHeader (title, isEditMode, setIsEditMode)
    └── ContentArea
        ├── EditMode (formulaire selon activeSection)
        │   ├── GeneralForm (generalInfo, setGeneralInfo)
        │   ├── PracticalForm (practicalExperiences, setPracticalExperiences)
        │   └── EducationalForm (educationalEntries, setEducationalEntries)
        └── PreviewMode (aperçu selon activeSection)
            ├── GeneralPreview (generalInfo)
            ├── PracticalPreview (practicalExperiences)
            └── EducationalPreview (educationalEntries)
```

### Persistance

- Local Storage: Sauvegarde automatique à chaque modification
- Export PDF: Future fonctionnalité (pas dans ce scope)

---

## File Structure

```
src/
├── types.ts                    # Types existants
├── colors.ts                   # Palette de couleurs
├── App.tsx                     # Layout principal + state
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx         # Navigation latérale
│   │   └── MainContent.tsx     # Zone contenu principale
│   ├── navigation/
│   │   └── NavItem.tsx         # Élément de navigation
│   ├── forms/
│   │   ├── GeneralForm.tsx     # Formulaire info générales
│   │   ├── PracticalForm.tsx   # Formulaire expériences
│   │   └── EducationalForm.tsx # Formulaire formation
│   ├── preview/
│   │   ├── GeneralPreview.tsx  # Aperçu info générales
│   │   ├── PracticalPreview.tsx # Aperçu expériences
│   │   └── EducationalPreview.tsx # Aperçu formation
│   └── ui/
│       ├── Input.tsx           # Champ de formulaire
│       ├── Button.tsx          # Bouton
│       ├── Card.tsx            # Carte conteneur
│       └── SectionHeader.tsx   # En-tête de section
└── index.css                   # Styles globaux + Inter font
```
