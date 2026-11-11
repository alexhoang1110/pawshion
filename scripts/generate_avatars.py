import os

avatars = {
    "lisa.svg": '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="bg-lisa" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFE0DC"/>
      <stop offset="100%" stop-color="#FFB3A7"/>
    </linearGradient>
    <clipPath id="circleClip">
      <circle cx="50" cy="50" r="48"/>
    </clipPath>
  </defs>
  <circle cx="50" cy="50" r="48" fill="url(#bg-lisa)" stroke="#ffffff" stroke-width="3"/>
  <g clip-path="url(#circleClip)">
    <!-- Shoulders / Chic top -->
    <path d="M20 96 C22 76, 32 68, 50 68 C68 68, 78 76, 80 96 Z" fill="#1e1e1e"/>
    <!-- Neck -->
    <rect x="44" y="52" width="12" height="18" fill="#FBD8BE" rx="6"/>
    <!-- Face -->
    <ellipse cx="50" cy="44" rx="16" ry="19" fill="#FCE3D2"/>
    <!-- Chic Bob / Bangs -->
    <path d="M30 46 C29 25, 40 20, 50 20 C60 20, 71 25, 70 46 C70 56, 68 64, 66 64 C64 64, 64 48, 64 42 C64 36, 60 32, 50 32 C40 32, 36 36, 36 42 C36 48, 36 64, 34 64 C32 64, 30 56, 30 46 Z" fill="#1C1B20"/>
    <!-- Straight Bangs -->
    <path d="M34 32 C40 35, 60 35, 66 32 C65 38, 35 38, 34 32 Z" fill="#1C1B20"/>
    <path d="M34 32 Q50 36 66 32 L66 36 Q50 40 34 36 Z" fill="#28262E"/>
    <!-- Eyes & Brows -->
    <path d="M39 42 Q43 40 45 42" stroke="#1e1e1e" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path d="M55 42 Q57 40 61 42" stroke="#1e1e1e" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <!-- Winged eyeliner -->
    <path d="M37 42 L45 42 M63 42 L55 42" stroke="#1e1e1e" stroke-width="1.2" stroke-linecap="round"/>
    <!-- Gentle smile -->
    <path d="M46 54 Q50 57 54 54" stroke="#E56B6F" stroke-width="2" stroke-linecap="round" fill="none"/>
    <!-- Blush -->
    <circle cx="39" cy="49" r="3.5" fill="#FFAAA6" opacity="0.6"/>
    <circle cx="61" cy="49" r="3.5" fill="#FFAAA6" opacity="0.6"/>
    <!-- Gold Hoop Earrings -->
    <circle cx="33" cy="48" r="3" fill="none" stroke="#F5C042" stroke-width="1.5"/>
    <circle cx="67" cy="48" r="3" fill="none" stroke="#F5C042" stroke-width="1.5"/>
  </g>
  <!-- Mini Pet Badge (Doberman Love) -->
  <g transform="translate(68, 68)">
    <circle cx="12" cy="12" r="13" fill="#1e1e1e" stroke="#ffffff" stroke-width="2"/>
    <path d="M6 10 L10 6 L12 11 L14 6 L18 10 C18 16, 12 19, 12 19 C12 19, 6 16, 6 10 Z" fill="#F5C042"/>
    <circle cx="10" cy="11" r="1" fill="#1e1e1e"/>
    <circle cx="14" cy="11" r="1" fill="#1e1e1e"/>
  </g>
</svg>''',

    "rose.svg": '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="bg-rose" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFF3E0"/>
      <stop offset="100%" stop-color="#FED5B7"/>
    </linearGradient>
    <clipPath id="circleClipRose">
      <circle cx="50" cy="50" r="48"/>
    </clipPath>
  </defs>
  <circle cx="50" cy="50" r="48" fill="url(#bg-rose)" stroke="#ffffff" stroke-width="3"/>
  <g clip-path="url(#circleClipRose)">
    <!-- Back Platinum Hair -->
    <path d="M24 45 C20 65, 24 85, 28 98 L72 98 C76 85, 80 65, 76 45 C75 22, 25 22, 24 45 Z" fill="#FCE4B8"/>
    <!-- Shoulders -->
    <path d="M22 96 C24 78, 34 70, 50 70 C66 70, 76 78, 78 96 Z" fill="#FFFFFF"/>
    <!-- Neck -->
    <rect x="44" y="52" width="12" height="18" fill="#FDECE2" rx="6"/>
    <!-- Face -->
    <ellipse cx="50" cy="45" rx="15" ry="18" fill="#FFF2EC"/>
    <!-- Front Platinum Blonde Strands -->
    <path d="M31 35 C32 20, 68 20, 69 35 C68 48, 64 68, 62 76 C59 70, 62 48, 62 40 C56 36, 44 36, 38 40 C38 48, 41 70, 38 76 C36 68, 32 48, 31 35 Z" fill="#FEE9C4"/>
    <!-- Rosé's side parting -->
    <path d="M42 22 Q52 26 66 34" stroke="#F6D59B" stroke-width="2" fill="none"/>
    <!-- Eyes & Brows -->
    <path d="M40 43 Q43 41 46 43" stroke="#4A3728" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path d="M54 43 Q57 41 60 43" stroke="#4A3728" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <ellipse cx="43" cy="44" rx="1.5" ry="1.2" fill="#2E231C"/>
    <ellipse cx="57" cy="44" rx="1.5" ry="1.2" fill="#2E231C"/>
    <!-- Gentle soft smile -->
    <path d="M47 54 Q50 56 53 54" stroke="#F28482" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <!-- Rosy blush -->
    <circle cx="39" cy="50" r="3" fill="#FFB7B2" opacity="0.6"/>
    <circle cx="61" cy="50" r="3" fill="#FFB7B2" opacity="0.6"/>
    <!-- Black velvet ribbon detail -->
    <path d="M47 70 L53 70 L55 76 L50 73 L45 76 Z" fill="#1e1e1e"/>
  </g>
  <!-- Mini Pet Badge (Hank the rescue) -->
  <g transform="translate(68, 68)">
    <circle cx="12" cy="12" r="13" fill="#FED5B7" stroke="#ffffff" stroke-width="2"/>
    <!-- Puppy Hank ears & face -->
    <ellipse cx="12" cy="13" rx="7" ry="6" fill="#FFFFFF"/>
    <path d="M6 10 C4 7, 7 5, 8 8 Z" fill="#D4A373"/>
    <path d="M18 10 C20 7, 17 5, 16 8 Z" fill="#D4A373"/>
    <circle cx="10" cy="12" r="1" fill="#1e1e1e"/>
    <circle cx="14" cy="12" r="1" fill="#1e1e1e"/>
    <polygon points="11,14 13,14 12,15.5" fill="#1e1e1e"/>
  </g>
</svg>''',

    "lewis.svg": '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="bg-lewis" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E0F7FA"/>
      <stop offset="100%" stop-color="#80DEEA"/>
    </linearGradient>
    <clipPath id="circleClipLewis">
      <circle cx="50" cy="50" r="48"/>
    </clipPath>
  </defs>
  <circle cx="50" cy="50" r="48" fill="url(#bg-lewis)" stroke="#ffffff" stroke-width="3"/>
  <g clip-path="url(#circleClipLewis)">
    <!-- Racing paddock jacket / polo -->
    <path d="M18 96 C20 76, 30 68, 50 68 C70 68, 80 76, 82 96 Z" fill="#1e1e1e"/>
    <path d="M42 68 L50 82 L58 68 Z" fill="#00A19B"/>
    <!-- Neck -->
    <rect x="43" y="50" width="14" height="20" fill="#B27A56" rx="5"/>
    <!-- Face -->
    <ellipse cx="50" cy="44" rx="16" ry="18" fill="#C68962"/>
    <!-- Braided hair / braids detail -->
    <path d="M30 38 C30 22, 42 16, 50 16 C58 16, 70 22, 70 38 C70 42, 68 46, 68 46 C67 30, 60 22, 50 22 C40 22, 33 30, 32 46 C32 46, 30 42, 30 38 Z" fill="#1A1817"/>
    <!-- Braids hanging down -->
    <path d="M32 36 L30 54 M35 34 L33 56 M65 34 L67 56 M68 36 L70 54" stroke="#1A1817" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Neat stylish beard / goatee -->
    <path d="M40 52 C42 62, 58 62, 60 52 C58 56, 42 56, 40 52 Z" fill="#1A1817"/>
    <!-- Tinted Cool Sunglasses / Eyes -->
    <rect x="36" y="38" width="12" height="7" rx="2" fill="#1e1e1e"/>
    <rect x="52" y="38" width="12" height="7" rx="2" fill="#1e1e1e"/>
    <line x1="47" y1="41" x2="53" y2="41" stroke="#F5C042" stroke-width="1.8"/>
    <!-- Diamond stud earring -->
    <polygon points="32,48 33.5,49.5 32,51 30.5,49.5" fill="#FFFFFF"/>
    <!-- Confident warm grin -->
    <path d="M46 54 Q50 57 54 54" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>
  </g>
  <!-- Mini Pet Badge (Roscoe Bulldog) -->
  <g transform="translate(68, 68)">
    <circle cx="12" cy="12" r="13" fill="#FFFFFF" stroke="#1e1e1e" stroke-width="2"/>
    <!-- Bulldog face -->
    <ellipse cx="12" cy="13" rx="8" ry="7" fill="#C59B76"/>
    <path d="M6 9 C5 7, 7 6, 8 7 Z" fill="#8D5B4C"/>
    <path d="M18 9 C19 7, 17 6, 16 7 Z" fill="#8D5B4C"/>
    <!-- Jowls / Wrinkles -->
    <ellipse cx="10" cy="15" rx="2.5" ry="2" fill="#FFFFFF"/>
    <ellipse cx="14" cy="15" rx="2.5" ry="2" fill="#FFFFFF"/>
    <ellipse cx="12" cy="13.5" rx="2" ry="1.5" fill="#1e1e1e"/>
    <circle cx="9" cy="11.5" r="1" fill="#1e1e1e"/>
    <circle cx="15" cy="11.5" r="1" fill="#1e1e1e"/>
  </g>
</svg>''',

    "kao.svg": '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="bg-kao" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E8F8F5"/>
      <stop offset="100%" stop-color="#BCE7D0"/>
    </linearGradient>
    <clipPath id="circleClipKao">
      <circle cx="50" cy="50" r="48"/>
    </clipPath>
  </defs>
  <circle cx="50" cy="50" r="48" fill="url(#bg-kao)" stroke="#ffffff" stroke-width="3"/>
  <g clip-path="url(#circleClipKao)">
    <!-- Long dark cascading hair behind -->
    <path d="M25 45 C20 70, 24 88, 26 98 L74 98 C76 88, 80 70, 75 45 C75 20, 25 20, 25 45 Z" fill="#221E1F"/>
    <!-- Pastel ribbed top -->
    <path d="M22 96 C24 76, 34 70, 50 70 C66 70, 76 76, 78 96 Z" fill="#00C896"/>
    <!-- Neck -->
    <rect x="44" y="52" width="12" height="18" fill="#FADBC8" rx="6"/>
    <!-- Face -->
    <ellipse cx="50" cy="45" rx="15" ry="18" fill="#FCE5D8"/>
    <!-- Hair framing face -->
    <path d="M31 38 C32 24, 68 24, 69 38 C68 52, 65 65, 62 76 C60 70, 63 48, 62 42 C56 36, 44 36, 38 42 C37 48, 40 70, 38 76 C35 65, 32 52, 31 38 Z" fill="#2A2426"/>
    <!-- Soft arched eyebrows -->
    <path d="M39 40 Q43 38 46 40" stroke="#1C1819" stroke-width="1.6" stroke-linecap="round" fill="none"/>
    <path d="M54 40 Q57 38 61 40" stroke="#1C1819" stroke-width="1.6" stroke-linecap="round" fill="none"/>
    <!-- Warm radiant eyes -->
    <ellipse cx="43" cy="43.5" rx="2" ry="1.6" fill="#1C1819"/>
    <ellipse cx="57" cy="43.5" rx="2" ry="1.6" fill="#1C1819"/>
    <circle cx="43.5" cy="43" r="0.6" fill="#FFFFFF"/>
    <circle cx="57.5" cy="43" r="0.6" fill="#FFFFFF"/>
    <!-- Warm glowing smile -->
    <path d="M46 54 Q50 58 54 54" stroke="#E26D5C" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <!-- Peach blush -->
    <circle cx="38" cy="49" r="3.5" fill="#FFAB91" opacity="0.55"/>
    <circle cx="62" cy="49" r="3.5" fill="#FFAB91" opacity="0.55"/>
    <!-- Delicate gold dangle earrings -->
    <circle cx="33" cy="49" r="1.5" fill="#F5C042"/>
    <circle cx="67" cy="49" r="1.5" fill="#F5C042"/>
  </g>
  <!-- Mini Pet Badge (Kaitom the Coton de Tulear) -->
  <g transform="translate(68, 68)">
    <circle cx="12" cy="12" r="13" fill="#FFFFFF" stroke="#00C896" stroke-width="2"/>
    <!-- Fluffy white Coton de Tulear head & ears -->
    <circle cx="12" cy="12.5" r="7.5" fill="#FAFAFA"/>
    <ellipse cx="6" cy="11" rx="2.8" ry="4.5" fill="#F0F0F0"/>
    <ellipse cx="18" cy="11" rx="2.8" ry="4.5" fill="#F0F0F0"/>
    <!-- Fluffy crown -->
    <circle cx="12" cy="7.5" r="3" fill="#FFFFFF"/>
    <!-- Black button eyes & nose -->
    <circle cx="9.5" cy="11.5" r="1.1" fill="#1e1e1e"/>
    <circle cx="14.5" cy="11.5" r="1.1" fill="#1e1e1e"/>
    <ellipse cx="12" cy="13.8" rx="1.4" ry="1" fill="#1e1e1e"/>
    <!-- Cute pink tongue -->
    <path d="M11 15 Q12 16.5 13 15" stroke="#FF8A80" stroke-width="1.2" fill="#FF8A80"/>
  </g>
</svg>''',

    "cardib.svg": '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="bg-cardi" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E1F5FE"/>
      <stop offset="100%" stop-color="#A8DADC"/>
    </linearGradient>
    <clipPath id="circleClipCardi">
      <circle cx="50" cy="50" r="48"/>
    </clipPath>
  </defs>
  <circle cx="50" cy="50" r="48" fill="url(#bg-cardi)" stroke="#ffffff" stroke-width="3"/>
  <g clip-path="url(#circleClipCardi)">
    <!-- High Glam Hair Updo -->
    <circle cx="50" cy="24" r="18" fill="#1F1B24"/>
    <!-- Outfit: Luxury faux fur / metallic jacket -->
    <path d="M18 96 C20 74, 30 68, 50 68 C70 68, 80 74, 82 96 Z" fill="#6A0572"/>
    <!-- Neck -->
    <rect x="43" y="50" width="14" height="20" fill="#BA805E" rx="6"/>
    <!-- Face -->
    <ellipse cx="50" cy="44" rx="16" ry="18" fill="#CD916E"/>
    <!-- Front Hair line & contour -->
    <path d="M33 36 C34 24, 66 24, 67 36 C66 45, 64 55, 64 55 C63 42, 58 35, 50 35 C42 35, 37 42, 36 55 C36 55, 34 45, 33 36 Z" fill="#292330"/>
    <!-- Bold Glam Eyebrows -->
    <path d="M38 39 Q43 36 46 39" stroke="#120E16" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <path d="M54 39 Q57 36 62 39" stroke="#120E16" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <!-- Iconic Winged Lashes & Eyes -->
    <path d="M37 42 Q42 40 46 43" stroke="#120E16" stroke-width="2.2" fill="none"/>
    <path d="M54 43 Q58 40 63 42" stroke="#120E16" stroke-width="2.2" fill="none"/>
    <ellipse cx="42" cy="43" rx="1.8" ry="1.5" fill="#3D2619"/>
    <ellipse cx="58" cy="43" rx="1.8" ry="1.5" fill="#3D2619"/>
    <!-- Statement Glossy Glam Lips -->
    <ellipse cx="50" cy="54" rx="5" ry="2.5" fill="#C2185B"/>
    <path d="M46 54 Q50 56 54 54" stroke="#880E4F" stroke-width="1.2" fill="none"/>
    <!-- Oversized Gold Hoops -->
    <ellipse cx="31" cy="49" rx="3" ry="5" fill="none" stroke="#F5C042" stroke-width="2"/>
    <ellipse cx="69" cy="49" rx="3" ry="5" fill="none" stroke="#F5C042" stroke-width="2"/>
    <!-- Diamond necklace -->
    <path d="M43 65 Q50 70 57 65" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="1 2" fill="none"/>
  </g>
  <!-- Mini Pet Badge (Fluffy Pomeranian) -->
  <g transform="translate(68, 68)">
    <circle cx="12" cy="12" r="13" fill="#FFFFFF" stroke="#6A0572" stroke-width="2"/>
    <!-- Extra fluffy white pom face -->
    <circle cx="12" cy="12" r="8" fill="#F8F9FA"/>
    <circle cx="6" cy="8" r="3.5" fill="#F8F9FA"/>
    <circle cx="18" cy="8" r="3.5" fill="#F8F9FA"/>
    <circle cx="10" cy="11" r="1.2" fill="#1e1e1e"/>
    <circle cx="14" cy="11" r="1.2" fill="#1e1e1e"/>
    <ellipse cx="12" cy="13.5" rx="1.5" ry="1" fill="#1e1e1e"/>
    <!-- Tiny pink bow on pet -->
    <polygon points="9,6 15,6 12,8" fill="#FF4081"/>
  </g>
</svg>''',

    "nico.svg": '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="bg-nico" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#EDE7F6"/>
      <stop offset="100%" stop-color="#E2CFF4"/>
    </linearGradient>
    <clipPath id="circleClipNico">
      <circle cx="50" cy="50" r="48"/>
    </clipPath>
  </defs>
  <circle cx="50" cy="50" r="48" fill="url(#bg-nico)" stroke="#ffffff" stroke-width="3"/>
  <g clip-path="url(#circleClipNico)">
    <!-- Racing team zip polo -->
    <path d="M18 96 C20 76, 30 68, 50 68 C70 68, 80 76, 82 96 Z" fill="#2B2D42"/>
    <path d="M47 68 L50 84 L53 68 Z" fill="#EF233C"/>
    <!-- Neck -->
    <rect x="43" y="50" width="14" height="20" fill="#E8B298" rx="5"/>
    <!-- Face / Strong jawline -->
    <path d="M34 38 C34 54, 40 62, 50 62 C60 62, 66 54, 66 38 C66 28, 34 28, 34 38 Z" fill="#F7C59F"/>
    <!-- Nico's signature swept blonde haircut -->
    <path d="M32 36 C30 22, 45 15, 60 16 C68 17, 72 26, 68 36 C65 32, 64 28, 56 24 C46 20, 36 26, 33 34 Z" fill="#E3B23C"/>
    <path d="M32 36 Q45 28 65 30 L66 36 Q48 32 32 36 Z" fill="#F4D06F"/>
    <!-- Strong brows -->
    <path d="M39 39 Q43 37 46 39" stroke="#9A7B38" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <path d="M54 39 Q57 37 61 39" stroke="#9A7B38" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <!-- Blue eyes -->
    <circle cx="43" cy="43" r="1.8" fill="#457B9D"/>
    <circle cx="57" cy="43" r="1.8" fill="#457B9D"/>
    <circle cx="43.5" cy="42.5" r="0.6" fill="#FFFFFF"/>
    <circle cx="57.5" cy="42.5" r="0.6" fill="#FFFFFF"/>
    <!-- Charismatic grin -->
    <path d="M45 53 Q50 57 55 53" stroke="#C86D51" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <!-- Light sports stubble -->
    <path d="M42 56 Q50 61 58 56" stroke="#C8966E" stroke-width="1.5" stroke-dasharray="1 2" fill="none"/>
  </g>
  <!-- Mini Pet Badge (Zeus Pomeranian) -->
  <g transform="translate(68, 68)">
    <circle cx="12" cy="12" r="13" fill="#FFFFFF" stroke="#2B2D42" stroke-width="2"/>
    <ellipse cx="12" cy="13" rx="7.5" ry="6.5" fill="#E07A5F"/>
    <path d="M6 8 L8 5 L10 8 Z" fill="#E07A5F"/>
    <path d="M14 8 L16 5 L18 8 Z" fill="#E07A5F"/>
    <circle cx="10" cy="12" r="1.2" fill="#1e1e1e"/>
    <circle cx="14" cy="12" r="1.2" fill="#1e1e1e"/>
    <polygon points="11,14 13,14 12,15.5" fill="#1e1e1e"/>
  </g>
</svg>''',

    "billie.svg": '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="bg-billie" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFE4EC"/>
      <stop offset="100%" stop-color="#FFC6D9"/>
    </linearGradient>
    <clipPath id="circleClipBillie">
      <circle cx="50" cy="50" r="48"/>
    </clipPath>
  </defs>
  <circle cx="50" cy="50" r="48" fill="url(#bg-billie)" stroke="#ffffff" stroke-width="3"/>
  <g clip-path="url(#circleClipBillie)">
    <!-- Oversized streetwear hoodie -->
    <path d="M16 96 C18 72, 30 66, 50 66 C70 66, 82 72, 84 96 Z" fill="#1e1e1e"/>
    <!-- Neck -->
    <rect x="44" y="52" width="12" height="18" fill="#F8D7C8" rx="6"/>
    <!-- Face -->
    <ellipse cx="50" cy="45" rx="15" ry="18" fill="#FFE5D9"/>
    <!-- Dark layered shaggy hair -->
    <path d="M28 42 C26 22, 42 18, 50 18 C58 18, 74 22, 72 42 C72 58, 68 70, 65 74 C62 68, 65 52, 64 44 C58 36, 42 36, 36 44 C35 52, 38 68, 35 74 C32 70, 28 58, 28 42 Z" fill="#1B1E23"/>
    <!-- Shaggy bangs -->
    <path d="M33 34 Q50 42 67 34 L66 40 Q50 46 34 40 Z" fill="#252A30"/>
    <!-- Expressive calm eyes -->
    <path d="M39 42 Q43 40 46 42" stroke="#1B1E23" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path d="M54 42 Q57 40 61 42" stroke="#1B1E23" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <ellipse cx="43" cy="44" rx="2" ry="1.5" fill="#588157"/>
    <ellipse cx="57" cy="44" rx="2" ry="1.5" fill="#588157"/>
    <!-- Silver chains necklace -->
    <path d="M43 68 Q50 74 57 68" stroke="#D3D3D3" stroke-width="2" fill="none"/>
    <!-- Nude glossy lips -->
    <ellipse cx="50" cy="54" rx="4.5" ry="2" fill="#E5989B"/>
  </g>
  <!-- Mini Pet Badge (Shark Pitbull) -->
  <g transform="translate(68, 68)">
    <circle cx="12" cy="12" r="13" fill="#FFFFFF" stroke="#1e1e1e" stroke-width="2"/>
    <ellipse cx="12" cy="13" rx="8" ry="7" fill="#6C757D"/>
    <!-- Natural floppy velvet ears -->
    <path d="M5 9 Q4 14 7 14 Q8 11 7 9 Z" fill="#495057"/>
    <path d="M19 9 Q20 14 17 14 Q16 11 17 9 Z" fill="#495057"/>
    <circle cx="9" cy="12" r="1.2" fill="#1e1e1e"/>
    <circle cx="15" cy="12" r="1.2" fill="#1e1e1e"/>
    <ellipse cx="12" cy="14" rx="2.5" ry="1.8" fill="#343A40"/>
  </g>
</svg>''',

    "taylor.svg": '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="bg-taylor" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFF8E1"/>
      <stop offset="100%" stop-color="#FED9B7"/>
    </linearGradient>
    <clipPath id="circleClipTaylor">
      <circle cx="50" cy="50" r="48"/>
    </clipPath>
  </defs>
  <circle cx="50" cy="50" r="48" fill="url(#bg-taylor)" stroke="#ffffff" stroke-width="3"/>
  <g clip-path="url(#circleClipTaylor)">
    <!-- Cozy cardigan sweater -->
    <path d="M18 96 C20 74, 30 68, 50 68 C70 68, 80 74, 82 96 Z" fill="#E9D8A6"/>
    <path d="M44 68 L50 82 L56 68 Z" fill="#1e1e1e"/>
    <!-- Neck -->
    <rect x="44" y="52" width="12" height="18" fill="#FDE2D6" rx="6"/>
    <!-- Face -->
    <ellipse cx="50" cy="44" rx="15" ry="18" fill="#FFF0E8"/>
    <!-- Honey blonde hair with bangs -->
    <path d="M26 42 C24 20, 42 16, 50 16 C58 16, 76 20, 74 42 C74 62, 70 76, 66 82 C64 74, 66 52, 64 42 C58 34, 42 34, 36 42 C34 52, 36 74, 34 82 C30 76, 26 62, 26 42 Z" fill="#E8B86D"/>
    <!-- Signature eye-skimming bangs -->
    <path d="M33 32 Q50 38 67 32 L66 38 Q50 43 34 38 Z" fill="#DDA15E"/>
    <!-- Blue eyes & cat eyeliner -->
    <path d="M38 41 Q42 39 46 41" stroke="#283618" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path d="M54 41 Q58 39 62 41" stroke="#283618" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <ellipse cx="43" cy="42.5" rx="1.8" ry="1.4" fill="#3A86FF"/>
    <ellipse cx="57" cy="42.5" rx="1.8" ry="1.4" fill="#3A86FF"/>
    <!-- Signature Classic Red Lip -->
    <ellipse cx="50" cy="53" rx="4.5" ry="2.2" fill="#D90429"/>
    <path d="M46 53 Q50 55 54 53" stroke="#9B0014" stroke-width="1" fill="none"/>
  </g>
  <!-- Mini Pet Badge (Benjamin Cat) -->
  <g transform="translate(68, 68)">
    <circle cx="12" cy="12" r="13" fill="#FFFFFF" stroke="#E8B86D" stroke-width="2"/>
    <!-- Cat face & ears -->
    <ellipse cx="12" cy="13" rx="7" ry="6" fill="#F4F1DE"/>
    <polygon points="5,10 7,4 10,8" fill="#3D405B"/>
    <polygon points="19,10 17,4 14,8" fill="#3D405B"/>
    <!-- Cat mask (Ragdoll blue eyes) -->
    <circle cx="9.5" cy="12" r="1.2" fill="#0077B6"/>
    <circle cx="14.5" cy="12" r="1.2" fill="#0077B6"/>
    <polygon points="11,14 13,14 12,15" fill="#E5989B"/>
    <line x1="6" y1="13" x2="8" y2="13.5" stroke="#3D405B" stroke-width="0.8"/>
    <line x1="18" y1="13" x2="16" y2="13.5" stroke="#3D405B" stroke-width="0.8"/>
  </g>
</svg>'''
}

out_dir = os.path.join("public", "reviews")
os.makedirs(out_dir, exist_ok=True)

for fname, content in avatars.items():
    p = os.path.join(out_dir, fname)
    with open(p, "w", encoding="utf-8") as f:
        f.write(content.strip())
    print("Wrote", p, len(content))

