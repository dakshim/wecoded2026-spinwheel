'use client';

import React, { useMemo } from 'react';
import Avatar from './Avatar';

const HAIR_TYPES = [
  'h_longhair', 'h_longhairbob', 'h_longhaircurly', 'h_longhaircurvy', 'h_longhairdread',
  'h_nottoolong', 'h_miawallace', 'h_longhairstraight', 'h_longhairstraight2', 'h_shorthairshaggy',
  'h_hairbun', 'h_shorthairdreads', 'h_shorthairdreads2', 'h_shorthairfrizzle', 'h_shorthaircurly',
  'h_shorthairflat', 'h_shorthairround', 'h_shorthairwaved', 'h_shorthairsides'
];

const ACCESSORIES_TYPES = ['a_earring1', 'a_earring2', 'a_earring3', ''];

const HAIR_COLORS = ['#E8B18D', '#BF916F', '#724130', '#4A312C', '#241C16', '#F5A76E', '#FFB899', '#B55239', '#8D3830', '#D6B370'];

const CLOTHE_TYPES = ['c_blazer', 'c_sweater', 'c_vneck', 'c_overall', 'c_hoodie'];

// Filtered to happy/normal expressions only
const EYE_TYPES = ['e_default', 'e_happy', 'e_close', 'e_hearts', 'e_wink', 'e_winkwacky', 'e_surprised', 'e_side', 'e_squint'];

const EYEBROW_TYPES = ['eb_default', 'eb_default2', 'eb_raised', 'eb_updown', 'eb_updown2'];

const MOUTH_TYPES = ['m_twinkle', 'm_tongue', 'm_smile', 'm_serious', 'm_eating', 'm_default'];

const SKIN_COLORS = ['#EDB98A', '#D08B5B', '#AE5D29', '#69351D', '#F8D2AD', '#FADDC1'];

const FABRIC_COLORS = ['#BB9BF1', '#7289DA', '#43B581', '#FAA61A', '#F04747', '#5B5B5B', '#4C6EF5', '#FAB005', '#15AABF', '#82C91E'];

// Generate exactly 16 unique face types to reuse
const PRESET_AVATARS = Array.from({ length: 16 }, (_, i) => ({
  hairBack: HAIR_TYPES[i % HAIR_TYPES.length],
  hairFront: HAIR_TYPES[i % HAIR_TYPES.length],
  accessories: ACCESSORIES_TYPES[i % ACCESSORIES_TYPES.length],
  hairColor1: HAIR_COLORS[i % HAIR_COLORS.length],
  hairColor2: HAIR_COLORS[i % HAIR_COLORS.length],
  cloth: CLOTHE_TYPES[i % CLOTHE_TYPES.length],
  fabricColor: FABRIC_COLORS[i % FABRIC_COLORS.length],
  eyes: EYE_TYPES[i % EYE_TYPES.length],
  eyebrows: EYEBROW_TYPES[i % EYEBROW_TYPES.length],
  mouth: MOUTH_TYPES[i % MOUTH_TYPES.length],
  skinColor: SKIN_COLORS[(i * 3) % SKIN_COLORS.length],
}));

const ScrollingAvatarRow = ({ configs, direction, delay }: { configs: any[], direction: 'left' | 'right', delay: string }) => {
  // Use a doubled list for seamless scrolling
  const list = useMemo(() => [...configs, ...configs], [configs]);

  return (
    <div className="flex whitespace-nowrap overflow-hidden py-1 select-none pointer-events-none">
      <div
        className={`flex gap-4 md:gap-8 px-2 md:px-4 ${direction === 'left' ? 'animate-scroll-left' : 'animate-scroll-right'
          }`}
        style={{
          animationDuration: '60s',
          animationDelay: delay
        }}
      >
        {list.map((config, i) => (
          <div key={i} className="w-16 h-16 md:w-28 md:h-28 flex-shrink-0  opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <Avatar
              {...config}
              className="w-full h-full" style={{ contentVisiblity:'auto' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default function AvatarBackground() {
  const rows = useMemo(() => {
    const result = [];
    for (let i = 0; i < 6; i++) {
      // Pick 12 avatars for each row from the 16 presets, with some rotation
      const rowConfigs = [];
      for (let j = 0; j < 12; j++) {
        rowConfigs.push(PRESET_AVATARS[(i * 3 + j) % PRESET_AVATARS.length]);
      }
      result.push(rowConfigs);
    }
    return result;
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 flex flex-col justify-around py-4 bg-[#050505]" aria-hidden="true">
      {rows.map((rowConfigs, i) => (
        <ScrollingAvatarRow
          key={i}
          configs={rowConfigs}
          direction={i % 2 === 0 ? 'left' : 'right'}
          delay={`${i * -7}s`} // Negative delay to pre-fill the screen
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] opacity-60" />
    </div>
  );
}
