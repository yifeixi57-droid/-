import { Activity, Palette, Volume2, Cpu } from 'lucide-react';

export function SkillTags() {
  return (
    <div className="flex justify-between items-center text-[11px] text-gray-400 my-5 overflow-x-auto hide-scrollbar whitespace-nowrap gap-4">
      <div className="flex items-center gap-1.5"><Activity size={14}/> 节奏剪辑</div>
      <div className="flex items-center gap-1.5"><Palette size={14}/> 汽车质感调色</div>
      <div className="flex items-center gap-1.5"><Volume2 size={14}/> 声音设计</div>
      <div className="flex items-center gap-1.5"><Cpu size={14}/> AIGC辅助创意</div>
    </div>
  );
}
