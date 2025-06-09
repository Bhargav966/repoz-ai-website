import React, { useEffect, useState } from 'react';
import { Search, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/Footer';

interface VideoData {
  video_id: string;
  title: string;
  embed_url: string;
  description: string;
  isPlaceholder?: boolean;
}

// VideoCard Component
const VideoCard: React.FC<{
  video: VideoData;
  isPlaceholder?: boolean;
}> = ({ video, isPlaceholder = false }) => (
  <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 bg-card h-full">
    <CardHeader className="p-0">
      <div className="relative aspect-video bg-muted/20">
        {!isPlaceholder && video.embed_url ? (
          <iframe
            src={video.embed_url}
            title={video.title}
            className="w-full h-full rounded-t-lg border-0"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted/30 rounded-t-lg">
            <Video className="w-12 h-12 text-muted-foreground/50" />
          </div>
        )}
      </div>
    </CardHeader>
    <CardContent className="p-4">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
          <Video className="w-4 h-4 text-muted-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-sm line-clamp-2 mb-1 leading-tight">
            {video.title}
          </h3>
          <p className="text-xs text-muted-foreground mb-1">
            Repoz.AI
          </p>
        </div>
      </div>
    </CardContent>
  </Card>
);

// VideoSection Component
const VideoSection: React.FC<{
  videos: VideoData[];
  title?: string;
}> = ({ videos, title = "For You" }) => {
  const createPlaceholders = (count: number) => {
    return Array(count).fill(null).map((_, index) => ({
      video_id: `placeholder-${index}`,
      title: 'Coming Soon',
      embed_url: '',
      description: '',
      isPlaceholder: true
    }));
  };

  const createVideoRows = () => {
    const rows = [];
    const videosPerRow = 4;

    const fullVideos = [...videos];

    for (let i = 0; i < fullVideos.length; i += videosPerRow) {
      const row = fullVideos.slice(i, i + videosPerRow);

      // Insert featured video in second row if it exists
      if (i === videosPerRow && videos.length > 0) {
        row.unshift(videos[0]); // Duplicate featured video
        if (row.length > videosPerRow) {
          row.pop(); // keep only 4 per row
        }
      }

      // Fill with placeholders if needed
      if (row.length < videosPerRow) {
        const placeholders = createPlaceholders(videosPerRow - row.length);
        row.push(...placeholders);
      }

      rows.push(row);
    }

    // Fallback if no videos
    if (rows.length === 0) {
      rows.push(createPlaceholders(videosPerRow));
    }

    return rows;
  };

  const videoRows = createVideoRows();

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-red-500 rounded-sm flex items-center justify-center">
          <Video className="w-3 h-3 text-white" />
        </div>
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>

      {videoRows.map((rowVideos, rowIndex) => (
        <div key={`row-${rowIndex}`} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {rowVideos.map((video, videoIndex) => (
            <VideoCard
              key={video.video_id || `row-${rowIndex}-video-${videoIndex}`}
              video={video}
              isPlaceholder={video.isPlaceholder}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

const Demo = () => {
  const [videos, setVideos] = useState<VideoData[]>([]);
  const [loading, setLoading] = useState(true);

  

  useEffect(() => {
    getVideos();
  }, []);

  async function getVideos() {
    try {
      setLoading(true);
      const res = await fetch("https://agentic-workflow-1f0f4ce3fa8c.herokuapp.com/youtube/videos");
      const data = await res.json();
      console.log('API Response:', data);

      if (data && data.videos && Array.isArray(data.videos)) {
        setVideos(data.videos.reverse());
      } else {
        setVideos([]);
      }
    } catch (error) {
      console.error('Error fetching videos:', error);
      setVideos([]);
    } finally {
      setLoading(false);
    }
  }

  const featuredVideo = videos.length > 0 ? videos[0] : null;

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="text-center py-12">
          <p className="text-xl text-black">Loading videos...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-[8%]">
        {/* Featured Video */}
        {featuredVideo && (
          <div className="grid lg:grid-cols-3 gap-6 mb-12">
            <div className="lg:col-span-2">
              <Card className="overflow-hidden">
                <CardHeader className="p-0">
                  <div className="relative aspect-video bg-muted">
                    <iframe
                      src={featuredVideo.embed_url}
                      title={featuredVideo.title}
                      className="w-full h-full border-0"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </CardHeader>
              </Card>
            </div>

            <div className="space-y-4">
              <h1 className="text-xl font-semibold line-clamp-3 leading-tight">
                {featuredVideo.title}
              </h1>

              <div className="space-y-3">
                
                
                {featuredVideo.description || "No description available."}
              </div>
                <div className='space-y-3'>
                  <a
                    href={featuredVideo.embed_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    Watch Video
                    <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 7l-10 10M17 17V7H7" />
                    </svg>
                  </a>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Grid */}
        <VideoSection videos={videos} title="For You" />
      </div>

      <Footer />
    </div>
  );
};

export default Demo;
