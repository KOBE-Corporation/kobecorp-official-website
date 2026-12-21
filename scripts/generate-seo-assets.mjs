/**
 * Génère les assets SEO pour Google / Meta / Twitter :
 * - og-image.png (1200×630) — aperçus de liens Facebook, LinkedIn, WhatsApp, etc.
 * - apple-touch-icon.png (180×180)
 * - favicon.ico (copie PNG pour les crawlers qui demandent .ico)
 * - kobe-bee-loader.png (mascotte réduite pour le loader / splash)
 */
import { access, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const publicDir = path.resolve(__dirname, '../public')
const logoPath = path.join(publicDir, 'logo', 'full.png')
const faviconPngPath = path.join(publicDir, 'logo', 'icon.png')
const mascotPath = path.join(publicDir, 'assets', 'brand', 'kobe-bee-mascot-original.png')
const beeLoaderPath = path.join(publicDir, 'assets', 'brand', 'kobe-bee-loader.png')
const BEE_LOADER_WIDTH = 240

const OG_WIDTH = 1200
const OG_HEIGHT = 630
const LOGO_SIZE = 280

async function exists(filePath) {
  try {
    await access(filePath)
    return true
  } catch {
    return false
  }
}

async function roundedLogo(size, radius) {
  const resized = await sharp(logoPath)
    .resize(size, size, { fit: 'cover', background: { r: 0, g: 0, b: 0, alpha: 1 } })
    .png()
    .toBuffer()
  const mask = Buffer.from(`
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${size}" height="${size}" rx="${radius}" ry="${radius}" fill="#fff"/>
    </svg>
  `)
  return sharp(resized)
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer()
}

async function generateOgImage() {
  const radius = Math.round(LOGO_SIZE * 0.22)
  const logo = await roundedLogo(LOGO_SIZE, radius)

  // Dégradé bleu un cran plus clair que le fond navy d’origine
  const background = Buffer.from(`
    <svg width="${OG_WIDTH}" height="${OG_HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#2f5fad"/>
          <stop offset="45%" style="stop-color:#1e4580"/>
          <stop offset="100%" style="stop-color:#163566"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#bg)"/>
      <text x="600" y="500" text-anchor="middle" fill="#F5E6A8" font-family="Georgia, Times, serif" font-size="40" font-weight="700">KOBE Corporation</text>
      <text x="600" y="545" text-anchor="middle" fill="rgba(255,255,255,0.85)" font-family="Arial, Helvetica, sans-serif" font-size="24">Build Your Own Legacy</text>
    </svg>
  `)

  const outPath = path.join(publicDir, 'og-image.png')
  await sharp(background)
    .composite([
      {
        input: logo,
        top: Math.round((OG_HEIGHT - LOGO_SIZE) / 2) - 50,
        left: Math.round((OG_WIDTH - LOGO_SIZE) / 2),
      },
    ])
    .png({ quality: 90, compressionLevel: 8 })
    .toFile(outPath)

  console.log(`✓ og-image.png (${OG_WIDTH}×${OG_HEIGHT}, radius=${radius})`)
  return outPath
}

async function generateAppleTouchIcon() {
  const source = (await exists(faviconPngPath)) ? faviconPngPath : logoPath
  const outPath = path.join(publicDir, 'apple-touch-icon.png')
  await sharp(source)
    .resize(180, 180, { fit: 'cover' })
    .png()
    .toFile(outPath)
  console.log('✓ apple-touch-icon.png (180×180)')
}

async function ensureFaviconIco() {
  const source = (await exists(faviconPngPath)) ? faviconPngPath : logoPath
  const outPath = path.join(publicDir, 'favicon.ico')
  // Les navigateurs modernes acceptent un PNG servi sous .ico
  await sharp(source).resize(48, 48).png().toFile(outPath)
  console.log('✓ favicon.ico (48×48)')
}

async function generateBeeLoader() {
  if (!(await exists(mascotPath))) return
  if (await exists(beeLoaderPath)) {
    const [src, out] = await Promise.all([stat(mascotPath), stat(beeLoaderPath)])
    if (out.mtimeMs >= src.mtimeMs) return
  }
  await sharp(mascotPath)
    .resize({ width: BEE_LOADER_WIDTH })
    .png({ compressionLevel: 9 })
    .toFile(beeLoaderPath)
  console.log(`✓ kobe-bee-loader.png (${BEE_LOADER_WIDTH}px)`)
}

async function main() {
  if (!(await exists(logoPath))) {
    throw new Error(`Logo introuvable: ${logoPath}`)
  }

  await generateOgImage()
  await generateAppleTouchIcon()
  await ensureFaviconIco()
  await generateBeeLoader()
  console.log('Assets SEO Meta/Google générés.')
}

main().catch((error) => {
  console.error('Génération assets SEO échouée:', error)
  process.exit(1)
})
