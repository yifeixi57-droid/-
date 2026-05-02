import { Play } from 'lucide-react';
import { videos } from '../data';
import { VideoCard } from './VideoCard';
import { SkillTags } from './SkillTags';
import type { VideoItem } from '../types';

interface HomeProps {
  onGoGallery: () => void;
  onSelectVideo: (v: VideoItem) => void;
}

export function Home({ onGoGallery, onSelectVideo }: HomeProps) {
  return (
    <div className="portfolio-screen min-h-screen text-white p-6 flex flex-col relative max-w-md mx-auto w-full">
      <div className="portfolio-stickers" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div className="mt-8 mb-6">
        <h1 className="text-[2.5rem] font-bold tracking-tight leading-[1.1] mb-5 whitespace-pre-wrap">
          汽车品牌内容{'\n'}剪辑与视觉创作
        </h1>
        <p className="text-[13px] text-[#A0A5B5] mb-8 leading-relaxed">
          聚焦汽车品牌影像、社媒内容与视觉叙事表达
        </p>

        <div className="flex gap-4">
          <button onClick={onGoGallery} className="flex-1 bg-[#F1F3F4] text-black py-4 rounded-xl font-semibold flex items-center justify-center gap-2 text-[14px] shadow-[0_18px_38px_rgba(0,0,0,0.24)]">
             <Play fill="currentColor" size={16} className="-ml-1" /> 更多作品
          </button>
          <button className="flex-1 bg-[#11151D]/65 border border-white/10 text-[#B0B8C2] py-4 rounded-xl font-semibold flex items-center justify-center gap-2 text-[14px] hover:bg-white/5 transition-colors">
             <Play fill="currentColor" size={16} className="-ml-1" /> 技能描述
          </button>
        </div>
      </div>

      <SkillTags />

      <div className="flex flex-col gap-4 mt-2 pb-10">
         {videos.brand.map(v => (
           <VideoCard key={v.id} video={v} onClick={onSelectVideo} />
         ))}

         <div className="grid grid-cols-2 gap-4">
           {videos.socialHome.map(v => (
             <VideoCard key={v.id} video={v} onClick={onSelectVideo} />
           ))}
         </div>
      </div>

      <div className="mt-auto pb-4 pt-4 flex items-center justify-center gap-4 text-gray-500 text-[11px]">
         <div className="h-px bg-gray-800 flex-1"></div>
         <p className="tracking-wide">用影像 传递汽车的魅力与故事</p>
         <div className="h-px bg-gray-800 flex-1"></div>
      </div>
    </div>
  );
}
