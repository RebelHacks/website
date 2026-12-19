export interface SocialLink {
  label: string;
  url: string;
}

export interface Representative {
  id: string;
  name: string;
  role: string;
  image?: string;
  bio?: string;
  personalStatement?: string;
  socials?: SocialLink[];
}

export interface Organization {
  id: string;
  acronym: string;
  name: string;
  logo?: string;
  description?: string;
  socials: SocialLink[];
  representatives: Representative[];
}

// Keep provisional content here until the organizers approve their profiles.
export const organizations: Organization[] = [
  {
    id: "sec",
    acronym: "SEC",
    name: "Software Engineering Club",
    logo: "/images/organizers/sec/logo.webp",
    socials: [],
    representatives: [],
  },
  {
    id: "gwc",
    acronym: "GWC",
    name: "Girls Who Code",
    logo: "/images/organizers/gwc/logo.webp",
    socials: [],
    representatives: [],
  },
  {
    id: "lava",
    acronym: "LAVA",
    name: "Las Vegas Association of Visual Arts",
    logo: "/images/organizers/lava/logo.webp",
    socials: [],
    representatives: [],
  },
];
