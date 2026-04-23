export const siteConfig = {
  name: "Прима Груп",
  legalName: "Прима Груп Свети Николе",
  description:
    "Прима Груп Свети Николе е дистрибутер на агро суровини, мрежи за балирање, везива, вреќи и семенска роба со брза испорака низ Македонија.",
  shortDescription:
    "Агро суровини, мрежи за балирање, везива, вреќи и семенска роба.",
  url: "https://primagrupsvetinikole.mk",
  email: "prima@primagrupsvetinikole.mk",
  phoneDisplay: "+389 76 303 050",
  phoneRaw: "+38976303050",
  whatsappUrl: "https://wa.me/38976303050",
  viberUrl: "viber://chat?number=%2B38976303050",
  address: {
    streetAddress: "Маршал Тито 20",
    addressLocality: "Свети Николе",
    addressCountry: "MK",
  },
  geo: {
    latitude: "41.8667",
    longitude: "21.9500",
  },
  workingHours: [
    "Mo-Fr 07:00-17:00",
    "Sa 07:00-13:00",
  ],
};

export function absoluteUrl(path = "") {
  return new URL(path || "/", siteConfig.url).toString();
}
