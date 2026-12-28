import type { SocialLink } from "../types";

export const SOCIALS: SocialLink[] = [
    {
        name: "University",
        href: "https://kpi.fei.tuke.sk/en/person/jan-perhac",
        linkTitle: "University profile of Ján Perháč",
        isActive: true,
    },
    {
        name: "Mail",
        href: "mailto:jan.perhac@tuke.sk",
        linkTitle: "Email Ján Perháč",
        isActive: true,
    },
    {
        name: "Google Scholar",
        href: "https://scholar.google.com/citations?user=httFsfwAAAAJ",
        linkTitle: "Ján Perháč on Google Scholar",
        isActive: true,
    },
    {
        name: "ORCID",
        href: "https://orcid.org/0000-0001-6347-2409",
        linkTitle: "Ján Perháč on ORCID",
        isActive: true,
    },
    {
        name: "Scopus",
        href: "https://www.scopus.com/authid/detail.uri?authorId=24588193000",
        linkTitle: "Ján Perháč on Scopus",
        isActive: true,
    },
    {
        name: "Web of Science",
        href: "https://www.webofscience.com/wos/author/record/1921401",
        linkTitle: "Ján Perháč on Web of Science",
        isActive: true,
    },
    {
        name: "ResearchGate",
        href: "https://www.researchgate.net/profile/Jan-Perhac-2",
        linkTitle: "Ján Perháč on ResearchGate",
        isActive: true,
    },
];

export const SOCIAL_ICONS: Record<string, string> = {
    Github: "Github",
    Mail: "Mail",
    LinkedIn: "LinkedIn",
    "Google Scholar": "GoogleScholar",
    ORCID: "ORCID",
    University: "Institution",
    Scopus: "Scopus",
    "Web of Science": "WebOfScience",
    ResearchGate: "ResearchGate",
    RSS: "RSS",
};
