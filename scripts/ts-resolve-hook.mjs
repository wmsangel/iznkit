// Lets plain Node (type stripping) import our extensionless relative TS modules.
export async function resolve(specifier, context, nextResolve) {
  try {
    return await nextResolve(specifier, context);
  } catch (e) {
    if (/^\.\.?\//.test(specifier) && !/\.\w+$/.test(specifier)) {
      return nextResolve(specifier + ".ts", context);
    }
    throw e;
  }
}
