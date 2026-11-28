/* Currencies offered in the editor: [ISO code, name]. */
export const CURRENCIES = [
  ["USD", "US Dollar"], ["EUR", "Euro"], ["GBP", "British Pound"], ["CAD", "Canadian Dollar"], ["AUD", "Australian Dollar"],
  ["NZD", "New Zealand Dollar"], ["CHF", "Swiss Franc"], ["JPY", "Japanese Yen"], ["CNY", "Chinese Yuan"], ["INR", "Indian Rupee"],
  ["SGD", "Singapore Dollar"], ["HKD", "Hong Kong Dollar"], ["SEK", "Swedish Krona"], ["NOK", "Norwegian Krone"], ["DKK", "Danish Krone"],
  ["PLN", "Polish Złoty"], ["CZK", "Czech Koruna"], ["BRL", "Brazilian Real"], ["MXN", "Mexican Peso"], ["ZAR", "South African Rand"],
  ["AED", "UAE Dirham"], ["SAR", "Saudi Riyal"], ["TRY", "Turkish Lira"], ["KRW", "South Korean Won"], ["PHP", "Philippine Peso"], ["NGN", "Nigerian Naira"],
];

/** Best guess at the visitor's currency from their browser language. */
export function guessCurrency() {
  const loc = navigator.language || "en-US";
  const map = { "en-GB": "GBP", "en-CA": "CAD", "en-AU": "AUD", "en-NZ": "NZD", "en-IN": "INR", "ja": "JPY", "de-CH": "CHF", "sv": "SEK", "pl": "PLN", "pt-BR": "BRL", "es-MX": "MXN", "en-ZA": "ZAR", "ko": "KRW" };
  if (map[loc]) return map[loc];
  if (map[loc.split("-")[0]]) return map[loc.split("-")[0]];
  if (/^(de|fr|es|it|nl|pt|fi|el|sk|sl|et|lv|lt)/.test(loc)) return "EUR";
  return "USD";
}
