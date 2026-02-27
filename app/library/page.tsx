import Link from 'next/link';
import { deleteVideoAction } from '@/app/actions';
import { getVideosByCategory } from '@/lib/data';

type Props = {
  searchParams: {
    category?: 'Power' | 'Stretch';
  };
};

export default async function LibraryPage({ searchParams }: Props) {
  const category = searchParams.category;
  const videos = await getVideosByCategory(category);

  return (
    <main className="mx-auto min-h-screen w-full max-w-md p-4">
      <section className="card p-4">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">Exercise Video Library</h1>
          <Link href="/" className="text-sm text-accent">Back</Link>
        </div>

        <div className="mb-4 flex gap-2 text-sm">
          <Link href="/library" className={`rounded-lg px-3 py-1 ${!category ? 'bg-accent text-black' : 'bg-white/10'}`}>All</Link>
          <Link href="/library?category=Power" className={`rounded-lg px-3 py-1 ${category === 'Power' ? 'bg-accent text-black' : 'bg-white/10'}`}>Power</Link>
          <Link href="/library?category=Stretch" className={`rounded-lg px-3 py-1 ${category === 'Stretch' ? 'bg-accent text-black' : 'bg-white/10'}`}>Stretch</Link>
        </div>

        <ul className="space-y-2">
          {videos.map((video) => (
            <li key={video._id} className="rounded-xl border border-white/10 p-3">
              <p className="font-semibold">{video.title}</p>
              <p className="text-xs text-white/60">{video.category} • {new Date(video.createdAt).toLocaleDateString()}</p>
              <div className="mt-2 flex gap-3 text-sm">
                <a href={video.url} target="_blank" className="text-accent" rel="noreferrer">Open URL</a>
                <form action={deleteVideoAction}>
                  <input type="hidden" name="id" value={video._id} />
                  <button className="text-red-300">Delete</button>
                </form>
              </div>
            </li>
          ))}
          {videos.length === 0 ? <li className="text-sm text-white/70">此分類沒有影片。</li> : null}
        </ul>
      </section>
    </main>
  );
}
