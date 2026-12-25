// Short-lived download links for the private Cloudflare R2 bucket that holds the paid packs
// (AWS Signature V4 query signing; no SDK needed for one GET).
import { createHash, createHmac } from 'node:crypto'

export const PACK_BUCKET = 'jerry-store-packs'

interface SignInput { host: string; path: string; keyId: string; secret: string; region?: string; seconds: number; query?: Record<string, string>; now?: Date }

const encode = (text: string) => encodeURIComponent(text).replace(/[!'()*]/g, char => `%${char.charCodeAt(0).toString(16).toUpperCase()}`)
const hmac = (key: string | Buffer, text: string) => createHmac('sha256', key).update(text).digest()

export function signGet({ host, path, keyId, secret, region = 'auto', seconds, query = {}, now = new Date() }: SignInput): string {
  const stamp = now.toISOString().replace(/[-:]|\.\d{3}/g, '')
  const scope = `${stamp.slice(0, 8)}/${region}/s3/aws4_request`
  const all: Record<string, string> = { ...query, 'X-Amz-Algorithm': 'AWS4-HMAC-SHA256', 'X-Amz-Credential': `${keyId}/${scope}`, 'X-Amz-Date': stamp, 'X-Amz-Expires': String(seconds), 'X-Amz-SignedHeaders': 'host' }
  const search = Object.keys(all).sort().map(name => `${encode(name)}=${encode(all[name])}`).join('&')
  const uri = path.split('/').map(encode).join('/')
  const request = ['GET', uri, search, `host:${host}`, '', 'host', 'UNSIGNED-PAYLOAD'].join('\n')
  const toSign = ['AWS4-HMAC-SHA256', stamp, scope, createHash('sha256').update(request).digest('hex')].join('\n')
  const key = ['s3', 'aws4_request'].reduce(hmac, hmac(hmac(`AWS4${secret}`, stamp.slice(0, 8)), region))
  return `https://${host}${uri}?${search}&X-Amz-Signature=${createHmac('sha256', key).update(toSign).digest('hex')}`
}

/** Link to one file, valid for ten minutes; null until the R2 keys are set. */
export function packUrl(key: string, download?: string): string | null {
  const account = process.env.R2_PACKS_ACCOUNT_ID?.trim(), keyId = process.env.R2_PACKS_KEY_ID?.trim(), secret = process.env.R2_PACKS_SECRET?.trim()
  if (!account || !keyId || !secret) return null
  return signGet({ host: `${account}.r2.cloudflarestorage.com`, path: `/${PACK_BUCKET}/${key}`, keyId, secret, seconds: 600, query: download ? { 'response-content-disposition': `attachment; filename="${download}"` } : {} })
}
