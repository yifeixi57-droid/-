import { ChevronLeft, Play, Target, Lightbulb, CheckCircle2 } from 'lucide-react';
import type { VideoItem } from '../types';

interface VideoDetailProps {
  video: VideoItem;
  onBack: () => void;
}

export function VideoDetail({ video, onBack }: VideoDetailProps) {
  return (
    <div className="portfolio-screen min-h-screen text-white p-5 flex flex-col relative max-w-md mx-auto w-full pb-10">
      <div className="portfolio-stickers" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div className="flex items-center justify-between mt-2 mb-6">
         <button onClick={onBack} className="p-2 -ml-2 text-gray-400 hover:text-white transition-colors">
           <ChevronLeft size={28} strokeWidth={1.5} />
         </button>
         <div className="text-[10px] text-gray-500 tracking-[0.1em] font-medium mr-4">PROJECT DETAIL</div>
         <div className="w-8"></div>
       </div>

       <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-8 border border-white/10 shrink-0">
         <img src={video.img} alt={video.title} className="w-full h-full object-cover" />
         <a href={video.link} target="_blank" rel="noreferrer" className="absolute inset-0 bg-black/40 flex items-center justify-center group hover:bg-black/30 transition-colors">
           <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform shadow-2xl">
             <Play size={24} fill="white" className="text-white ml-1" />
           </div>
         </a>
       </div>

       <h1 className="text-[28px] font-bold mb-2 leading-tight">{video.title}</h1>
       {video.subtitle && <p className="text-[#A0A5B5] text-[13px] mb-8">{video.subtitle}</p>}

       {video.details && (
         <div className="flex flex-col gap-4">
           <div className="bg-[#11151D]/72 p-5 rounded-[16px] border border-white/10 shadow-[0_18px_42px_rgba(0,0,0,0.22)]">
             <div className="flex items-center gap-2 mb-3 text-blue-400">
               <Target size={18} />
               <h3 className="font-medium text-[15px]">内容定位</h3>
             </div>
             <p className="text-[#A0A5B5] text-[13px] leading-relaxed">{video.details.positioning}</p>
           </div>

           <div className="bg-[#11151D]/72 p-5 rounded-[16px] border border-white/10 shadow-[0_18px_42px_rgba(0,0,0,0.22)]">
             <div className="flex items-center gap-2 mb-3 text-orange-400">
               <Lightbulb size={18} />
               <h3 className="font-medium text-[15px]">判断</h3>
             </div>
             <p className="text-[#A0A5B5] text-[13px] leading-relaxed">{video.details.judgment}</p>
           </div>

           <div className="bg-[#11151D]/72 p-5 rounded-[16px] border border-white/10 shadow-[0_18px_42px_rgba(0,0,0,0.22)]">
             <div className="flex items-center gap-2 mb-3 text-emerald-400">
               <CheckCircle2 size={18} />
               <h3 className="font-medium text-[15px]">解决</h3>
             </div>
             <p className="text-[#A0A5B5] text-[13px] leading-relaxed">{video.details.solution}</p>
           </div>
         </div>
       )}
    </div>
  );
}
