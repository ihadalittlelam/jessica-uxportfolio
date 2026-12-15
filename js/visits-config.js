/* =========================================================================
   VISITOR TRACKING SETTINGS, shared by js/visits.js and the /dashboard/ page.
   Leave url and key empty to switch tracking off (the dashboard then shows
   sample data). Both values are safe to be public: they only allow a page to
   ADD visits. Reading them needs your dashboard login.
   ========================================================================= */
window.VISITS_CONFIG = {
  url: "https://uloqlxalvgwpmsnmxdku.supabase.co",   // Supabase project URL, like https://abcd.supabase.co
  key: "sb_publishable_VAKSR84BqEsancm3duWnUg_XhIaAKzk",   // Supabase "publishable" key (never the secret one)
  smallScreen: 860, // at this width or below, a visit counts as phone/tablet (matches css/home.css)
  // The parts of a page that the dashboard reports on separately
  zones: "main > section, .cs-head, .cs-cover, .cs-section, .cs-next, body > footer"
};
