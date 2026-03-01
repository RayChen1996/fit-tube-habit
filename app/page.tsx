import Link from 'next/link';
import { markCompleteAction } from './actions';
import { SmartAdd } from '@/components/smart-add';
import { YoutubePlayer } from '@/components/youtube-player';
import { getRecentVideos, getTodayWorkout } from '@/lib/data';

export default async function HomePage() {
  const [{ video, preferredCategory }, recent] = await Promise.all([getTodayWorkout(), getRecentVideos(4)]);
  const oddEven = new Date().getDate() % 2 === 1 ? 'Odd' : 'Even';

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-4 p-4">
      <section className="card p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">DailyFit Habits</h1>
            <p className="text-sm text-white/70">{oddEven} Day • {preferredCategory}</p>
          </div>
          <SmartAdd />
        </div>
      </section>

      <section className="card p-4">
        <h2 className="text-lg font-semibold">Today&apos;s Workout</h2>
        {video ? (
          <div className="mt-3 space-y-3">
            <YoutubePlayer videoId={video.videoId} />
            <div>
              <p className="font-semibold">{video.title}</p>
              <p className="text-sm text-white/70">{video.category} • {video.lastPlayedDate ? `上次完成：${new Date(video.lastPlayedDate).toLocaleDateString()}` : '今天還沒打卡'}</p>
            </div>
            <form action={markCompleteAction}>
              <input type="hidden" name="id" value={video._id} />
              <button className="w-full rounded-xl bg-accent p-3 font-bold text-black">完成運動</button>
            </form>
          </div>
        ) : (
          <p className="mt-3 text-sm text-white/70">尚未有影片，先透過 Smart Add 加入你的第一支運動影片。</p>
        )}
      </section>

      <section className="card p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recently Added</h2>
          <Link href="/library" className="text-sm text-accent">See all</Link>
        </div>
        <ul className="space-y-2">
          {recent.map((item) => (
            <li key={item._id} className="rounded-xl border border-white/10 p-3">
              <p className="font-medium">{item.title}</p>
              <p className="text-sm text-white/60">{item.category} • {new Date(item.createdAt).toLocaleDateString()}</p>
            </li>
          ))}
          {recent.length === 0 ? <li className="text-sm text-white/60">還沒有影片資料。</li> : null}
        </ul>
      </section>

      <section className="card p-4 text-sm text-white/70">
        <h3 className="font-semibold text-white">提醒通知（PWA 加分）</h3>
        <p className="mt-1">可在後續串接 Web Push（每天 19:00）與 MongoDB/App Services Trigger，當連續三天未打卡時發送提醒。</p>
      </section>
    </main>
  );
}
