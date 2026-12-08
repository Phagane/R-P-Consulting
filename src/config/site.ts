/**
 * ─────────────────────────────────────────────────────────────
 *  R & P Consulting — site settings
 *  Edit the values below to update details across the whole site.
 *  Anything in [square brackets] is a placeholder to replace.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: "R & P Consulting",
  tagline: "IT Consulting & Cloud Solutions",
  description:
    "R & P Consulting helps organisations modernise with Microsoft 365, Dynamics 365, cloud infrastructure, AI and custom software.",

  /** Your live website address once published, e.g. "https://www.rpconsulting.co.za" (used for social-share previews). */
  url: "",

  /** Year the company was founded — used in "Why Choose Us". */
  foundedYear: "[YEAR]",

  contact: {
    email: "[info@yourdomain.com]",
    phone: "[+00 00 000 0000]",
    address: "[Street address, City, Postal code]",
    hours: "Mon – Fri, 08:00 – 17:00",
    /**
     * Address to show on the Contact page map (Google Maps embed).
     * Leave as "" to hide the map. Example: "1 Main Road, Sandton, Johannesburg"
     */
    mapQuery: "",
  },

  /** Leave a value as "" to hide that social icon. */
  social: {
    linkedin: "https://www.linkedin.com/",
    facebook: "",
    x: "",
  },

  /**
   * Contact form → Formspree (https://formspree.io).
   * 1. Create a free account and a new form.
   * 2. Copy the form ID (the part after /f/ in the endpoint, e.g. "xyzabcd").
   * 3. Paste it below. Submissions are then emailed to you.
   */
  formspreeId: "",
};

export type Site = typeof site;
