'use client';

import { useEffect, useState, useTransition } from 'react';
import { saveVideoAction } from '@/app/actions';
import { extractVideoId, isYoutubeUrl } from '@/lib/youtube';

export function SmartAdd() {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState<'Power' | 'Stretch'>('Power');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const onFocus = async () => {
      if (!navigator?.clipboard?.readText) {
        return;
      }

      try {
        const text = (await navigator.clipboard.readText()).trim();
        if (isYoutubeUrl(text) && extractVideoId(text)) {
          setUrl(text);
          setOpen(true);
        }
      } catch {
        // ignore clipboard permission errors
      }
    };

    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, []);

  const onSave = () => {
    const fd = new FormData();
    fd.set('url', url);
    fd.set('category', category);
    fd.set('title', title);

    startTransition(async () => {
      const res = await saveVideoAction(fd);
      setMessage(res.message);
      if (res.ok) {
        setOpen(false);
        setTitle('');
      }
    });
  };

  return (
    <>
      <button className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black" onClick={() => setOpen(true)}>
        + 新增影片
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="card w-full max-w-md p-5">
            <h2 className="text-xl font-bold">Smart Add</h2>
            <p className="mt-1 text-sm text-white/70">偵測到 YouTube 連結，是否存入今日運動？</p>
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="貼上 YouTube URL"
              className="mt-4 w-full rounded-xl border border-white/20 bg-black/20 p-3 text-sm"
            />
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="影片標題（選填）"
              className="mt-3 w-full rounded-xl border border-white/20 bg-black/20 p-3 text-sm"
            />
            <div className="mt-3 grid grid-cols-2 gap-2">
              {(['Power', 'Stretch'] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`rounded-xl border px-3 py-2 text-sm ${category === item ? 'border-accent bg-accent/15 text-accent' : 'border-white/20'}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="mt-5 flex gap-2">
              <button className="flex-1 rounded-xl border border-white/20 px-4 py-2" onClick={() => setOpen(false)}>
                取消
              </button>
              <button
                className="flex-1 rounded-xl bg-accent px-4 py-2 font-semibold text-black disabled:opacity-50"
                onClick={onSave}
                disabled={isPending || !url}
              >
                {isPending ? '儲存中...' : '儲存'}
              </button>
            </div>
            {message ? <p className="mt-3 text-sm text-accent">{message}</p> : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
