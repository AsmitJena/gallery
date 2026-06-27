import { supabase } from '@/lib/supabase'

export default async function Home() {
  const { data: files, error } = await supabase.storage.from('Media').list()

  console.log('FILES:', files)
  console.log('ERROR:', error)

  const media = files
    ?.filter(f => !f.name.startsWith('.'))
    .map(f => ({
      name: f.name,
      url: supabase.storage.from('Media').getPublicUrl(f.name).data.publicUrl,
      isVideo: /\.(mp4|mov|webm)$/i.test(f.name)
    }))

  return (
    <main style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', padding: '2rem' }}>
      {media?.map(item => (
        item.isVideo
          ? <video key={item.name} src={item.url} controls width="100%" />
          : <img key={item.name} src={item.url} alt={item.name} width="100%" />
      ))}
    </main>
  )
}
