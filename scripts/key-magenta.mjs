/**
 * Détoure une image générée sur fond uni (magenta) → PNG transparent carré.
 * Usage : node scripts/key-magenta.mjs <entrée> <sortie.png> [taille=720]
 */
import sharp from 'sharp'

const [, , input, output, sizeArg] = process.argv
if (!input || !output) {
  console.error('Usage : node scripts/key-magenta.mjs <entrée> <sortie.png> [taille]')
  process.exit(1)
}
const SIZE = Number(sizeArg) || 720

const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const { width: W, height: H } = info
const px = (x, y) => (y * W + x) * 3

// Couleur de fond : moyenne des quatre coins
const samples = [[4, 4], [W - 5, 4], [4, H - 5], [W - 5, H - 5]]
const key = [0, 1, 2].map((c) => samples.reduce((s, [x, y]) => s + data[px(x, y) + c], 0) / samples.length)

const T1 = 70
const T2 = 150
const alpha = new Uint8Array(W * H)
for (let i = 0; i < W * H; i++) {
  const d = Math.hypot(data[i * 3] - key[0], data[i * 3 + 1] - key[1], data[i * 3 + 2] - key[2])
  alpha[i] = Math.round(255 * Math.min(1, Math.max(0, (d - T1) / (T2 - T1))))
}

// Érosion 1px : supprime le liseré coloré
const eroded = new Uint8Array(alpha)
for (let y = 1; y < H - 1; y++) {
  for (let x = 1; x < W - 1; x++) {
    let m = 255
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) m = Math.min(m, alpha[(y + dy) * W + x + dx])
    eroded[y * W + x] = m
  }
}

// Près des bords (≤ 3px d’un pixel transparent) : retirer la contamination magenta
const out = Buffer.alloc(W * H * 4)
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = y * W + x
    let r = data[i * 3]
    const g = data[i * 3 + 1]
    let b = data[i * 3 + 2]
    const a = eroded[i]
    let nearEdge = a < 255
    for (let dy = -3; dy <= 3 && !nearEdge; dy++) {
      for (let dx = -3; dx <= 3; dx++) {
        const xx = x + dx
        const yy = y + dy
        if (xx >= 0 && yy >= 0 && xx < W && yy < H && eroded[yy * W + xx] < 128) {
          nearEdge = true
          break
        }
      }
    }
    if (nearEdge) {
      const spill = Math.min(r, b) - g
      if (spill > 0) {
        r -= spill
        b -= spill
      }
    }
    out[i * 4] = r
    out[i * 4 + 1] = g
    out[i * 4 + 2] = b
    out[i * 4 + 3] = a
  }
}

const keyed = await sharp(out, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer()
await sharp(keyed)
  .trim({ threshold: 1 })
  .resize(SIZE, SIZE, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png({ compressionLevel: 9 })
  .toFile(output)

console.log(`✓ ${output} (${SIZE}×${SIZE}, fond ${key.map(Math.round).join(',')} retiré)`)
