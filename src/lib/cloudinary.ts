// Cloudinary image upload helper
// Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET in .env

export async function uploadImage(file: File, folder = 'sahr-products'): Promise<string> {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
  if (!cloudName) throw new Error('CLOUDINARY_CLOUD_NAME not configured')

  const formData = new FormData()
  formData.append('file', file)
  formData.append('upload_preset', 'sahr_unsigned') // Create this preset in Cloudinary dashboard
  formData.append('folder', folder)

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: 'POST',
    body: formData,
  })
  if (!res.ok) throw new Error('Image upload failed')
  const data = await res.json()
  return data.secure_url as string
}

export function getOptimizedUrl(url: string, options: { width?: number; height?: number; quality?: number } = {}): string {
  if (!url.includes('cloudinary.com')) return url
  const { width = 800, height, quality = 80 } = options
  const transforms = [`w_${width}`, `q_${quality}`, 'f_auto', 'c_fill']
  if (height) transforms.push(`h_${height}`)
  return url.replace('/upload/', `/upload/${transforms.join(',')}/`)
}
