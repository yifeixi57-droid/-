import { useState } from 'react';
import { Home } from './components/Home';
import { Gallery } from './components/Gallery';
import { VideoDetail } from './components/VideoDetail';
import type { VideoItem } from './types';

export default function App() {
  const [view, setView] = useState<'home' | 'gallery'>('home');
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  if (selectedVideo) {
    return (
      <div className="bg-[#05060A] min-h-screen font-sans antialiased text-white selection:bg-white/20 w-full overflow-x-hidden">
        <VideoDetail video={selectedVideo} onBack={() => setSelectedVideo(null)} />
      </div>
    );
  }

  return (
    <div className="bg-[#05060A] min-h-screen font-sans antialiased text-white selection:bg-white/20 w-full overflow-x-hidden">
       {view === 'home' ? (
         <Home onGoGallery={() => setView('gallery')} onSelectVideo={setSelectedVideo} />
       ) : (
         <Gallery onBack={() => setView('home')} />
       )}
    </div>
  );
}
