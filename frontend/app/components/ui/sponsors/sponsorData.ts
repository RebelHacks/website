export interface Sponsor {
  name: string;
  // logo file in /public/images/sponsors, e.g. "/images/sponsors/acme.svg"
  logo: string;
  url: string;
}

// shown as logos under the section's description, in this order
export const sponsors: Sponsor[] = [
  {
    name: "Anthropic",
    logo: "/images/sponsors/anthropic.svg",
    url: "https://www.anthropic.com",
  },
  {
    name: "College of Southern Nevada",
    logo: "/images/sponsors/csn-t.png",
    url: "https://www.csn.edu/education-and-training/workforce-development",
  },
  {
    name: "ElevenLabs",
    logo: "/images/sponsors/elevenlabs.png",
    url: "https://elevenlabs.io",
  },
  {
    name: "UNLV Howard R. Hughes College of Engineering",
    logo: "/images/sponsors/unlv-engineering.png",
    url: "https://www.unlv.edu/engineering",
  },
];

// our campaign page on Rebel Raiser, UNLV's crowdfunding site
export const DONATE_URL = "https://impact.unlv.edu/campaign/861116/donate";
