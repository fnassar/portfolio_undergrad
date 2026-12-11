// Formats JavaScript with Prettier. Prettier and its parser load only the first time someone formats.
export async function formatCode(code) {
  const [prettier, babel, estree] = await Promise.all([
    import("prettier/standalone"),
    import("prettier/plugins/babel"),
    import("prettier/plugins/estree"),
  ]);
  const formatted = await prettier.format(code, {
    parser: "babel",
    plugins: [babel.default ?? babel, estree.default ?? estree],
    semi: false,
  });
  return formatted.trimEnd();
}
