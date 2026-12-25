import "server-only";
import type { Locale } from "./config";

const dictionaries = {
  ar: () => import("./messages/ar").then((m) => m.default),
  en: () => import("./messages/en").then((m) => m.default),
};

export const getDictionary = async (locale: Locale) => dictionaries[locale]();

export type Dictionary = Awaited<ReturnType<typeof getDictionary>>;
