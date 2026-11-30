// Centralized portfolio configuration: theme colors, navigation, audio, and re-exports from personal-info & contact
export { PERSONAL_INFO } from './personal-info.js';
export { CONTACT_ITEMS as CONTACT_LINKS } from './contact.js';

export const THEME = {
  electricLime: '#D6FF35',
  deepBlack: '#10121B',
  warmOffWhite: '#F4F1E8',
  electricPurple: '#7047EB',
  paper: '#FFFFFF',
};

export const NAVIGATION = [
  { id: 'ep1', href: '#ep1', labelKey: 'nav.ep1' },
  { id: 'ep2', href: '#ep2', labelKey: 'nav.ep2' },
  { id: 'ep3', href: '#ep3', labelKey: 'nav.ep3' },
  { id: 'ep4', href: '#ep4', labelKey: 'nav.ep4' },
  { id: 'ep5', href: '#ep5', labelKey: 'nav.ep5' },
  { id: 'systems', href: '#systems', labelKey: 'nav.systems' },
  { id: 'gallery', href: '#gallery', labelKey: 'nav.gallery' },
  { id: 'ep6', href: '#ep6', labelKey: 'nav.ep6' },
];

export const AUDIO_CONFIG = {
  ambientSrc: 'assets/audio/ops-ambient.mp3',
  ambientVolume: 0.24,
  sfxEnabledByDefault: true,
};
