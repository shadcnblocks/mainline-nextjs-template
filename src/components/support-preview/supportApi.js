const base = ''
export const localSupportBypass = false

export async function supportRequest(path, { accessToken, visitorToken, method = 'GET', body } = {}) {
  const response = await fetch(`${base}/api/support${path}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...(visitorToken ? { 'X-Visitor-Token': visitorToken } : {}),
      ...(localSupportBypass && path.startsWith('/sites') ? { 'X-Local-Support-Bypass': 'true' } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  })
  let data
  try {
    data = await response.json()
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error
    throw new Error(`Support server returned an invalid response (HTTP ${response.status}). Please try again.`, { cause: error })
  }
  if (!response.ok) throw new Error(data.error || 'Support chat request failed.')
  return data
}
