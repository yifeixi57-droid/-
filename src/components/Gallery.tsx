import { ChevronLeft } from 'lucide-react';
import { useState } from 'react';
import { videos } from '../data';
import { VideoCard } from './VideoCard';
import { SkillTags } from './SkillTags';
import { motion, AnimatePresence } from 'motion/react';

interface GalleryProps {
  onBack: () => void;
}

export function Gallery({ onBack }: GalleryProps) {
  const [page, setPage] = useState(0);

  const handleNext = () => setPage(p => (p + 1) % 3);

  return (
    <div className="portfolio-screen min-h-screen text-white p-5 flex flex-col relative max-w-md mx-auto w-full">
       <div className="portfolio-stickers" aria-hidden="true">
         <span></span>
         <span></span>
         <span></span>
       </div>
       <div className="flex items-center justify-between mt-2 mb-4">
         <button onClick={onBack} className="p-2 -ml-2 text-gray-400 hover:text-white transition-colors">
           <ChevronLeft size={28} strokeWidth={1.5} />
         </button>
         <div className="text-[10px] text-gray-500 tracking-[0.1em] font-medium mr-4">AUTO VISUAL PORTFOLIO / 2025</div>
         <div className="w-8"></div>
       </div>

       <div className="flex justify-between items-end mb-8 px-1">
         <div>
           <h1 className="text-[32px] font-bold leading-none mb-3">更多作品</h1>
           <p className="text-[12px] text-[#888C96]">品牌短片与社媒短视频项目归档</p>
         </div>
         <div className="text-gray-500 text-sm mb-1"><span className="text-white font-medium text-lg">{page + 1}</span> / 3</div>
       </div>

       <div className="flex gap-3 mb-2">
         <button onClick={handleNext} className="flex-1 bg-[#F1F3F4] text-black py-3 rounded-[12px] text-[14px] font-medium shadow-[0_14px_30px_rgba(0,0,0,0.22)]">下一页</button>
         <button onClick={onBack} className="flex-1 bg-[#11151D]/65 border border-white/10 text-[#B0B5C4] py-3 rounded-[12px] text-[14px] font-medium hover:bg-white/5 transition-colors">返回</button>
       </div>

       <SkillTags />

       {/* Tap area to advance pagination */}
       <div className="flex-1 relative pb-6">
         <AnimatePresence mode="wait">
           <motion.div
             key={page}
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             exit={{ opacity: 0, x: -20 }}
             transition={{ duration: 0.3, ease: 'easeInOut' }}
             className="grid grid-cols-2 gap-3"
           >
             {videos.galleryPages[page].map(v => (
                <div key={v.id} onClick={(e) => { e.stopPropagation(); }}>
                  <VideoCard video={v} />
                </div>
             ))}
           </motion.div>
         </AnimatePresence>
       </div>
    </div>
  );
}
