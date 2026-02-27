'use client';

type Props = {
  videoId: string;
};

export function YoutubePlayer({ videoId }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10">
      <iframe
        title="DailyFit Player"
        className="aspect-video w-full"
        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
