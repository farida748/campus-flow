// One parser for list responses, used by every API module.
// Accepts a plain array (response.data is the array) or a wrapped
// object (response.data.data is the array). Anything else gives [].
export function extractList(body) {
  if (Array.isArray(body)) return body
  return Array.isArray(body?.data) ? body.data : []
}
