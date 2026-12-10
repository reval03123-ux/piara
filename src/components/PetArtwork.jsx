import React from 'react';

const PET_PALETTES = {
  zowski: {
    body: '#88D458',
    belly: '#EAFCD8',
    accent: '#FE7A3B',
    earInner: '#FFD0B5',
    cheek: '#FF9E7D',
  },
  mochi: {
    body: '#FFF8F0',
    belly: '#FFE9D6',
    accent: '#F59E7A',
    earInner: '#FFB5A7',
    cheek: '#FF9E9E',
  },
  kiko: {
    body: '#F27D3B',
    belly: '#FFF2E2',
    accent: '#581D00',
    earInner: '#FFD0B5',
    cheek: '#FF8566',
  },
  boba: {
    body: '#C68B59',
    belly: '#E6CCB2',
    accent: '#6F4E37',
    earInner: '#A47148',
    cheek: '#F4978E',
  },
  piko: {
    body: '#5C8EA8',
    belly: '#E9F4FF',
    accent: '#FE7A3B',
    earInner: '#87CEFF',
    cheek: '#FFB597',
  },
  nori: {
    body: '#65B849',
    belly: '#D4FFBA',
    accent: '#226301',
    earInner: '#91D96F',
    cheek: '#FF9E7D',
  },
};

export function PetArtwork({ petId, mood = 'Ceria', isSleeping = false, className = 'w-52 h-52' }) {
  const palette = PET_PALETTES[petId] || PET_PALETTES.zowski;
  const isSadOrHungry = mood === 'Lapar' || mood === 'Butuh Mandi';
  const isSleepy = isSleeping || mood === 'Mengantuk';

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label={`Ilustrasi 2D ${petId}`}
    >
      {/* Tail */}
      {(petId === 'zowski' || petId === 'kiko') && (
        <path
          d="M144 146 C176 140, 180 105, 160 95 C148 89, 142 106, 152 114 C160 120, 156 132, 140 135 Z"
          fill={palette.accent}
          stroke="#171D13"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      )}

      {/* Ears */}
      {petId === 'mochi' ? (
        <>
          <ellipse cx="72" cy="46" rx="14" ry="34" transform="rotate(-10 72 46)" fill={palette.body} stroke="#171D13" strokeWidth="4" />
          <ellipse cx="72" cy="48" rx="7" ry="22" transform="rotate(-10 72 48)" fill={palette.earInner} />
          <ellipse cx="128" cy="46" rx="14" ry="34" transform="rotate(10 128 46)" fill={palette.body} stroke="#171D13" strokeWidth="4" />
          <ellipse cx="128" cy="48" rx="7" ry="22" transform="rotate(10 128 48)" fill={palette.earInner} />
        </>
      ) : petId === 'nori' ? (
        <>
          <circle cx="68" cy="64" r="18" fill={palette.body} stroke="#171D13" strokeWidth="4" />
          <circle cx="132" cy="64" r="18" fill={palette.body} stroke="#171D13" strokeWidth="4" />
        </>
      ) : petId === 'boba' ? (
        <>
          <circle cx="62" cy="66" r="12" fill={palette.accent} stroke="#171D13" strokeWidth="4" />
          <circle cx="138" cy="66" r="12" fill={palette.accent} stroke="#171D13" strokeWidth="4" />
        </>
      ) : (
        <>
          <path d="M56 80 L48 36 L86 58 Z" fill={palette.body} stroke="#171D13" strokeWidth="4" strokeLinejoin="round" />
          <path d="M60 72 L55 46 L78 60 Z" fill={palette.earInner} />
          <path d="M144 80 L152 36 L114 58 Z" fill={palette.body} stroke="#171D13" strokeWidth="4" strokeLinejoin="round" />
          <path d="M140 72 L145 46 L122 60 Z" fill={palette.earInner} />
        </>
      )}

      {/* Leaf sprout for Zowski */}
      {petId === 'zowski' && (
        <path
          d="M100 54 C100 36, 118 28, 122 40 C124 48, 112 56, 100 54 Z"
          fill="#226301"
          stroke="#171D13"
          strokeWidth="3.5"
        />
      )}

      {/* Body */}
      <ellipse cx="100" cy="126" rx="52" ry="46" fill={palette.body} stroke="#171D13" strokeWidth="4" />
      <ellipse cx="100" cy="136" rx="33" ry="28" fill={palette.belly} />

      {/* Head */}
      <ellipse cx="100" cy="88" rx="46" ry="38" fill={palette.body} stroke="#171D13" strokeWidth="4" />

      {/* Paws */}
      <ellipse cx="70" cy="166" rx="14" ry="9" fill={palette.body} stroke="#171D13" strokeWidth="4" />
      <ellipse cx="130" cy="166" rx="14" ry="9" fill={palette.body} stroke="#171D13" strokeWidth="4" />

      {/* Cheeks */}
      <ellipse cx="68" cy="98" rx="8" ry="5" fill={palette.cheek} opacity="0.7" />
      <ellipse cx="132" cy="98" rx="8" ry="5" fill={palette.cheek} opacity="0.7" />

      {/* Eyes */}
      {isSleepy ? (
        <>
          <path d="M72 86 Q80 92 88 86" fill="none" stroke="#171D13" strokeWidth="4" strokeLinecap="round" />
          <path d="M112 86 Q120 92 128 86" fill="none" stroke="#171D13" strokeWidth="4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="80" cy="84" r="7.5" fill="#171D13" />
          <circle cx="77.5" cy="81.5" r="2.5" fill="#FFFFFF" />
          <circle cx="120" cy="84" r="7.5" fill="#171D13" />
          <circle cx="117.5" cy="81.5" r="2.5" fill="#FFFFFF" />
        </>
      )}

      {/* Nose / Beak */}
      {petId === 'piko' ? (
        <path d="M94 92 L106 92 L100 102 Z" fill="#FE7A3B" stroke="#171D13" strokeWidth="3" strokeLinejoin="round" />
      ) : (
        <ellipse cx="100" cy="94" rx="5.5" ry="4" fill={palette.accent} />
      )}

      {/* Mouth */}
      {isSadOrHungry ? (
        <path d="M92 106 Q100 100 108 106" fill="none" stroke="#171D13" strokeWidth="3.5" strokeLinecap="round" />
      ) : isSleepy ? (
        <circle cx="100" cy="105" r="4" fill="#171D13" opacity="0.75" />
      ) : (
        <path d="M90 102 Q95 109 100 103 Q105 109 110 102" fill="none" stroke="#171D13" strokeWidth="3.5" strokeLinecap="round" />
      )}

      {/* Dirty spots */}
      {mood === 'Butuh Mandi' && (
        <g opacity="0.65">
          <circle cx="62" cy="130" r="6" fill="#717A6A" />
          <circle cx="136" cy="122" r="5" fill="#717A6A" />
          <circle cx="118" cy="146" r="4" fill="#717A6A" />
        </g>
      )}
    </svg>
  );
}

export function HabitatBackground({ roomIdx = 0, theme = 'hangat', isSleeping = false }) {
  const isNight = isSleeping || theme === 'malam';

  const wallColors = {
    0: isNight ? '#222B1E' : '#F4F8EC', // Dapur
    1: isNight ? '#192935' : '#E3F3FA', // Kamar Mandi
    2: isNight ? '#262333' : '#FFF4E6', // Ruang Main
    3: isNight ? '#141B24' : '#E8EBF5', // Kamar Tidur
  };

  const floorColors = {
    0: '#DDE5D4',
    1: '#C5E4F0',
    2: '#F2DEC2',
    3: '#CFD6E8',
  };

  const wallColor = wallColors[roomIdx] || wallColors[0];
  const floorColor = floorColors[roomIdx] || floorColors[0];
  const windowSky = isNight ? '#0F2537' : '#BDE7FF';

  return (
    <svg
      viewBox="0 0 800 420"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 z-0 w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Wall & Floor */}
      <rect width="800" height="310" fill={wallColor} />
      <rect y="310" width="800" height="110" fill={floorColor} />
      <line x1="0" y1="310" x2="800" y2="310" stroke="#171D13" strokeWidth="3" opacity="0.35" />

      {/* Window */}
      <rect x="64" y="64" width="136" height="124" rx="16" fill={windowSky} stroke="#171D13" strokeWidth="4" />
      {isNight ? (
        <>
          <circle cx="106" cy="104" r="14" fill="#FFF3B0" />
          <circle cx="156" cy="96" r="3" fill="#FFFFFF" />
          <circle cx="170" cy="128" r="2.5" fill="#FFFFFF" />
        </>
      ) : (
        <>
          <circle cx="158" cy="100" r="16" fill="#FFE066" />
          <ellipse cx="108" cy="134" rx="22" ry="10" fill="#FFFFFF" opacity="0.9" />
        </>
      )}
      <line x1="132" y1="64" x2="132" y2="188" stroke="#171D13" strokeWidth="3" />
      <line x1="64" y1="126" x2="200" y2="126" stroke="#171D13" strokeWidth="3" />

      {/* Room-specific 2D props */}
      {roomIdx === 0 && (
        <g>
          {/* Kitchen counter & shelf */}
          <rect x="570" y="210" width="180" height="100" rx="10" fill="#E9F0E0" stroke="#171D13" strokeWidth="4" />
          <rect x="562" y="200" width="196" height="18" rx="6" fill="#FE7A3B" stroke="#171D13" strokeWidth="3.5" />
          <circle cx="620" cy="186" r="14" fill="#D4FFBA" stroke="#171D13" strokeWidth="3" />
          <rect x="660" y="166" width="44" height="34" rx="6" fill="#76BD56" stroke="#171D13" strokeWidth="3" />
        </g>
      )}

      {roomIdx === 1 && (
        <g>
          {/* Bathroom tub & bubbles */}
          <rect x="560" y="228" width="185" height="72" rx="28" fill="#FFFFFF" stroke="#171D13" strokeWidth="4" />
          <circle cx="600" cy="222" r="16" fill="#E9F4FF" stroke="#171D13" strokeWidth="2.5" />
          <circle cx="630" cy="214" r="20" fill="#E9F4FF" stroke="#171D13" strokeWidth="2.5" />
          <circle cx="662" cy="222" r="14" fill="#E9F4FF" stroke="#171D13" strokeWidth="2.5" />
        </g>
      )}

      {roomIdx === 2 && (
        <g>
          {/* Playroom shelf & ball */}
          <rect x="580" y="110" width="150" height="16" rx="6" fill="#FE7A3B" stroke="#171D13" strokeWidth="3" />
          <rect x="600" y="72" width="24" height="38" rx="4" fill="#76BD56" stroke="#171D13" strokeWidth="3" />
          <rect x="632" y="80" width="20" height="30" rx="4" fill="#0076A7" stroke="#171D13" strokeWidth="3" />
          <circle cx="660" cy="290" r="26" fill="#FE7A3B" stroke="#171D13" strokeWidth="3.5" />
          <ellipse cx="400" cy="360" rx="220" ry="38" fill="#76BD56" opacity="0.35" stroke="#171D13" strokeWidth="3" />
        </g>
      )}

      {roomIdx === 3 && (
        <g>
          {/* Bedroom cozy bed & lamp */}
          <rect x="550" y="242" width="200" height="68" rx="16" fill="#87CEFF" stroke="#171D13" strokeWidth="4" />
          <rect x="566" y="220" width="56" height="28" rx="10" fill="#FFFFFF" stroke="#171D13" strokeWidth="3" />
          <path d="M680 180 L710 180 L702 150 L688 150 Z" fill="#FFE066" stroke="#171D13" strokeWidth="3" />
          <line x1="695" y1="180" x2="695" y2="210" stroke="#171D13" strokeWidth="4" />
        </g>
      )}
    </svg>
  );
}
