export interface NavItem {
  label: string;
  icon: string;
  to: string;
}

export const primaryNavItems: NavItem[] = [
  { label: 'Overview', icon: 'pi-home', to: '/' },
  { label: 'Flights', icon: 'pi-send', to: '/flights' },
  { label: 'Supervisor', icon: 'pi-shield', to: '/supervisor' },
  { label: 'Learning center', icon: 'pi-book', to: '/learn' },
];
