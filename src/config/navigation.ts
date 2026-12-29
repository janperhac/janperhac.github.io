import type { NavLink } from "../types";

export const NAV_LINKS: NavLink[] = [
    { href: "/", label: "About me", isActive: true },
    { href: "/publications", label: "Publications", isActive: true },
    { href: "/talks", label: "Talks", isActive: true },
    { href: "/teaching", label: "Teaching", isActive: true },
    { href: "/projects", label: "Projects", isActive: true },
    { href: "/tools", label: "Tools", isActive: true },
    { href: "/research-stays", label: "Research Stays", isActive: true },
    { href: "/memberships", label: "Memberships", isActive: true },
    { href: "/posts", label: "Blog", isActive: false },
    { href: "/tags", label: "Tags", isActive: false },
    { href: "/cv", label: "CV", isActive: true },
];
