// Транслитерация и ЧПУ-адреса (slug) для категорий и товаров.

const MAP: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "zh", з: "z", и: "i", й: "y",
  к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f",
  х: "h", ц: "ts", ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

export function slugify(input: string, maxLen = 60): string {
  const s = input
    .toLowerCase()
    .split("")
    .map((ch) => (ch in MAP ? MAP[ch] : ch))
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s.slice(0, maxLen).replace(/-+$/g, "");
}

/** Категории: русское название в БД -> стабильный slug для адреса. */
export const CATEGORY_SLUGS: Record<string, string> = {
  "Кабельные наконечники": "kabelnye-nakonechniki",
  "Изолированные наконечники": "izolirovannye-nakonechniki",
  "Низковольтная продукция": "nizkovoltnaya-produktsiya",
  "Измерительные приборы": "izmeritelnye-pribory",
  "Клеммы и шины": "klemmy-i-shiny",
  "Монтажные аксессуары": "montazhnye-aksessuary",
  "Термоусадка и изоляция": "termousadka-i-izolyatsiya",
  "Инструменты": "instrumenty",
};

const SLUG_TO_CATEGORY: Record<string, string> = Object.fromEntries(
  Object.entries(CATEGORY_SLUGS).map(([name, slug]) => [slug, name])
);

export const categoryToSlug = (name: string): string => CATEGORY_SLUGS[name] ?? slugify(name);
export const slugToCategory = (slug?: string): string => (slug ? SLUG_TO_CATEGORY[slug] ?? "" : "");

export const categoryPath = (name: string): string => `/catalog/${categoryToSlug(name)}`;

/** /product/123/kabelnyy-nakonechnik-gml  (старый вид /product/123 тоже работает) */
export const productPath = (id: number, name: string): string => {
  const s = slugify(name);
  return s ? `/product/${id}/${s}` : `/product/${id}`;
};
