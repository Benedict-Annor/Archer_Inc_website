import type { ReactNode } from "react";

/** Drawings for the sample shop. */
export const ART: Record<string, ReactNode> = {
  sobolo: (
    <svg viewBox="0 0 120 90" aria-hidden="true"><rect x="52" y="6" width="16" height="11" rx="2.5" fill="#E9B44C" /><path d="M53 17h14v7c0 7 9 9 9 19v35a7 7 0 0 1-7 7H51a7 7 0 0 1-7-7V43c0-10 9-12 9-19z" fill="#8E1534" /><rect x="44" y="48" width="32" height="20" fill="#F7D6DE" /><circle cx="60" cy="58" r="6" fill="#C2274F" /></svg>
  ),
  water: (
    <svg viewBox="0 0 120 90" aria-hidden="true"><path d="M52 14c4 4 12 4 16 0l4-8H48z" fill="#8FC9EC" /><path d="M34 26c4-9 12-10 18-12h16c6 2 14 3 18 12 5 12 6 38 1 54a7 7 0 0 1-7 5H40a7 7 0 0 1-7-5c-5-16-4-42 1-54z" fill="#C4E4F7" /><rect x="40" y="32" width="18" height="20" rx="3" fill="#5FAEE0" /><rect x="62" y="32" width="18" height="20" rx="3" fill="#7DC0EA" /><rect x="40" y="56" width="18" height="20" rx="3" fill="#7DC0EA" /><rect x="62" y="56" width="18" height="20" rx="3" fill="#5FAEE0" /></svg>
  ),
  bread: (
    <svg viewBox="0 0 120 90" aria-hidden="true"><path d="M16 42c0-15 14-22 44-22s44 7 44 22c0 7-4 10-7 11v19a6 6 0 0 1-6 6H29a6 6 0 0 1-6-6V53c-3-1-7-4-7-11z" fill="#C07F3C" /><path d="M29 50c0-4-5-4-5-9 0-9 12-13 36-13s36 4 36 13c0 5-5 5-5 9v18a3 3 0 0 1-3 3H32a3 3 0 0 1-3-3z" fill="#E8BD7E" /><path d="M44 38v26M60 36v28M76 38v26" stroke="#C07F3C" strokeWidth="3" strokeLinecap="round" /></svg>
  ),
  pie: (
    <svg viewBox="0 0 120 90" aria-hidden="true"><path d="M18 66a42 40 0 0 1 84 0z" fill="#DDA257" /><path d="M44 44c4-5 9-8 15-9M66 36c6 1 10 4 14 8" stroke="#F1CC92" strokeWidth="4" strokeLinecap="round" fill="none" /><rect x="12" y="62" width="96" height="13" rx="6.5" fill="#BE7D34" /><path d="M24 64v9M36 64v9M48 64v9M60 64v9M72 64v9M84 64v9M96 64v9" stroke="#F1CC92" strokeWidth="2.5" strokeLinecap="round" /></svg>
  ),
  eggs: (
    <svg viewBox="0 0 120 90" aria-hidden="true"><ellipse cx="38" cy="36" rx="10" ry="13" fill="#E7C39A" /><ellipse cx="60" cy="36" rx="10" ry="13" fill="#F2DCC1" /><ellipse cx="82" cy="36" rx="10" ry="13" fill="#E7C39A" /><ellipse cx="27" cy="52" rx="11" ry="14" fill="#F2DCC1" /><ellipse cx="49" cy="52" rx="11" ry="14" fill="#E7C39A" /><ellipse cx="71" cy="52" rx="11" ry="14" fill="#F2DCC1" /><ellipse cx="93" cy="52" rx="11" ry="14" fill="#E7C39A" /><path d="M10 56h100l-7 20a5 5 0 0 1-5 3H22a5 5 0 0 1-5-3z" fill="#8C7B69" /></svg>
  ),
  oil: (
    <svg viewBox="0 0 120 90" aria-hidden="true"><rect x="50" y="5" width="16" height="10" rx="2.5" fill="#2E6B3F" /><path d="M51 15h14l3 9c9 3 14 9 14 18v36a7 7 0 0 1-7 7H45a7 7 0 0 1-7-7V42c0-9 5-15 12-18z" fill="#E1541E" /><path d="M70 32c5 3 7 7 7 12v10h-7z" fill="#F1F4F6" /><rect x="38" y="60" width="44" height="15" fill="#FBD58B" /></svg>
  ),
  rice: (
    <svg viewBox="0 0 120 90" aria-hidden="true"><path d="M36 10h48l-3 9c6 18 7 42 3 62a6 6 0 0 1-6 4H42a6 6 0 0 1-6-4c-4-20-3-44 3-62z" fill="#F6E9CD" /><path d="M36 10h48l-3 9H39z" fill="#D8BE8C" /><path d="M35 38h50c1 9 1 18 0 27H35c-1-9-1-18 0-27z" fill="#2F7D4F" /><path d="M60 43v17M60 50c-5 0-8-2-9-6M60 50c5 0 8-2 9-6M60 57c-5 0-8-2-9-6M60 57c5 0 8-2 9-6" stroke="#F6E9CD" strokeWidth="2.5" strokeLinecap="round" fill="none" /></svg>
  ),
  soap: (
    <svg viewBox="0 0 120 90" aria-hidden="true"><path d="M20 44h80v20a12 12 0 0 1-12 12H32a12 12 0 0 1-12-12z" fill="#5FAE95" /><rect x="20" y="26" width="80" height="40" rx="13" fill="#9BD8C4" /><rect x="34" y="36" width="52" height="20" rx="10" fill="none" stroke="#5FAE95" strokeWidth="3" /></svg>
  ),
};

/** The till's side menu, for show. */
export const MENU: [name: string, icon: ReactNode][] = [
  ["Dashboard", <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></svg>],
  ["POS", <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>],
  ["Products", <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7.5 4.27 9 5.15" /><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></svg>],
  ["Inventory", <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="5" rx="1" /><path d="M4 8v11a2 2 0 0 0 2 2h2" /><path d="M20 8v11a2 2 0 0 1-2 2h-2" /><path d="m9 15 3-3 3 3" /><path d="M12 12v9" /></svg>],
  ["Sales", <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" /><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" /><path d="M12 17.5v-11" /></svg>],
  ["Customers", <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>],
  ["Staff", <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>],
  ["Reports", <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" /></svg>],
];
