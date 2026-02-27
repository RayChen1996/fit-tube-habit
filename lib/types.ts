export type WorkoutCategory = 'Power' | 'Stretch';

export type VideoItem = {
  _id?: string;
  url: string;
  videoId: string;
  category: WorkoutCategory;
  title?: string;
  createdAt: Date;
  lastPlayedDate?: Date;
};
