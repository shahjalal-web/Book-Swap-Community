function base64UrlEncode(input) {
  const json = typeof input === 'string' ? input : JSON.stringify(input)
  const base64 = btoa(unescape(encodeURIComponent(json)))
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function base64UrlDecode(segment) {
  const padded = segment.replace(/-/g, '+').replace(/_/g, '/').padEnd(segment.length + ((4 - (segment.length % 4)) % 4), '=')
  return decodeURIComponent(escape(atob(padded)))
}

function simpleSignature(headerSegment, payloadSegment) {
  const data = `${headerSegment}.${payloadSegment}.bookswap-demo-secret`
  let hash = 0
  for (let i = 0; i < data.length; i += 1) {
    hash = (hash << 5) - hash + data.charCodeAt(i)
    hash |= 0
  }
  return base64UrlEncode(String(hash))
}

const SESSION_LENGTH_MS = 45 * 60 * 1000

export function createSessionToken(user) {
  const header = { alg: 'none', typ: 'JWT' }
  const issuedAt = Date.now()
  const payload = {
    sub: user.id,
    email: user.email,
    name: user.name,
    iat: issuedAt,
    exp: issuedAt + SESSION_LENGTH_MS,
  }
  const headerSegment = base64UrlEncode(header)
  const payloadSegment = base64UrlEncode(payload)
  const signatureSegment = simpleSignature(headerSegment, payloadSegment)
  return `${headerSegment}.${payloadSegment}.${signatureSegment}`
}

export function decodeSessionToken(token) {
  if (!token || typeof token !== 'string') return null
  const parts = token.split('.')
  if (parts.length !== 3) return null

  try {
    const [headerSegment, payloadSegment, signatureSegment] = parts
    const expectedSignature = simpleSignature(headerSegment, payloadSegment)
    if (signatureSegment !== expectedSignature) return null

    const payload = JSON.parse(base64UrlDecode(payloadSegment))
    if (!payload.sub || !payload.exp) return null
    return payload
  } catch {
    return null
  }
}

export function isTokenExpired(payload) {
  if (!payload || !payload.exp) return true
  return Date.now() >= payload.exp
}
