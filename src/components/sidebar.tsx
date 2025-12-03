// -----------------------------
// src/components/Sidebar.tsx
// -----------------------------
import React from "react";
//import logo from "../assets/Main_logo.png";
import images from "../assets/images/gen_image";
//import { image } from "framer-motion/client";


export type NavItem = {
id: string;
label: string;
Icon: React.FC<{ size?: number }>;
};


const IconHome: React.FC<{ size?: number }> = ({ size = 20 }) => (
<svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
<path d="M3 11.5L12 4l9 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
<path d="M5 21V12h14v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
</svg>
);
const IconInfo: React.FC<{ size?: number }> = ({ size = 20 }) => (
<svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
<circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
<path d="M12 8v.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
<path d="M11.75 12.5h.5v4h-.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
</svg>
);
const IconPackage: React.FC<{ size?: number }> = ({ size = 20 }) => (
<svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
<path d="M21 16V8a1 1 0 0 0-.553-.894l-8-4.5a1 1 0 0 0-.894 0l-8 4.5A1 1 0 0 0 3 8v8a1 1 0 0 0 .553.894l8 4.5a1 1 0 0 0 .894 0l8-4.5A1 1 0 0 0 21 16z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
<path d="M12 3.5v17" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
</svg>
);
const IconPhone: React.FC<{ size?: number }> = ({ size = 20 }) => (
<svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.13 19.5 19.5 0 0 1-6-6 19.86 19.86 0 0 1-3.13-8.63A2 2 0 0 1 4.09 2h3a2 2 0 0 1 2 1.72c.12 1.02.37 2.02.74 2.95a2 2 0 0 1-.45 2.11L8.91 10.09a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.11-.45c.93.37 1.93.62 2.95.74A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
</svg>
);


const navItems: NavItem[] = [
{ id: "about", label: "About the Company", Icon: IconHome },
{ id: "objectives", label: "The Objectives", Icon: IconInfo },
{ id: "mission", label: "Missions and Vision", Icon: IconPackage },
{ id: "membership", label: "Membership and Eligibility", Icon: IconPhone },
];


const SideBar: React.FC = () => {
const [hoverId, setHoverId] = React.useState<string | null>(null);


return (
<aside className="w-64 bg-white border-r border-gray-300 shadow-sm hidden md:flex flex-col p-6" aria-label="Sidebar">
<div className="mb-12 flex items-center justify-center">
<img src={images.noBGLogo} alt="Company logo" style={{ maxWidth: 150, height: "auto" }} />
</div>


<nav className="space-y-4 text-[1.05rem] font-medium text-gray-700" aria-label="Main navigation">
{navItems.map((item) => (
<a
key={item.id}
href={`#${item.id}`}
onMouseEnter={() => setHoverId(item.id)}
onMouseLeave={() => setHoverId(null)}
className={`flex items-center gap-3 px-3 py-2 rounded-lg transition ${hoverId === item.id ? "bg-gray-100 text-green-800" : "hover:bg-gray-50"}`}
>
<item.Icon size={20} />
<span>{item.label}</span>
</a>
))}
</nav>
</aside>
);
};

export default {SideBar, IconHome, IconInfo, IconPackage, IconPhone};