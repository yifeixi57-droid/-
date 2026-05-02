import { VideoItem } from './types';

export const videos: { brand: VideoItem[], socialHome: VideoItem[], galleryPages: VideoItem[][] } = {
  brand: [
    { 
      id: 'b1', 
      title: '9X 拍 8X', 
      subtitle: '品牌视频', 
      link: 'https://v.douyin.com/nH9YzwUNMEw/', 
      tag: '负责: 剪辑 / 调色', 
      img: '/covers/b1.png', 
      className: 'aspect-[16/7]',
      details: {
        positioning: '展示极氪 9X 与 8X 的高端质感与性能，通过镜头语言传递汽车品牌的视觉张力与高级感。',
        judgment: '需要通过极具张力的画面和精准的音乐节奏来凸显产品力，同时保证品牌特有的色彩质感。',
        solution: '采用快速且有冲击力的节奏剪辑配合重低音效，以及特定色调强化金属质感，实现视觉与听觉的双重震撼。'
      }
    },
    { 
      id: 'b2', 
      title: '火星24小时', 
      subtitle: '品牌宣传', 
      link: 'https://www.xinpianchang.com/a13241333?from=webShare&channel=copyLink', 
      tag: '负责: 剪辑 / 调色', 
      img: '/covers/b2.png', 
      className: 'aspect-[16/7]',
      details: {
        positioning: '展示火星24小时项目在广袤自然环境中的探索精神与机械美感。',
        judgment: '需要在壮阔的自然风光中体现汽车的硬朗线条，并在剪辑上增强画面的视觉张力。',
        solution: '结合大远景与车辆特写，运用沉稳的调色风格，强化光影对比，营造史诗感。'
      }
    },
  ],
  socialHome: [
    { 
      id: 's1', 
      title: '蔚来-糯尔摩斯探长', 
      link: 'https://v.douyin.com/H9udFHzGYaE/', 
      img: '/covers/s1.png', 
      className: 'aspect-square',
      details: {
        positioning: '以趣味侦探故事的形式展示蔚来品牌的功能与科技属性。',
        judgment: '需融合悬疑与趣味性，吸引年轻社媒用户，生动直观地呈现产品卖点。',
        solution: '使用明快紧凑的剪辑节奏，配合俏皮的悬疑背景音效，强调内容的趣味互动性。'
      }
    },
    { 
      id: 's2', 
      title: '极氪 MIX emoji 全知道', 
      link: 'https://v.douyin.com/10wC_FQHMwo/', 
      img: '/covers/s2.png', 
      className: 'aspect-square',
      details: {
        positioning: '通过有趣的emoji元素向社媒用户普及极氪 MIX 的趣味功能与设计亮点。',
        judgment: '信息量大但需要轻松化表达，避免枯燥的参数罗列，必须契合年轻干练的社交语境。',
        solution: '采用强烈的图形化和动画元素，运用短平快的社媒剪辑风格，色彩搭配丰富明亮。'
      }
    },
  ],
  galleryPages: [
    [
      { id: 'g1_1', title: 'AI-焕新极氪 001\n一起进入复古世界', link: 'https://v.douyin.com/6o8sJrtsatU/', img: '/covers/original/g1_1.webp', className: 'aspect-[4/5]' },
      { id: 'g1_2', title: '极氪像素风世界', link: 'https://v.douyin.com/JQYC1RqAHiw/', img: '/covers/original/g1_2.webp', className: 'aspect-[4/5]' },
      { id: 'g1_3', title: '极氪户外季出发玩一夏', link: 'https://v.douyin.com/llw10evyDNs/', img: '/covers/original/g1_3.webp', className: 'aspect-[4/5]' },
      { id: 'g1_4', title: '极氪&佳明户外游戏', link: 'https://v.douyin.com/pseA9PS8huw/', img: '/covers/original/g1_4.webp', className: 'aspect-[4/5]' },
      { id: 'g1_5', title: '六一儿童节把童年梦想开向现实', link: 'https://v.douyin.com/BQPaR7YrVi0/', className: 'aspect-[4/5]', img: '/covers/original/g1_5.webp' },
      { id: 'g2_2', title: '焕新极氪 7X 多色可选', link: 'https://v.douyin.com/4DWtvLpaUU4/', img: '/covers/original/g2_2.webp', className: 'aspect-[4/5]' },
    ],
    [
      { id: 'g2_1', title: '极氪 9X 暗夜紫', link: 'https://v.douyin.com/qYSy5L_0GhU/', img: '/covers/original/g2_1.webp', className: 'aspect-[4/5]' },
      { id: 'g2_3', title: '极氪车模集结 2026 倒计时', link: 'https://v.douyin.com/quQnWsZt6UY/', img: '/covers/original/g2_3.webp', className: 'aspect-[4/5]' },
      { id: 'g2_4', title: '极氪&佳明预告', link: 'https://v.douyin.com/rewEi9_tYC8/', img: '/covers/original/g2_4.webp', className: 'aspect-[4/5]' },
      { id: 'g2_5', title: '成都车展动动手指一起解锁', link: 'https://v.douyin.com/SyvFroETyd8/', className: 'aspect-[4/5]', img: '/covers/original/g2_5.webp' },
    ],
    [
      { id: 'g3_1', title: '记录车窗外的世界', link: 'https://v.douyin.com/SIlnfnc_nS4/', img: '/covers/original/g3_1.webp', className: 'aspect-[4/5]' },
      { id: 'g3_2', title: '极氪陪你看遍人间颜色', link: 'https://v.douyin.com/OZlmEt3Z7a0/', img: '/covers/original/g3_2.webp', className: 'aspect-[4/5]' },
      { id: 'g3_3', title: '极氪车游记', link: 'https://v.douyin.com/AsXTYf2BStU/', className: 'col-span-2 aspect-[21/9]', img: '/covers/original/g3_3.webp' },
      { id: 'g3_4', title: '哈佛猛龙', link: 'https://www.xinpianchang.com/a13232406?from=webShare&channel=copyLink', className: 'col-span-2 aspect-[21/9]', img: 'https://images.unsplash.com/photo-1532980400000-75217ddcc275?w=800&q=80' },
    ]
  ]
};
