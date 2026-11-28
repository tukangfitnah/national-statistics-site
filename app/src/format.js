// Number formatting for the site.

export function millions(n) {
  return n.toFixed(1) + "m";
}

export function dollars(n) {
  return "$" + Number(n).toLocaleString("en-US");
}

export function billions(n) {
  return "$" + n.toLocaleString("en-US", { maximumFractionDigits: 1 }) + "bn";
}
