
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  span?: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  isCurrent?: boolean;
}

export interface PortfolioItem {
  id: string;
  handle: string;
  description: string;
  icon: string;
  embedHtml: string;
}

export interface Stat {
  label: string;
  value: string;
}
