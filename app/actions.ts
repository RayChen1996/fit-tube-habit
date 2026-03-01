'use server';

import { ObjectId } from 'mongodb';
import { revalidatePath } from 'next/cache';
import { getDb } from '@/lib/mongodb';
import { extractVideoId } from '@/lib/youtube';
import type { VideoItem, WorkoutCategory } from '@/lib/types';

const COLLECTION = 'videos';

export async function saveVideoAction(formData: FormData) {
  const rawUrl = String(formData.get('url') ?? '').trim();
  const category = String(formData.get('category') ?? 'Power') as WorkoutCategory;
  const title = String(formData.get('title') ?? '').trim();

  const videoId = extractVideoId(rawUrl);

  if (!videoId) {
    return { ok: false, message: '無法解析 YouTube 影片 ID，請確認連結格式。' };
  }

  const db = await getDb();
  const payload: VideoItem = {
    url: rawUrl,
    videoId,
    category,
    title: title || 'Untitled workout video',
    createdAt: new Date()
  };

  await db.collection(COLLECTION).insertOne(payload);
  revalidatePath('/');
  revalidatePath('/library');
  return { ok: true, message: '影片已儲存到 DailyFit ✅' };
}

export async function markCompleteAction(formData: FormData) {
  const id = String(formData.get('id') ?? '');
  if (!ObjectId.isValid(id)) {
    return { ok: false, message: '影片識別碼無效。' };
  }

  const db = await getDb();
  await db.collection(COLLECTION).updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        lastPlayedDate: new Date()
      }
    }
  );

  revalidatePath('/');
  return { ok: true, message: '已完成打卡，持續保持！' };
}

export async function deleteVideoAction(formData: FormData) {
  const id = String(formData.get('id') ?? '');
  if (!ObjectId.isValid(id)) {
    return { ok: false, message: '影片識別碼無效。' };
  }

  const db = await getDb();
  await db.collection(COLLECTION).deleteOne({ _id: new ObjectId(id) });
  revalidatePath('/library');
  revalidatePath('/');

  return { ok: true, message: '已刪除影片。' };
}
