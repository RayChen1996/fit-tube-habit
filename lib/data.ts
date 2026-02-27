import { ObjectId } from 'mongodb';
import { getDb } from './mongodb';
import type { VideoItem, WorkoutCategory } from './types';

const COLLECTION = 'videos';

type VideoDocument = Omit<VideoItem, '_id'> & { _id: ObjectId };

function normalize(doc: VideoDocument): VideoItem {
  return {
    ...doc,
    _id: doc._id.toString()
  };
}

export async function getTodayWorkout() {
  const db = await getDb();
  const today = new Date();
  const preferredCategory: WorkoutCategory = today.getDate() % 2 === 1 ? 'Power' : 'Stretch';

  let video = await db.collection<VideoDocument>(COLLECTION).findOne(
    { category: preferredCategory },
    { sort: { createdAt: -1 } }
  );

  if (!video) {
    video = await db.collection<VideoDocument>(COLLECTION).findOne({}, { sort: { createdAt: -1 } });
  }

  return {
    preferredCategory,
    video: video ? normalize(video) : null
  };
}

export async function getRecentVideos(limit = 8) {
  const db = await getDb();
  const rows = await db
    .collection<VideoDocument>(COLLECTION)
    .find({})
    .sort({ createdAt: -1 })
    .limit(limit)
    .toArray();

  return rows.map(normalize);
}

export async function getVideosByCategory(category?: WorkoutCategory) {
  const db = await getDb();
  const query = category ? { category } : {};
  const rows = await db.collection<VideoDocument>(COLLECTION).find(query).sort({ createdAt: -1 }).toArray();
  return rows.map(normalize);
}
