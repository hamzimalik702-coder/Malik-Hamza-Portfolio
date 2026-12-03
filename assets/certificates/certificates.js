/*
 * Certificate manifest for resume.html
 * Every value below was read from the original PDF files (title, issuer, date,
 * credential ID, verification link). Nothing is invented.
 * All paths are RELATIVE to the page that loads this file (resume.html in the site root).
 * This is a plain script (not JSON) so it also works when resume.html is opened
 * directly from disk, where fetch() of local JSON is blocked by browsers.
 *
 * Usage in resume.html:
 *   <script src="assets/certificates/certificates.js"></script>
 *   then read window.CERTIFICATES
 *
 * Original filenames -> web-safe filenames (content unchanged):
 *   C--_Essentials_1_certificate_<student-id>_<uuid>.pdf        -> cisco-cpp-essentials-1.pdf
 *   CCNA-_Introduction_to_Networks_certificate_<...> (3).pdf    -> cisco-ccna-introduction-to-networks.pdf
 *   Critical Thinking in the AI Era.pdf                         -> hp-life-critical-thinking-in-the-ai-era.pdf
 *   Professional Networking for Career Growth.pdf               -> hp-life-professional-networking-for-career-growth.pdf
 *   Strategic Planning in the AI Age.pdf                        -> hp-life-strategic-planning-in-the-ai-age.pdf
 */
window.CERTIFICATES = [
  {
    id: "cpp-essentials-1",
    group: "Technical Certifications",
    title: "C++ Essentials 1",
    issuer: "Cisco Networking Academy",
    deliveredBy: "Virtual University Campus (North Nazimabad), Karachi VKHI02",
    completed: "2025-06-22",
    completedLabel: "22 June 2025",
    pdf: "assets/certificates/cisco-cpp-essentials-1.pdf",
    preview: "assets/certificates/previews/cisco-cpp-essentials-1.webp",
    thumb: "assets/certificates/previews/cisco-cpp-essentials-1-thumb.webp",
    width: 1400, height: 948,
    credentialId: null,   // none printed on this certificate
    verifyUrl: null       // none embedded in this PDF - do not invent one
  },
  {
    id: "ccna-intro-to-networks",
    group: "Technical Certifications",
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    deliveredBy: "Virtual University Campus, Multan, VMTN01",
    completed: "2026-06-29",
    completedLabel: "29 June 2026",
    pdf: "assets/certificates/cisco-ccna-introduction-to-networks.pdf",
    preview: "assets/certificates/previews/cisco-ccna-introduction-to-networks.webp",
    thumb: "assets/certificates/previews/cisco-ccna-introduction-to-networks-thumb.webp",
    width: 1400, height: 948,
    credentialId: "a37d5174-6301-48fe-a625-3b1843b392df", // printed on the certificate
    verifyUrl: null       // none embedded in this PDF - do not invent one
  },
  {
    id: "hp-life-critical-thinking",
    group: "Professional Development",
    title: "Critical Thinking in the AI Era",
    issuer: "HP LIFE",
    deliveredBy: "HP Foundation",
    completed: "2026-11-24",
    completedLabel: "24 November 2026",
    pdf: "assets/certificates/hp-life-critical-thinking-in-the-ai-era.pdf",
    preview: "assets/certificates/previews/hp-life-critical-thinking-in-the-ai-era.webp",
    thumb: "assets/certificates/previews/hp-life-critical-thinking-in-the-ai-era-thumb.webp",
    width: 1400, height: 990,
    credentialId: "a717af83-3105-4e84-9362-c8612227328f",
    verifyUrl: "https://www.life-global.org/certificate/a717af83-3105-4e84-9362-c8612227328f" // link embedded in the PDF by HP LIFE
  },
  {
    id: "hp-life-professional-networking",
    group: "Professional Development",
    title: "Professional Networking for Career Growth",
    issuer: "HP LIFE",
    deliveredBy: "HP Foundation",
    completed: "2026-11-24",
    completedLabel: "24 November 2026",
    pdf: "assets/certificates/hp-life-professional-networking-for-career-growth.pdf",
    preview: "assets/certificates/previews/hp-life-professional-networking-for-career-growth.webp",
    thumb: "assets/certificates/previews/hp-life-professional-networking-for-career-growth-thumb.webp",
    width: 1400, height: 990,
    credentialId: "203f5a20-2968-483c-84a3-5a18b57e17a0",
    verifyUrl: "https://www.life-global.org/certificate/203f5a20-2968-483c-84a3-5a18b57e17a0"
  },
  {
    id: "hp-life-strategic-planning",
    group: "Professional Development",
    title: "Strategic Planning in the AI Age",
    issuer: "HP LIFE",
    deliveredBy: "HP Foundation",
    completed: "2026-11-24",
    completedLabel: "24 November 2026",
    pdf: "assets/certificates/hp-life-strategic-planning-in-the-ai-age.pdf",
    preview: "assets/certificates/previews/hp-life-strategic-planning-in-the-ai-age.webp",
    thumb: "assets/certificates/previews/hp-life-strategic-planning-in-the-ai-age-thumb.webp",
    width: 1400, height: 990,
    credentialId: "75304cea-d3c7-4b79-bb84-ab971640f24c",
    verifyUrl: "https://www.life-global.org/certificate/75304cea-d3c7-4b79-bb84-ab971640f24c"
  }
];
