import { MenuItem, ViewType, Campaign, Plot, StatData } from './types';
import { LayoutGrid, Grid2X2, Activity, FilePieChart, Settings, Users, Bug, Sprout, ClipboardList, ShieldAlert, Map } from 'lucide-react';

export const APP_TITLE = "Département des Eaux et Forêts";
export const APP_SUBTITLE = "Centre National de Gestion des Risques Climatiques Forestiers";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'net8x8',
    label: 'Réseau 8x8',
    icon: 'Grid',
    children: [
      { id: 'campagne8x8', label: 'Campagne', viewType: ViewType.TABLE },
      { id: 'placette8x8', label: 'Fiches Placettes', viewType: ViewType.TABLE },
      { id: 'notation8x8', label: 'Fiches Notation', viewType: ViewType.TABLE },
    ]
  },
  {
    id: 'net4x4',
    label: 'Réseau 4x4',
    icon: 'Grid2X2',
    children: [
      { id: 'campagne4x4', label: 'Campagne', viewType: ViewType.TABLE },
      { id: 'placette4x4', label: 'Fiches Placettes', viewType: ViewType.TABLE },
      { id: 'notation4x4', label: 'Fiches Notation', viewType: ViewType.TABLE },
    ]
  },
  {
    id: 'veille',
    label: 'Veille Sanitaire',
    icon: 'Activity',
    children: [
      { id: 'veille_cours', label: 'Veille (En cours)', viewType: ViewType.TABLE },
      { id: 'veille_valider', label: 'Veille (A valider)', viewType: ViewType.TABLE },
      { id: 'traitement', label: 'Traitements', viewType: ViewType.TABLE },
      { id: 'especes', label: 'Espèces de quarantaine', viewType: ViewType.TABLE },
    ]
  },
  {
    id: 'rapports',
    label: 'Rapports & Stats',
    icon: 'FileText',
    children: [
      { id: 'rap_sys', label: 'Réseau Systématique', viewType: ViewType.DASHBOARD },
      { id: 'rap_veille', label: 'Réseau de Veille', viewType: ViewType.DASHBOARD },
    ]
  },
  {
    id: 'gestion',
    label: 'Gestion',
    icon: 'Settings',
    children: [
      { id: 'users', label: 'Utilisateurs', viewType: ViewType.TABLE },
      { id: 'params', label: 'Paramètres', viewType: ViewType.FORM },
    ]
  }
];

// --- DATASETS REALISTES ET COMPLETS ---

export const MOCK_CAMPAIGNS: Campaign[] = [
  { id: '1', year: 2025, startDate: '01/01/2025', endDate: '31/12/2025', status: 'Active' },
  { id: '2', year: 2024, startDate: '01/01/2024', endDate: '31/12/2024', status: 'Clôturé' },
];

// Attributs: N° Placette, DREFLCD, DPEFLCD, Secteur, Parcelle, Forêt, Canton, Périmètre, Commune, X, Y, Zone
export const MOCK_PLACETTES_DATA = [
  { id: 'P1', num: '888', dreflcd: 'RIF', dpeflcd: 'CHEFCHAOUEN', secteur: 'BAB TAZA', parcelle: '12-A', foret: 'TALASSEMTANE', canton: 'Bouhachem', perimetre: 'P-12', commune: 'Bab Taza', x: '450230', y: '510200', zone: '1' },
  { id: 'P2', num: '889', dreflcd: 'RIF', dpeflcd: 'TETOUAN', secteur: 'BENI HASSAN', parcelle: '04-B', foret: 'BOJIBAR', canton: 'Ouad Lau', perimetre: 'P-08', commune: 'Tetouan', x: '452100', y: '512400', zone: '1' },
  { id: 'P3', num: '902', dreflcd: 'MOYEN ATLAS', dpeflcd: 'IFRANE', secteur: 'AZROU', parcelle: '22-C', foret: 'CEDRAIE', canton: 'Michlifen', perimetre: 'P-45', commune: 'Azrou', x: '520100', y: '320150', zone: '2' },
  { id: 'P4', num: '905', dreflcd: 'HAUT ATLAS', dpeflcd: 'MARRAKECH', secteur: 'OURIKA', parcelle: '10-A', foret: 'TOUBKAL', canton: 'Asni', perimetre: 'P-30', commune: 'Asni', x: '410200', y: '201200', zone: '2' },
  { id: 'P5', num: '910', dreflcd: 'ORIENTAL', dpeflcd: 'BERKANE', secteur: 'TAFOGHALT', parcelle: '05-B', foret: 'BENI SNASSEN', canton: 'Zegzel', perimetre: 'P-02', commune: 'Berkane', x: '650300', y: '410500', zone: '1' },
];

// Attributs: Placette, Code, Année, Observateur, Date, Statut, Ravageur...
export const MOCK_NOTATIONS_DATA = [
  { id: 'N1', placette: '888', code: '9002', annee: '2025', observateur: 'HAMIDI', date: '09/07/2025', statut: '2', defol: '15%', mortalite: 'Néant', ravageur: 'Lymantria Dispar' },
  { id: 'N2', placette: '889', code: '9005', annee: '2025', observateur: 'MERROUAL', date: '08/07/2025', statut: '2', defol: '0%', mortalite: 'Néant', ravageur: 'Aucun' },
  { id: 'N3', placette: '902', code: '9120', annee: '2025', observateur: 'FYAD', date: '12/07/2025', statut: '1', defol: '45%', mortalite: 'Branches', ravageur: 'Processionnaire' },
];

// Attributs: Année, Numéro, Date, Commune, Secteur, Forêt, Parcelle, Nature attaque
export const MOCK_VEILLE_DATA = [
  { id: 'V1', annee: '2025', numero: 'VS-001', date: '10/07/2025', commune: 'Tadla-Azilal', secteur: 'Ait Mhamed', foret: 'Tamga', parcelle: 'P12', nature: 'Dépérissement' },
  { id: 'V2', annee: '2025', numero: 'VS-002', date: '11/07/2025', commune: 'Rabat-Sale', secteur: 'Maamora', foret: 'Maamora', parcelle: 'A-203', nature: 'Scolyte' },
  { id: 'V3', annee: '2025', numero: 'VS-003', date: '12/07/2025', commune: 'Chefchaouen', secteur: 'Bab Berred', foret: 'Talassemtane', parcelle: 'B-10', nature: 'Processionnaire' },
];

// Attributs: Numéro, Nature attaque, Province, Commune, Superficie, Essence
export const MOCK_TRAITEMENT_DATA = [
  { id: 'T1', num: 'TR-25-01', type_traitement: 'Phyto-traitement', nature: 'Processionnaire du Pin', province: 'KENITRA', commune: 'SIDI TAIBI', secteur: 'Nord', superf_sig: '50 ha', superf_traite: '50 ha', essence: 'Pin maritime' },
  { id: 'T2', num: 'TR-25-02', type_traitement: 'Sylvo-traitement', nature: 'Lymantria Dispar', province: 'IFRANE', commune: 'AZROU', secteur: 'Sud', superf_sig: '120 ha', superf_traite: '100 ha', essence: 'Cèdre de l\'Atlas' },
];

// Attributs: Nom, Login, DREFLCD, Email, Tel, Date création, Actif
export const MOCK_USERS_DATA = [
  { id: 'U1', nom: 'MERROUAL Amine', login: 'admin', dreflcd: 'RABAT-SALE-KENITRA', email: 'admin@eauxforets.gov.ma', tel: '0661000000', date_crea: '01/01/2023', actif: true, role: 'Administrateur' },
  { id: 'U2', nom: 'HAMIDI Karim', login: 'khamidi', dreflcd: 'FES-MEKNES', email: 'k.hamidi@eauxforets.gov.ma', tel: '0661111111', date_crea: '15/03/2024', actif: true, role: 'Observateur' },
  { id: 'U3', nom: 'FYAD Sara', login: 'sfyad', dreflcd: 'TANGER-TETOUAN-AL HOCEIMA', email: 's.fyad@eauxforets.gov.ma', tel: '0661222222', date_crea: '20/05/2024', actif: true, role: 'Validateur' },
];

export const MOCK_STATS_REGION: StatData[] = [
  { name: 'Rabat-Salé', value1: 40, value2: 24 },
  { name: 'Nord-Est', value1: 30, value2: 13 },
  { name: 'Haut-Atlas', value1: 20, value2: 58 },
  { name: 'Centre', value1: 27, value2: 39 },
  { name: 'Oriental', value1: 18, value2: 48 },
  { name: 'Rif', value1: 23, value2: 38 },
  { name: 'Sud-Ouest', value1: 34, value2: 43 },
];