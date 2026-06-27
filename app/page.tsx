import { supabase } from '@/lib/supabase'
import Gallery from './Gallery'

export default async function Home() {
  const { data: countryFolders } = await supabase.storage.from('Media').list('countries')
  const countries = countryFolders?.filter(item => item.id === null).map(f => f.name) || []

  const sections = await Promise.all(
    countries.map(async (country) => {
      const path = `countries/${country}`
      const { data: files } = await supabase.storage.from('Media').list(path)
      const media = (files || [])
        .filter(f => !f.name.startsWith('.'))
        .map(f => ({
          name: f.name,
          url: supabase.storage.from('Media').getPublicUrl(`${path}/${f.name}`).data.publicUrl,
          isVideo: /\.(mp4|mov|webm)$/i.test(f.name)
        }))
      return { folder: country, media }
    })
  )

  return <Gallery sections={sections} />
}
