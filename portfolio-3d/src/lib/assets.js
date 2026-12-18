// Resolves files placed in /public against Vite's configured base path.
export const asset = (name) => `${import.meta.env.BASE_URL}${name}`
