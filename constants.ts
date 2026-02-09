
import { Service, Experience, PortfolioItem, Stat } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Content Writing',
    description: 'High-quality, engaging copy tailored for blogs, newsletters, and digital platforms.',
    icon: 'description'
  },
  {
    id: '2',
    title: 'Content Strategy',
    description: 'Strategic roadmaps that align your content goals with business objectives and audience needs.',
    icon: 'tactic'
  },
  {
    id: '3',
    title: 'Social Media Marketing',
    description: 'Boosting presence and engagement across platforms through calculated content distribution.',
    icon: 'share'
  },
  {
    id: '4',
    title: 'SEO & Performance Content',
    description: 'Optimizing every word to climb search rankings and drive sustainable organic traffic.',
    icon: 'trending_up'
  },
  {
    id: '5',
    title: 'AI-powered Content',
    description: 'Leveraging AI tools to scale production without sacrificing the human touch and quality.',
    icon: 'smart_toy'
  },
  {
    id: '6',
    title: 'Personal Branding for Founders',
    description: 'Positioning leaders as industry authorities through storytelling and thought leadership.',
    icon: 'verified'
  },
  {
    id: '7',
    title: 'End-to-End Consulting',
    description: 'Full-scale consulting to build and manage your content ecosystem from scratch to success.',
    icon: 'hub',
    span: true
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'e1',
    role: 'Senior Content Strategist',
    company: 'Fusion Creatives',
    period: 'CURRENT',
    description: 'Spearheading digital content roadmaps and leading high-impact branding initiatives for diverse clients.',
    isCurrent: true
  },
  {
    id: 'e2',
    role: 'Freelance Content Specialist',
    company: 'Self-Employed',
    period: '3+ YEARS',
    description: 'Partnered with founders and startups to build their personal brands and content ecosystems from the ground up.'
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    handle: '@centum_appalagan',
    description: 'Strategy & Branding Showcase',
    icon: 'photo_camera',
    embedHtml: `<blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/centumappalagan/?utm_source=ig_embed&utm_campaign=loading" data-instgrm-version="14" style=" background:#FFF; border:0; border-radius:3px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:658px; min-width:326px; padding:0; width:99.375%; width:-webkit-calc(100% - 2px); width:calc(100% - 2px);">...</blockquote>`
  },
  {
    id: 'p2',
    handle: '@fitsio_max',
    description: 'Health & Fitness Content',
    icon: 'fitness_center',
    embedHtml: `<blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/fitsio_max/?utm_source=ig_embed&utm_campaign=loading" data-instgrm-version="14" style=" background:#FFF; border:0; border-radius:3px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:658px; min-width:326px; padding:0; width:99.375%; width:-webkit-calc(100% - 2px); width:calc(100% - 2px);">...</blockquote>`
  },
  {
    id: 'p3',
    handle: '@sri_renuka_jewellery',
    description: 'Luxury Storytelling',
    icon: 'diamond',
    embedHtml: `<blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/sri_renuka_jewellery/?utm_source=ig_embed&utm_campaign=loading" data-instgrm-version="14" style=" background:#FFF; border:0; border-radius:3px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:658px; min-width:326px; padding:0; width:99.375%; width:-webkit-calc(100% - 2px); width:calc(100% - 2px);">...</blockquote>`
  },
  {
    id: 'p4',
    handle: '@sanaaz_catering',
    description: 'Gourmet Experience Reels',
    icon: 'restaurant',
    embedHtml: `<blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/sanaazcatering/?utm_source=ig_embed&utm_campaign=loading" data-instgrm-version="14" style=" background:#FFF; border:0; border-radius:3px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:658px; min-width:326px; padding:0; width:99.375%; width:-webkit-calc(100% - 2px); width:calc(100% - 2px);">...</blockquote>`
  },
  {
    id: 'p5',
    handle: '@the_dance_professor',
    description: 'Creative Arts Campaign',
    icon: 'queue_music',
    embedHtml: `<blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/thedanceprofessor_/?utm_source=ig_embed&utm_campaign=loading" data-instgrm-version="14" style=" background:#FFF; border:0; border-radius:3px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:658px; min-width:326px; padding:0; width:99.375%; width:-webkit-calc(100% - 2px); width:calc(100% - 2px);">...</blockquote>`
  },
  {
    id: 'p6',
    handle: '@dr_sharanya_thiagarajan',
    description: 'Medical Thought Leadership',
    icon: 'medical_services',
    embedHtml: `<blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/drsharanyathiagarajan/?utm_source=ig_embed&utm_campaign=loading" data-instgrm-version="14" style=" background:#FFF; border:0; border-radius:3px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:658px; min-width:326px; padding:0; width:99.375%; width:-webkit-calc(100% - 2px); width:calc(100% - 2px);">...</blockquote>`
  },
  {
    id: 'p7',
    handle: '@vaahaa_naturals',
    description: 'Sustainable Branding',
    icon: 'eco',
    embedHtml: `<blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/vaahaanaturals/?utm_source=ig_embed&utm_campaign=loading" data-instgrm-version="14" style=" background:#FFF; border:0; border-radius:3px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:658px; min-width:326px; padding:0; width:99.375%; width:-webkit-calc(100% - 2px); width:calc(100% - 2px);">...</blockquote>`
  }
];

export const STATS: Stat[] = [
  { label: 'Years Experience', value: '3+' },
  { label: 'Projects Worked', value: '50+' },
  { label: 'Founders Helped', value: '20+' },
  { label: 'Strategic Clarity', value: '100%' }
];

export const SKILLS: string[] = [
  'Content Strategy',
  'Content Writing',
  'Research & Curation',
  'Marketing',
  'Social Media Strategy',
  'AI + Content',
  'Analytics'
];
