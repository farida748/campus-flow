function requireEnv(name, value) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`Missing required environment variable: ${name}`)
  }

  return value.trim()
}

export const env = Object.freeze({
  API_BASE_URL: requireEnv(
    'VITE_API_BASE_URL',
    import.meta.env.VITE_API_BASE_URL,
  ),
  API_KEY: requireEnv('VITE_API_KEY', import.meta.env.VITE_API_KEY),
})
