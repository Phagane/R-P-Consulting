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

  /**
   * The live website address (used for link previews when the site is shared).
   * On Vercel this is filled in automatically while the site builds: the vercel.app address,
   * or your own domain once it is set as the project's production domain.
   * To fix it to one address instead, replace this with e.g. "https://www.rpconsulting.co.za".
   */
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "",

  /** Year the company was founded — used in "Why Choose Us" and on the About page. */
  foundedYear: "2022",

  contact: {
    email: "dbcindependentconsulting@gmail.com",
    /** As shown on the site. */
    phone: "079 171 0881",
    /** The same number in international format, used when someone taps it to call. */
    phoneLink: "+27791710881",
    address: "420 De Kock Street, Pretoria, 0002",
    hours: "Mon – Fri, 08:00 – 17:00",
    /**
     * Address to show on the Contact page map (Google Maps embed).
     * Leave as "" to hide the map. Example: "1 Main Road, Sandton, Johannesburg"
     */
    mapQuery: "420 De Kock Street, Sunnyside, Pretoria, 0002",
  },

  /**
   * Shown as icons in the footer. These go to each network's home page for now;
   * replace them with your company page addresses once you have them.
   * Leave a value as "" to hide that icon.
   */
  social: {
    linkedin: "https://www.linkedin.com/",
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    x: "",
  },

  /**
   * Contact form → FormSubmit (https://formsubmit.co), no account needed.
   * Enquiries are emailed to this address. The very first enquiry sends an activation
   * email here instead: click "Activate Form" in it once, and every enquiry after that
   * arrives normally. Leave as "" to switch the form off (it then shows the email address).
   */
  formEmail: "dbcindependentconsulting@gmail.com",
};

export type Site = typeof site;
