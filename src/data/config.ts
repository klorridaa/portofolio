export const CONFIG = {
  site: {
    url: "https://klorridaa.cc.cd",
    locale: "id_ID",
    twitterHandle: "@asamklorridaa",
  },
  seo: {
    titleTemplate: "%s | %n", // %s = page title, %n = DATA.name
    twitterCard: "summary_large_image" as const,
    robots: "index, follow",
  },
} as const;
