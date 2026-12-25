import { afterEach, describe, expect, it, vi } from 'vitest'
import { openPackFile } from '@/lib/pack-files'
import { packUrl, signGet } from '@/lib/r2'

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals() })
const keys = () => { vi.stubEnv('R2_PACKS_ACCOUNT_ID', 'acc'); vi.stubEnv('R2_PACKS_KEY_ID', 'id'); vi.stubEnv('R2_PACKS_SECRET', 'secret') }

describe('R2 download links', () => {
  it('matches the worked example in the AWS signature documentation', () => {
    const url = signGet({ host: 'examplebucket.s3.amazonaws.com', path: '/test.txt', keyId: 'AKIAIOSFODNN7EXAMPLE', secret: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY', region: 'us-east-1', seconds: 86400, now: new Date('2013-05-24T00:00:00Z') })
    expect(url).toContain('X-Amz-Signature=aeeed9bbccd4d02ee5c0109b86d86835f995330da4c265957d157751f604d404')
  })
  it('gives no link without keys', () => { expect(packUrl('packs/a.zip')).toBeNull() })
  it('sends zips to a ten-minute link and serves pages itself', async () => {
    keys()
    vi.stubGlobal('fetch', vi.fn(async () => new Response('<p>pack</p>')))
    const zip = await openPackFile(['cat-33.zip'])
    expect(zip && 'url' in zip && zip.url).toMatch(/^https:\/\/acc\.r2\.cloudflarestorage\.com\/jerry-store-packs\/packs\/cat-33\.zip\?.*X-Amz-Expires=600.*response-content-disposition=/)
    const page = await openPackFile(['cat-33', 'index.html'])
    expect(page && 'body' in page && new TextDecoder().decode(page.body)).toBe('<p>pack</p>')
  })
})
