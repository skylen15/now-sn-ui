/**
 * Computed handlebars placeholders for this template.
 *
 * now-sdk loads this hook after extracting the template and before rendering any of its
 * files, so the helpers registered here resolve `` tokens in every other
 * file. The hook itself is removed rather than scaffolded into the project.
 *
 * Must stay self-contained: it runs before the scaffolded project's dependencies are
 * installed, so imports cannot be resolved.
 *
 * The generated projectId is not validated here — the build doctor owns that contract
 * (lowercase letters and digits with single `_` or `-` separators, at least 4
 * characters) and reports on it.
 */

// Joins the parts into an identifier restricted to [a-z0-9-] — nothing else.
//
// Every run of characters outside a-z0-9 collapses to a single dash, so underscores,
// whitespace, dots, slashes and existing dashes all normalize the same way. Keep it that
// way: a projectId that mixes dashes and underscores is hard to read and hard to repeat
// from memory, and this value is a stable record-identity key. In particular, do not add
// `_` to the character class — that is what allows the mixing.
//
// Dashes rather than underscores because the projectId also prefixes every custom element
// tag in the project (STRY65107285), and tags only allow dashes: with a dash-only id the
// tag prefix is the projectId verbatim.
//
// Leading and trailing dashes are trimmed last, so a missing half of the input cannot
// leave a dangling separator ('x-snc-acme-', or a lone '-' when both halves are empty).
// An input with nothing usable yields '', which the build doctor rejects.
const sanitizeProjectId = (...parts) =>
  parts
    .join('-')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export default function (hbs, {data}) {
  const projectId = sanitizeProjectId(data.scope, data.packageName);
  hbs.registerHelper('basename', () => data.packageName);
  hbs.registerHelper('projectId', () => projectId);
  // The prefix every `@customElement` tag in the project must start with — the build
  // fails on a tag without it. Equal to the dash-only projectId.
  hbs.registerHelper('tagPrefix', () => projectId);
}
