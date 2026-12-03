import completeMirrorImage1 from '../../images/retroviseur complet-BMW-X3-1.jpeg';
import completeMirrorImage2 from '../../images/retroviseur complet-BMW-X3-2.jpeg';
import heroImage from '../../images/car-lights-hero.svg';
import placeholderComplete from '../../images/placeholders/retroviseur complet.svg';
import placeholderGlass from '../../images/placeholders/Glass.svg';
import placeholderCover from '../../images/placeholders/Cover.svg';
import placeholderSingle from '../../images/placeholders/Signle.svg';

export const productPreviewImage = heroImage;

const completePreviewImages = [completeMirrorImage1, completeMirrorImage2];

export const unavailablePlaceholderImagesByKey = {
  COMPLETE: placeholderComplete,
  GLASS: placeholderGlass,
  MIRROR: placeholderComplete,
  COVER: placeholderCover,
  SINGLE: placeholderSingle,
};

export const defaultProductImagesByKey = {
  COMPLETE: completePreviewImages,
  GLASS: [placeholderGlass],
  MIRROR: [placeholderComplete],
  COVER: [placeholderCover],
  SINGLE: [placeholderSingle],
};

export const positions = ['Cote conducteur', 'Cote passager'];
export const completeTypeLabel = 'Bloc optique complet (ensemble pret a monter)';

export const featureCards = [
  { key: 'Feu de croisement', label: 'Croisement', feature: 'Eclairage de route quotidien', icon: 'lamp' },
  { key: 'Feu de route', label: 'Plein phare', feature: 'Longue portee', icon: 'lamp' },
  { key: 'Feu antibrouillard', label: 'Antibrouillard', feature: 'Visibilite par mauvais temps', icon: 'underlight' },
  { key: 'Clignotant', label: 'Clignotant', feature: 'Signalisation directionnelle', icon: 'lamp' },
  { key: 'Feu de jour', label: 'DRL', feature: 'Feu de jour LED', icon: 'lamp' },
  { key: 'Feu arriere', label: 'Feu arriere', feature: 'Position et freinage', icon: 'antiLight' },
  { key: 'Eclairage plaque', label: 'Plaque', feature: 'Eclairage de plaque', icon: 'underlight' },
  { key: 'Module LED', label: 'Module LED', feature: 'Module electronique', icon: 'controller' },
];

export const pieceSelectorCards = [
  { key: 'GLASS', label: 'GLASS', subtitle: 'Verre', icon: 'pieceGlass', pieceType: 'Glace de retroviseur uniquement' },
  { key: 'MIRROR', label: 'MIRROR', subtitle: 'Corps', icon: 'pieceMirror', pieceType: 'Support / Platine de fixation' },
  { key: 'COVER', label: 'COVER', subtitle: 'Coque', icon: 'pieceCover', pieceType: 'Coque / Cache exterieur uniquement' },
  { key: 'SINGLE', label: 'SINGLE', subtitle: 'Lumiere', icon: 'pieceSingle', pieceType: 'Clignotant integre seul' },
];

export const productCatalogCards = [
  { key: 'COMPLETE', label: 'Bloc optique complet', subtitle: 'Produit complet', icon: 'lamp', previewFocus: 'complete', imageSrc: heroImage },
  { ...pieceSelectorCards[0], previewFocus: 'glass' },
  { ...pieceSelectorCards[1], previewFocus: 'mirror' },
  { ...pieceSelectorCards[2], previewFocus: 'cover' },
  { ...pieceSelectorCards[3], previewFocus: 'single' },
];

export const pieceSuggestedOptionsByCategory = {
  GLASS: ['Heating', 'Anti-light', 'Blind spot'],
  MIRROR: ['ELECTRIC / MANUAL', 'FOLDING', 'Underlight', 'LAMP', 'CAMERA', 'Memory'],
  COVER: ['Noir', 'Blanc', 'Gris', 'Bleu', 'Rouge', 'Carbon', 'Batman'],
  SINGLE: ['DINAMIC', 'Blanc', 'Noir'],
};
