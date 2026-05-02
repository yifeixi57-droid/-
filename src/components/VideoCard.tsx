import { Play } from 'lucide-react';
import type { MouseEvent } from 'react';
import type { VideoItem } from '../types';

interface VideoCardProps {
  key?: string;
  video: VideoItem;
  onClick?: (video: VideoItem) => void;
}

export function VideoCard({ video, onClick }: VideoCardProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onClick) return;

    event.preventDefault();
    onClick(video);
  };

  return (
    <a href={video.link} target="_blank" rel="noreferrer" onClick={handleClick}
       className={`relative block overflow-hidden rounded-[16px] group border border-white/5 bg-[#14161E] shrink-0 ${video.className || ''}`}>
       <img src={video.img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={video.title} />
       <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none"></div>
       
       {video.tag && (
         <div className="absolute top-3 left-3 bg-[#1A1A1A]/60 backdrop-blur-md text-gray-200 text-[10px] px-2.5 py-1 rounded-full pointer-events-none border border-white/10">
           {video.tag}
         </div>
       )}
       
       <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
         <div className="w-[38px] h-[38px] rounded-full bg-white/20 backdrop-blur-md shadow-2xl flex items-center justify-center border border-white/30 transition-transform group-hover:scale-110">
           <Play size={16} fill="white" className="text-white ml-0.5" />
         </div>
       </div>
       
       <div className="absolute bottom-3 left-4 right-4 text-white pointer-events-none">
          <h3 className="text-[13px] font-medium leading-[1.3] break-words whitespace-pre-wrap shadow-black/50 drop-shadow-md">{video.title}</h3>
          {video.subtitle && <p className="text-[10px] text-gray-400 mt-1.5 drop-shadow-md">{video.subtitle}</p>}
       </div>
    </a>
  );
}
