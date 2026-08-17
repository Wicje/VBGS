import { BrandSystem } from '../types';

export const PRESET_ARCHETYPES: Record<string, BrandSystem> = {
  'old-money-heritage': {
    id: 'old-money-heritage',
    name: 'Old Money Heritage',
    tagline: 'Timeless Nobility & Equestrian Elegance',
    description: 'Steeped in inherited prestige, mahogany libraries, tailored tweed, and understated family estate luxury. Never flashy, always immaculate.',
    aestheticKeywords: ['Equestrian', 'Mahogany & Brass', 'Subdued Luxury', 'Serif Mastery', 'Monogrammed Linen', 'Warm Heirloom Tint'],
    brandVoiceSummary: 'Restrained, authoritative, erudite, and quietly confident. Speaks with understated distinction.',
    moodboard: [
      {
        id: 'omh-1',
        url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85',
        title: 'Aristocratic Estate Interior',
        category: 'Architecture',
        prompt: 'Old money country estate library, carved oak panelling, antique brass floor lamps, leather bound books, warm cinematic light --ar 4:5 --v 6.0',
        aspectRatio: 'portrait'
      },
      {
        id: 'omh-2',
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85',
        title: 'Bespoke Tailoring Macro',
        category: 'Texture',
        prompt: 'Macro detail of herringbone wool blazer, horn buttons, silk pocket square, rich texture, vintage luxury, soft natural window light --ar 1:1 --v 6.0',
        aspectRatio: 'square'
      },
      {
        id: 'omh-3',
        url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=85',
        title: 'Heritage Portraiture',
        category: 'Lifestyle',
        prompt: 'Editorial portrait of elegant model wearing cashmere turtleneck and trench coat, classic ivy league courtyard backdrop, soft overcast light --ar 3:4 --v 6.0',
        aspectRatio: 'portrait'
      },
      {
        id: 'omh-4',
        url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=85',
        title: 'Equestrian Grounds Atmosphere',
        category: 'Atmosphere',
        prompt: 'Mist over lush green polo estate grounds, wooden fences, autumn trees, quiet morning atmosphere, high-end lifestyle --ar 16:9 --v 6.0',
        aspectRatio: 'landscape'
      },
      {
        id: 'omh-5',
        url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=85',
        title: 'Vintage Leather & Horology',
        category: 'Detail',
        prompt: 'Vintage mechanical watch on aged cognac leather gloves, crystal glass reflection, mahogany desk surface --ar 1:1 --v 6.0',
        aspectRatio: 'square'
      },
      {
        id: 'omh-6',
        url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85',
        title: 'Monogrammed Stationery',
        category: 'Typography',
        prompt: 'Heavyweight cream cotton stationery with embossed gold foil serif monogram, fountain pen, dark emerald desk background --ar 4:5 --v 6.0',
        aspectRatio: 'portrait'
      }
    ],
    colorPalette: [
      { hex: '#1C2826', name: 'Deep Windsor Forest', role: 'Primary', usage: 'Dominant suitings, outerwear, deep backgrounds' },
      { hex: '#3B1219', name: 'Bordeaux Burgundy', role: 'Secondary', usage: 'Leather trims, accent graphics, luxury packaging linings' },
      { hex: '#C5A028', name: 'Antique Antique Gold', role: 'Metallic', usage: 'Foil stamping, hardware buckles, monogram crests' },
      { hex: '#4A3728', name: 'Cognac Saddle Leather', role: 'Accent', usage: 'Accessories, warm leather textures, contrast stitching' },
      { hex: '#F4F0E8', name: 'Parchment Ivory', role: 'Neutral Light', usage: 'Stationery paper, web light backgrounds, silk linings' },
      { hex: '#121415', name: 'Heritage Ebony', role: 'Neutral Dark', usage: 'Typography, crisp shadows, dark mode backgrounds' }
    ],
    photoshootShots: [
      {
        id: 'ps-omh-1',
        title: 'The Manor Courtyard Hero Shot',
        type: 'Hero Shot',
        description: 'Full length framing against stone manor arches. Natural morning light casting long soft shadows.',
        lighting: 'Soft directional morning light (8:30 AM golden hour), slight atmospheric haze',
        cameraLens: 'Hasselblad H6D-100c, 80mm f/2.2, ISO 64',
        propsLocation: 'Historical manor stone steps, vintage Bentley or polo mallets subtly in background',
        wardrobeStyling: 'Camel hair overcoat, dark emerald silk scarf, tailored trousers in charcoal wool',
        aiPrompt: 'Editorial photography of model standing on cobblestone manor steps, wearing camel coat, morning mist, Hasselblad medium format --ar 16:9 --style raw',
        sampleImageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=85'
      },
      {
        id: 'ps-omh-2',
        title: 'Bespoke Cuff & Timepiece Macro',
        type: 'Macro Detail',
        description: 'Extreme close up of hand adjusting gold cufflink over crisp French cuff woven in Egyptian cotton.',
        lighting: 'Diffused window light through sheer linen curtains',
        cameraLens: 'Canon RF 100mm f/2.8L Macro IS USM, f/4',
        propsLocation: 'Carved mahogany tabletop, fountain pen rest',
        wardrobeStyling: 'Cream oxford shirt, navy worsted wool suit sleeve, vintage yellow gold timepiece',
        aiPrompt: 'Macro shot of gold cufflink and vintage watch on suit sleeve, soft window light, rich wool texture, 8k resolution --ar 1:1',
        sampleImageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85'
      },
      {
        id: 'ps-omh-3',
        title: 'Library Solitude Lifestyle',
        type: 'In-Situ Lifestyle',
        description: 'Candid capture of model seated in leather wingback chair reading leather-bound manuscript.',
        lighting: 'Warm tungsten reading lamp combined with low ambient library shadows',
        cameraLens: 'Leica M11, Noctilux-M 50mm f/0.95',
        propsLocation: 'Privately owned historic library with ceiling-high oak bookshelves',
        wardrobeStyling: 'Chunky cable-knit cream sweater, dark wool trousers, leather loafers',
        aiPrompt: 'Candid editorial in dark historic wood library, man in cream cableknit sweater reading book in leather armchair, Leica 50mm --ar 4:5',
        sampleImageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    brandVoice: {
      personalityTraits: ['Prestige', 'Timeless', 'Erudite', 'Subdued', 'Discriminating'],
      toneDescription: 'Articulate and serene. Uses refined vocabulary without pretense. Speaks to those who do not require loud assertions of worth.',
      dos: [
        'Use classic serif typography and generous margin spacing',
        'Highlight heritage craftsmanship and archival provenance',
        'Maintain muted, warm color tones with deep natural hues'
      ],
      donts: [
        'Avoid trendy slang, neon accents, or aggressive discount callouts',
        'Do not over-explain product value; let quality speak silently',
        'Never use harsh digital filters or overly saturated imagery'
      ],
      taglineIdeas: [
        'Inherited Quality. Uncompromised Mastery.',
        'Silently Superior Since Conception.',
        'For Those Who Need No Introduction.',
        'The Quiet Dignity of Permanent Style.'
      ],
      sampleCopy: {
        heroTitle: 'CRAFTED FOR GENERATIONS, NOT SEASONS',
        subheading: 'An unbroken lineage of artisanal precision, tailored from the finest natural fibers in the world.',
        brandManifesto: 'True luxury does not clamor for attention. It resides in the tactile weight of 400gsm woven cashmere, the soft patina of hand-vegetable-tanned leather, and the quiet knowledge that excellence is an enduring habit.'
      },
      typography: {
        headingFont: 'Cormorant Garamond',
        headingStyle: 'Light / Regular, ALL CAPS or Italic Title Case',
        bodyFont: 'Plus Jakarta Sans',
        bodyStyle: 'Regular / Medium 300, line-height 1.7',
        accentFont: 'Playfair Display',
        accentStyle: 'Italic for quotes and heritage callouts',
        sampleHeadline: 'The Archival Collection',
        sampleBody: 'Every seam is bound by decades of master tailors in our Tuscan atelier. Designed to transcend ephemeral trends and endure across generations.'
      }
    }
  },

  'luxury-minimalism': {
    id: 'luxury-minimalism',
    name: 'Luxury Minimalism',
    tagline: 'Architectural Purity & Monochromatic Perfection',
    description: 'Calculated restraint, geometric precision, raw travertine marble, matte obsidian surfaces, and hyper-clean negative space.',
    aestheticKeywords: ['Monochromatic', 'Travertine & Steel', 'Negative Space', 'Architectural', 'Obsidian', 'Ultra-Refined'],
    brandVoiceSummary: 'Laser-focused, precise, elemental, and authoritative. Eliminates all unnecessary fluff.',
    moodboard: [
      {
        id: 'lm-1',
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
        title: 'Travertine Modernist Architecture',
        category: 'Architecture',
        prompt: 'Brutalist travertine concrete villa interior, dramatic sunlight ray passing through skylight, stark negative space --ar 4:5 --v 6.0',
        aspectRatio: 'portrait'
      },
      {
        id: 'lm-2',
        url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85',
        title: 'Matte Product Geometry',
        category: 'Detail',
        prompt: 'Matte black minimalist luxury flacon bottle standing on raw travertine pedestal, sharp hard shadows --ar 1:1 --v 6.0',
        aspectRatio: 'square'
      },
      {
        id: 'lm-3',
        url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85',
        title: 'High Contrast Silhouette',
        category: 'Lifestyle',
        prompt: 'Model in sharp black tailored oversized blazer walking in stark white museum hall, monochrome photography, high contrast --ar 3:4 --v 6.0',
        aspectRatio: 'portrait'
      },
      {
        id: 'lm-4',
        url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=85',
        title: 'Raw Concrete Texture',
        category: 'Texture',
        prompt: 'Macro surface texture of honed light beige limestone marble, linear shadow line across surface --ar 16:9 --v 6.0',
        aspectRatio: 'landscape'
      },
      {
        id: 'lm-5',
        url: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=85',
        title: 'Minimalist Sculpture Light',
        category: 'Atmosphere',
        prompt: 'Single beam of sunlight illuminating minimalist brushed metal chair in empty dark room --ar 1:1 --v 6.0',
        aspectRatio: 'square'
      },
      {
        id: 'lm-6',
        url: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1000&q=85',
        title: 'Helvetica Monospace Layout',
        category: 'Typography',
        prompt: 'Minimalist editorial page, stark black sans-serif typography on off-white textured paper with extreme letter-spacing --ar 4:5 --v 6.0',
        aspectRatio: 'portrait'
      }
    ],
    colorPalette: [
      { hex: '#0B0C0E', name: 'Obsidian Black', role: 'Neutral Dark', usage: 'Primary contrast backgrounds, sharp typography' },
      { hex: '#EAE6DF', name: 'Honed Travertine', role: 'Neutral Light', usage: 'Canvas background, stone textures, light mode UI' },
      { hex: '#949599', name: 'Brushed Titanium', role: 'Secondary', usage: 'Subtle borders, meta text, metallic hardware' },
      { hex: '#2A2C30', name: 'Charcoal Slate', role: 'Primary', usage: 'Card containers, dark UI framing, packaging' },
      { hex: '#D8C4B6', name: 'Raw Alabaster', role: 'Accent', usage: 'Soft warm accent pops, highlight callouts' },
      { hex: '#E25822', name: 'International Orange', role: 'Accent', usage: 'Rare high-voltage accent stroke / status tag' }
    ],
    photoshootShots: [
      {
        id: 'ps-lm-1',
        title: 'Monolithic Pedestal Hero Shot',
        type: 'Hero Shot',
        description: 'Single hero product centered on a 100% square travertine block against a seamless obsidian gradient backdrop.',
        lighting: 'Single overhead narrow spotlight (5000K daylight), zero fill light for dramatic contrast',
        cameraLens: 'Phase One XF 100MP, Schneider Kreuznach 120mm Macro f/4.0',
        propsLocation: 'Controlled studio environment, matte black floor',
        wardrobeStyling: 'N/A or model hands with matte black painted nails',
        aiPrompt: 'Studio hero shot of minimalist product on travertine pedestal, black studio background, single sharp spotlight, Phase One 100MP --ar 1:1',
        sampleImageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=85'
      },
      {
        id: 'ps-lm-2',
        title: 'Architectural Void Posing',
        type: 'Model Portrait',
        description: 'Model dressed in sculptural black neoprene dress standing against a 10-meter raw concrete wall.',
        lighting: 'Hard noon sunlight casting long geometric shadows',
        cameraLens: 'Sony A1, FE 35mm f/1.4 GM',
        propsLocation: 'Modernist concrete gallery courtyard',
        wardrobeStyling: 'Sculptural black architectural dress, zero jewelry, slicked back hair',
        aiPrompt: 'High fashion editorial model in black architectural gown standing near concrete wall with sharp shadow lines, minimalist style --ar 4:5',
        sampleImageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    brandVoice: {
      personalityTraits: ['Pristine', 'Calculated', 'Radical', 'Monolithic', 'Essential'],
      toneDescription: 'Minimalist and declarative. Avoids decorative adjectives. Commands respect through brevity.',
      dos: [
        'Embrace massive negative space and wide margins',
        'Use exact geometric alignment and sans-serif typography',
        'Focus on structural raw materials (titanium, travertine, glass)'
      ],
      donts: [
        'Never clutter layouts with secondary badges or decorative ribbons',
        'Avoid soft pastel gradients or overly playful copy',
        'Do not use multiple contrasting font families simultaneously'
      ],
      taglineIdeas: [
        'Form Reduced to Essence.',
        'Nothing Added. Nothing Lacking.',
        'The Geometry of Pure Luxury.',
        'Absolute Clarity.'
      ],
      sampleCopy: {
        heroTitle: 'ESSENCE OVER EXCESS',
        subheading: 'Engineered from single-block aerospace grade titanium and honed travertine stone.',
        brandManifesto: 'Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away. We design for the spaces between words, the silence between notes, and the purity of pure form.'
      },
      typography: {
        headingFont: 'Plus Jakarta Sans',
        headingStyle: 'Bold or SemiBold, tight letter spacing (-0.03em)',
        bodyFont: 'Plus Jakarta Sans',
        bodyStyle: 'Light 300, generous tracking (+0.02em)',
        accentFont: 'JetBrains Mono',
        accentStyle: 'Uppercase spec tags, coordinates, and serial markers',
        sampleHeadline: 'MONOLITH SERIES 01',
        sampleBody: 'Precision CNC-milled from solid blocks of T6 aluminum. An exercise in extreme structural purity.'
      }
    }
  },

  'neo-riviera': {
    id: 'neo-riviera',
    name: 'Neo-Riviera Resort',
    tagline: 'Mediterranean Sun & Leisure Glamour',
    description: 'Golden hour coastal light, terracotta tiles, vintage speedboats, sun-bleached linen, and carefree aristocratic leisure.',
    aestheticKeywords: ['Terracotta', 'Coastal Linen', 'Golden Hour', 'Riviera Yachting', 'Warm Azure', 'Luxe Leisure'],
    brandVoiceSummary: 'Warm, breezy, evocative, and effortlessly glamorous. Feels like a perpetual summer in Capri or Saint-Tropez.',
    moodboard: [
      {
        id: 'nr-1',
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
        title: 'Amalfi Cliffside View',
        category: 'Atmosphere',
        prompt: 'Amalfi coast cliffside villa terrace looking over turquoise Mediterranean sea, golden hour sunlight, terracotta planters --ar 16:9 --v 6.0',
        aspectRatio: 'landscape'
      },
      {
        id: 'nr-2',
        url: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=85',
        title: 'Sun-Drenched Linen Detail',
        category: 'Texture',
        prompt: 'Sun-drenched white linen shirt fabric blowing in coastal breeze, golden sunlight flare, high contrast ocean backdrop --ar 1:1 --v 6.0',
        aspectRatio: 'square'
      },
      {
        id: 'nr-3',
        url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
        title: 'Riviera Model Posing',
        category: 'Lifestyle',
        prompt: 'Chic female model with oversized tortoise shell sunglasses resting on vintage mahogany speedboat deck, summer glamour --ar 3:4 --v 6.0',
        aspectRatio: 'portrait'
      },
      {
        id: 'nr-4',
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=85',
        title: 'Terracotta Villa Architecture',
        category: 'Architecture',
        prompt: 'Mediterranean terracotta archway, bougainvillea flowers, warm stone floor, sunbeams casting lattice shadows --ar 4:5 --v 6.0',
        aspectRatio: 'portrait'
      }
    ],
    colorPalette: [
      { hex: '#C85A32', name: 'Terracotta Clay', role: 'Primary', usage: 'Warm accent walls, primary leather goods, brand packaging' },
      { hex: '#1E3A8A', name: 'Deep Cobalt Azure', role: 'Secondary', usage: 'Ocean contrast elements, resort wear trims' },
      { hex: '#E5C158', name: 'Capri Sun Gold', role: 'Accent', usage: 'Sunbeam highlights, metallic buckles, summer tags' },
      { hex: '#F7F3E9', name: 'Sunbleached Linen', role: 'Neutral Light', usage: 'Canvas backdrop, website light mode background' },
      { hex: '#1C1917', name: 'Volcanic Espresso', role: 'Neutral Dark', usage: 'Typography, luxury eyewear frames' },
      { hex: '#7C9082', name: 'Olive Grove Green', role: 'Secondary', usage: 'Biophilic elements, coastal foliage highlights' }
    ],
    photoshootShots: [
      {
        id: 'ps-nr-1',
        title: 'Speedboat Deck Sunset Hero',
        type: 'Hero Shot',
        description: 'Golden hour shot aboard a classic wooden Riva speedboat with warm sea spray and vintage sun glare.',
        lighting: 'Low-angle golden hour sunset (7:15 PM), warm lens flare',
        cameraLens: 'Leica SL2, Summilux-SL 35mm f/1.4 ASPH',
        propsLocation: 'Open Mediterranean sea off Capri island',
        wardrobeStyling: 'Crisp white linen shirt, navy swim shorts, gold chronograph watch',
        aiPrompt: 'Hero luxury campaign of model on classic wooden speedboat in Capri at sunset, golden hour light, Leica camera --ar 16:9',
        sampleImageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    brandVoice: {
      personalityTraits: ['Effortless', 'Sun-Kissed', 'Sensual', 'Glamorous', 'Exquisite'],
      toneDescription: 'Inviting, poetic, and relaxed. Evokes sensory memories of warm ocean breezes and spritz aperitifs.',
      dos: [
        'Incorporate warm natural light flares and sea blue contrast accents',
        'Focus on tactile resort materials like washed linen and woven raffia',
        'Use romantic titles inspired by Mediterranean destinations'
      ],
      donts: [
        'Avoid cold corporate tech lingo or sterile indoor studio shots',
        'Do not use harsh neon colors or artificial synthetic textures',
        'Avoid cluttered typography that disrupts breezy openness'
      ],
      taglineIdeas: [
        'Endless Summer. Eternal Style.',
        'Bathed in Mediterranean Sunlight.',
        'The Art of High Leisure.',
        'Escape to the Riviera State of Mind.'
      ],
      sampleCopy: {
        heroTitle: 'THE ART OF ETERNAL LEISURE',
        subheading: 'Sun-bleached linen and handcrafted leather accessories designed for coastal wanderlust.',
        brandManifesto: 'Where the azure sea meets cliffside terracotta, time slows down to the cadence of rolling waves. We craft pieces that carry the warmth of Saint-Tropez afternoons into every day.'
      },
      typography: {
        headingFont: 'Playfair Display',
        headingStyle: 'Italic or Regular, elegant high-contrast serif',
        bodyFont: 'Plus Jakarta Sans',
        bodyStyle: 'Regular 400 with warm line-height',
        accentFont: 'Cormorant Garamond',
        accentStyle: 'Italic captions and destination coordinates',
        sampleHeadline: 'La Dolce Vita Collection',
        sampleBody: 'Hand-woven raffia totes and pure Italian silk shirts tailored for long afternoons by the shore.'
      }
    }
  },

  'high-fashion-editorial': {
    id: 'high-fashion-editorial',
    name: 'High-Fashion Editorial',
    tagline: 'Avant-Garde Drama & Runway Tension',
    description: 'Cinematic low-key lighting, high tension poses, glossy vinyl textures, dark romanticism, and bold theatrical layouts.',
    aestheticKeywords: ['Dramatic Lighting', 'Avant-Garde', 'Vogue Aesthetics', 'High Tension', 'Dark Romanticism', 'Polished Chrome'],
    brandVoiceSummary: 'Daring, provocative, enigmatic, and unapologetic. Pushes the boundaries of convention.',
    moodboard: [
      {
        id: 'hfe-1',
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85',
        title: 'Runway Silhouette Tension',
        category: 'Lifestyle',
        prompt: 'Avant-garde fashion editorial model in dark moody studio, dramatic red edge lighting, glossy leather outfit, sharp shadows --ar 3:4 --v 6.0',
        aspectRatio: 'portrait'
      },
      {
        id: 'hfe-2',
        url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85',
        title: 'Glossy Chrome & Glass Macro',
        category: 'Texture',
        prompt: 'Macro shot of liquid metal chrome surface reflecting neon red and deep emerald light --ar 1:1 --v 6.0',
        aspectRatio: 'square'
      },
      {
        id: 'hfe-3',
        url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000&q=85',
        title: 'Nocturnal Atelier Atmosphere',
        category: 'Atmosphere',
        prompt: 'Nocturnal city runway stage, wet asphalt reflection, flash photography style, high fashion tension --ar 16:9 --v 6.0',
        aspectRatio: 'landscape'
      }
    ],
    colorPalette: [
      { hex: '#090A0C', name: 'Nocturnal Midnight', role: 'Neutral Dark', usage: 'Dominant canvas background, dark mode surfaces' },
      { hex: '#8B0000', name: 'Crimson Velvet', role: 'Primary', usage: 'Dramatic accent strokes, runway highlights, hero tags' },
      { hex: '#D4AF37', name: 'Polished Brass', role: 'Metallic', usage: 'Hardware buckles, glossy embellishments' },
      { hex: '#4B0082', name: 'Deep Indigo Shadow', role: 'Secondary', usage: 'Shadow gradients, ambient glow underlays' },
      { hex: '#F0E6D2', name: 'Ivory Satin', role: 'Neutral Light', usage: 'High contrast text, silk garment references' },
      { hex: '#333333', name: 'Gunmetal Titanium', role: 'Accent', usage: 'Structural frames, metallic foil' }
    ],
    photoshootShots: [
      {
        id: 'ps-hfe-1',
        title: 'The Crimson Shadow Hero',
        type: 'Hero Shot',
        description: 'Low-key studio portrait with narrow red theatrical spotlight highlighting sharp facial structure and glossy leather jacket.',
        lighting: 'High-contrast studio strobe with red color gel + honeycomb grid',
        cameraLens: 'Hasselblad H6D-100c, HC 100mm f/2.2',
        propsLocation: 'Dark infinity cove studio',
        wardrobeStyling: 'Asymmetrical black leather trench coat, patent leather boots',
        aiPrompt: 'High fashion editorial photography, model in black leather trench coat with dramatic red rim lighting, dark background, Hasselblad 100MP --ar 3:4',
        sampleImageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    brandVoice: {
      personalityTraits: ['Provocative', 'Enigmatic', 'Avant-Garde', 'Theatrical', 'Unapologetic'],
      toneDescription: 'Bold, poetic, and sharp. Writes like a high-fashion runway manifesto.',
      dos: [
        'Utilize high-contrast editorial photography with dramatic lighting',
        'Pair oversized serif headlines with ultra-clean body copy',
        'Create high-tension graphic layouts with unexpected asymmetry'
      ],
      donts: [
        'Avoid safe, generic corporate templates or pastel softness',
        'Never compromise on visual intensity or edge',
        'Do not over-use standard stock photography without editorial grade lighting'
      ],
      taglineIdeas: [
        'Defy the Ordinary.',
        'Dark Glamour. Absolute Control.',
        'Beyond the Boundary of Fashion.',
        'The Runway Belongs to the Bold.'
      ],
      sampleCopy: {
        heroTitle: 'UNAPOLOGETIC AVANT-GARDE',
        subheading: 'Where dark romanticism meets precision tailoring for the nocturnal elite.',
        brandManifesto: 'We do not follow trends; we provoke them. Our designs exist at the intersection of haute couture tension, liquid metal, and relentless nocturnal power.'
      },
      typography: {
        headingFont: 'Playfair Display',
        headingStyle: 'Bold Italic, high contrast letterform',
        bodyFont: 'Plus Jakarta Sans',
        bodyStyle: 'Medium 500, tight spacing',
        accentFont: 'JetBrains Mono',
        accentStyle: 'Uppercase runway specs and timecodes',
        sampleHeadline: 'NOCTURNE EDITION 04',
        sampleBody: 'Scultped from obsidian calfskin with hand-hammered chrome hardware. Designed for the stage.'
      }
    }
  },

  'organic-sanctuary': {
    id: 'organic-sanctuary',
    name: 'Organic Warm Sanctuary',
    tagline: 'Biophilic Serenity & Mindful Quiet Luxury',
    description: 'Warm travertine, unbleached linen, raw ceramic clay, soft alabaster light, and biophilic architectural harmony.',
    aestheticKeywords: ['Biophilic', 'Travertine & Clay', 'Unbleached Linen', 'Wabi-Sabi', 'Earth Tones', 'Mindful Serenity'],
    brandVoiceSummary: 'Calming, tactile, grounded, and deeply restorative. Invites quiet contemplation.',
    moodboard: [
      {
        id: 'os-1',
        url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=85',
        title: 'Earth Toned Interior Sanctuary',
        category: 'Architecture',
        prompt: 'Minimalist wabi-sabi room interior, soft beige plastered walls, olive tree in ceramic pot, morning sunlight cast on floor --ar 4:5 --v 6.0',
        aspectRatio: 'portrait'
      },
      {
        id: 'os-2',
        url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85',
        title: 'Raw Clay & Botanical Texture',
        category: 'Texture',
        prompt: 'Macro detail of handmade ceramic bowl with raw unglazed texture next to dried eucalyptus leaves, soft warm light --ar 1:1 --v 6.0',
        aspectRatio: 'square'
      }
    ],
    colorPalette: [
      { hex: '#7A6B5D', name: 'Warm Terracotta Sand', role: 'Primary', usage: 'Primary brand walls, natural packaging' },
      { hex: '#4A5340', name: 'Sage Botanica', role: 'Secondary', usage: 'Biophilic accents, botanical foliage graphics' },
      { hex: '#EBE5DC', name: 'Alabaster Plaster', role: 'Neutral Light', usage: 'Main background canvas, plaster textures' },
      { hex: '#2A2623', name: 'Charcoal Oak', role: 'Neutral Dark', usage: 'Typography, dark wood furniture accents' },
      { hex: '#D2B48C', name: 'Unbleached Linen', role: 'Accent', usage: 'Subtle container cards, textile references' },
      { hex: '#A39171', name: 'Warm Ochre', role: 'Metallic', usage: 'Soft warm metallic accents, brass foil' }
    ],
    photoshootShots: [
      {
        id: 'ps-os-1',
        title: 'Sun-Drenched Sanctuary Hero',
        type: 'Hero Shot',
        description: 'Quiet morning light softly illuminating a handcrafted ceramic vessel resting on a plaster niche.',
        lighting: 'Diffused 100% natural morning sunlight filtered through tree leaves',
        cameraLens: 'Fujifilm GFX 100 II, GF 110mm f/2.0 R LM WR',
        propsLocation: 'Custom plaster niche in minimalist Kyoto-inspired pavilion',
        wardrobeStyling: 'Loose raw silk kimono robe, natural beige tones',
        aiPrompt: 'Minimalist wabi-sabi ceramic product in plaster wall niche, morning leaf shadows, Fujifilm GFX medium format --ar 4:5',
        sampleImageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    brandVoice: {
      personalityTraits: ['Restorative', 'Tactile', 'Mindful', 'Organic', 'Grounding'],
      toneDescription: 'Gentle, thoughtful, and serene. Uses sensory words associated with touch and breath.',
      dos: [
        'Use soft earth-toned palettes and organic curvilinear shapes',
        'Emphasize natural sustainable craftsmanship and raw textures',
        'Keep letter-spacing airy and layout structures unhurried'
      ],
      donts: [
        'Avoid high-contrast neon colors or aggressive sales urgency',
        'Do not overload pages with dense, cramped information',
        'Avoid harsh artificial lighting in brand photography'
      ],
      taglineIdeas: [
        'Return to the Essential.',
        'Sanctuary in Every Tactile Detail.',
        'Mindful Luxury for Quiet Spaces.',
        'Rooted in Earth & Light.'
      ],
      sampleCopy: {
        heroTitle: 'A SANCTUARY FOR THE SENSES',
        subheading: 'Hand-crafted from raw clay, organic linen, and natural botanical essences.',
        brandManifesto: 'In a world of constant digital noise, we create calm. Our objects are tactile invitations to slow down, breathe deeply, and reconnect with the quiet beauty of natural elements.'
      },
      typography: {
        headingFont: 'Cormorant Garamond',
        headingStyle: 'Regular / Italic Title Case, graceful serif curves',
        bodyFont: 'Plus Jakarta Sans',
        bodyStyle: 'Light 300, warm open tracking',
        accentFont: 'Playfair Display',
        accentStyle: 'Subtle italic subtitles',
        sampleHeadline: 'The Botanical Living Series',
        sampleBody: 'Crafted from unbleached linen and wild harvested botanicals. Designed to bring organic harmony to daily rituals.'
      }
    }
  },

  'cyber-luxe': {
    id: 'cyber-luxe',
    name: 'Cyber-Luxe Futurism',
    tagline: 'High-Tech Precision & Neon Titanium Aesthetics',
    description: 'Polished titanium chrome, dark neon slate, laser geometry, futuristic editorial photography, and high-performance digital luxury.',
    aestheticKeywords: ['Polished Chrome', 'Neon Slate', 'Futuristic Luxury', 'Laser Geometry', 'High-Performance', 'Digital Atelier'],
    brandVoiceSummary: 'Visionary, high-tech, razor-sharp, and futuristic. Speaks to early adopters of elite innovation.',
    moodboard: [
      {
        id: 'cl-1',
        url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85',
        title: 'Futuristic Architecture & Titanium',
        category: 'Architecture',
        prompt: 'Futuristic luxury skyscraper penthouse at night, chrome furniture, subtle cyan laser illumination, Tokyo skylight --ar 16:9 --v 6.0',
        aspectRatio: 'landscape'
      },
      {
        id: 'cl-2',
        url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=85',
        title: 'Liquid Mercury Surface Macro',
        category: 'Texture',
        prompt: 'Macro of liquid chrome mercury ripples reflecting dark cyan and violet neon light, ultra high resolution --ar 1:1 --v 6.0',
        aspectRatio: 'square'
      }
    ],
    colorPalette: [
      { hex: '#0B0F19', name: 'Deep Space Navy', role: 'Neutral Dark', usage: 'Primary UI dark mode backdrop, packaging boxes' },
      { hex: '#00F0FF', name: 'Cyber Cyan Neon', role: 'Primary', usage: 'High-tech accent strokes, digital status indicators' },
      { hex: '#E2E8F0', name: 'Liquid Silver', role: 'Metallic', usage: 'Typography, chrome hardware embellishments' },
      { hex: '#7000FF', name: 'Electric Violet', role: 'Secondary', usage: 'Gradient glows, secondary badges' },
      { hex: '#1E293B', name: 'Titanium Slate', role: 'Neutral Light', usage: 'Card containers, border accents' },
      { hex: '#FF0055', name: 'Laser Magenta', role: 'Accent', usage: 'Rare urgent callouts and futuristic indicators' }
    ],
    photoshootShots: [
      {
        id: 'ps-cl-1',
        title: 'Neo-Tokyo Penthouse Hero',
        type: 'Hero Shot',
        description: 'Nighttime high-fashion shoot inside a modern glass skyscraper with cyan neon reflections on chrome surfaces.',
        lighting: 'Dual neon LED tubes (Cyan & Electric Violet) combined with low ambient cityscape',
        cameraLens: 'Sony A7R V, FE 24-70mm f/2.8 GM II',
        propsLocation: 'Glass-walled penthouse overlooking futuristic city skyline',
        wardrobeStyling: 'Metallic silver trench coat, sleek visor eyewear',
        aiPrompt: 'Cyberpunk luxury fashion editorial, model in silver coat in penthouse at night overlooking neon city, Sony A7R V --ar 16:9',
        sampleImageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    brandVoice: {
      personalityTraits: ['Visionary', 'Razor-Sharp', 'High-Performance', 'Futuristic', 'Elite'],
      toneDescription: 'High-tech and crisp. Uses technical vocabulary with high aesthetic polish.',
      dos: [
        'Pair neon cyan/violet accent glows with deep dark slate backgrounds',
        'Use monospaced technical font accents alongside high-tech sans-serifs',
        'Highlight precision engineering, carbon fiber, and titanium alloys'
      ],
      donts: [
        'Avoid retro vintage elements or rustic unpolished textures',
        'Do not compromise on high-resolution sharp digital imagery',
        'Avoid slow, overly traditional copy tone'
      ],
      taglineIdeas: [
        'Engineered for the Next Century.',
        'The Quantum Threshold of Luxury.',
        'Precision Beyond Human Touch.',
        'Futurism Realized.'
      ],
      sampleCopy: {
        heroTitle: 'THE QUANTUM THRESHOLD',
        subheading: 'Forged from titanium matrix alloys and laser-sculpted sapphire crystal.',
        brandManifesto: 'We exist at the precipice of tomorrow. Where advanced materials science meets haute design, we forge tools and artifacts for the architects of the future.'
      },
      typography: {
        headingFont: 'Plus Jakarta Sans',
        headingStyle: 'Bold, tight letter spacing, crisp vector lines',
        bodyFont: 'Plus Jakarta Sans',
        bodyStyle: 'Regular 400 with high legibility',
        accentFont: 'JetBrains Mono',
        accentStyle: 'Technical data coordinates, version tags, and code blocks',
        sampleHeadline: 'APEX VECTOR 0.9',
        sampleBody: 'Integrated with neural feedback architecture and Grade 5 titanium housing. Built for extreme performance.'
      }
    }
  }
};
