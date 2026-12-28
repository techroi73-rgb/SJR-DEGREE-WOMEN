import { availableProgrammes, programmeTitle } from '../institute';

export const academicsMenuData = [
  { label: 'All Programmes', href: '/academics' },
  ...availableProgrammes.map(programme => ({
    label: programmeTitle(programme),
    href: programme.href,
  })),
];
