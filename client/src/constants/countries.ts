import countries from "world-countries";

type Country = (typeof countries)[0];

export const getCountryOptions = (locale: string = "en") => {
  return countries
    .map((country) => ({
      value: country.cca2,
      label: getCountryName(country, locale),
    }))
    .sort((a, b) => a.label.localeCompare(b.label));
};

const getCountryName = (country: Country, locale: string): string => {
  switch (locale) {
    case "ru":
      return country.translations?.rus?.common || country.name.common;
    case "en":
    default:
      return country.name.common;
  }
};

export const countryOptions = getCountryOptions("en");

export const countryOptionsRu = getCountryOptions("ru");
