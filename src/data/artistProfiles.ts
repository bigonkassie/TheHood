export interface ContentDna {
  hookSpeed: string
  visualDensity: string
  audioCharacter: string
  captionStyle: string
  emotionalPull: string
  formatMix: string
}

export interface TrendCluster {
  name: string
  growth: string
  hot?: boolean
}

export interface ContentGap {
  title: string
  desc: string
}

export interface NeighborCard {
  handle: string
  deo: number
  cluster: string
  badge?: string
}

export interface ArtistProfile {
  handle: string
  name: string
  deoScore: number
  followers: string
  engagement: string
  postsAnalysed: number
  contentIdentity: string
  clusterName: string
  clusterTrend: string
  contentDna: ContentDna
  trendClusters: TrendCluster[]
  contentGaps: ContentGap[]
  neighborhoodCreators: Array<{ handle: string; similarity: number }>
  similarFormats: string[]
  storytellingStyles: string[]
  risingVariations: string[]
  neighborhoodCards: NeighborCard[]
}

export const artistProfiles: Record<string, ArtistProfile> = {
  ayrastarr: {
    handle: '@ayrastarr',
    name: 'Ayra Starr',
    deoScore: 94,
    followers: '4.2M',
    engagement: '9.1%',
    postsAnalysed: 84,
    contentIdentity: 'Emotional Afrobeats Pop — cinematic visuals, vulnerable storytelling, high-energy hooks that convert casual scrollers into stans.',
    clusterName: 'Afrobeats Pop Vanguard',
    clusterTrend: '+18% this month',
    contentDna: {
      hookSpeed: 'Immediate — movement or lyric drop within 1.2s',
      visualDensity: 'High contrast, fashion-forward with natural light breaks',
      audioCharacter: 'Rich vocal layering, melody-first even in trending audio',
      captionStyle: 'Short punchy lines + single emoji. Minimal hashtags.',
      emotionalPull: 'Vulnerability + confidence duality — "I feel this" energy',
      formatMix: '60% performance/dance, 25% lifestyle, 15% fan engagement',
    },
    trendClusters: [
      { name: 'Afrobeats Pop', growth: '+18%', hot: true },
      { name: 'Fashion x Music', growth: '+24%', hot: true },
      { name: 'Emotional Storytelling', growth: '+11%' },
      { name: 'Studio Sessions', growth: '+7%' },
    ],
    contentGaps: [
      { title: 'Behind-the-sound content', desc: 'Production and songwriting process BTS drives 3x saves in this cluster — no consistent presence from this account.' },
      { title: 'Long-form fan dialogue', desc: 'Q&A and reply-to-comment video formats are exploding in the afropop space. Zero adoption here yet.' },
      { title: 'Collab content with diaspora creators', desc: 'UK and US afrobeats influencers are creating crossover moments. This gap is unowned.' },
    ],
    neighborhoodCreators: [
      { handle: '@tems', similarity: 88 },
      { handle: '@officialpsquare', similarity: 74 },
      { handle: '@burnaboygram', similarity: 71 },
      { handle: '@davido', similarity: 68 },
    ],
    similarFormats: ['Trending audio lip-sync with original choreography', 'Outfit transition reels', 'Studio vocal snippet drops'],
    storytellingStyles: ['First-person emotional confessional', 'Aspirational lifestyle montage', 'Performance-as-statement'],
    risingVariations: ['Acoustic rework reels', 'Fan duet invitations', 'Candid travel diary drops'],
    neighborhoodCards: [
      { handle: '@tems', deo: 96, cluster: 'Afro Soul', badge: 'HOT' },
      { handle: '@burnaboygram', deo: 93, cluster: 'Afrobeats Global', badge: 'TOP' },
      { handle: '@oxlade', deo: 89, cluster: 'Afro Soul Pop' },
      { handle: '@officialpsquare', deo: 85, cluster: 'Afrobeats Legacy' },
      { handle: '@simi', deo: 83, cluster: 'Indie Afro Pop' },
      { handle: '@laycon', deo: 78, cluster: 'Rap x Afrobeats' },
    ],
  },

  heisrema: {
    handle: '@heisrema',
    name: 'Rema',
    deoScore: 91,
    followers: '6.8M',
    engagement: '7.4%',
    postsAnalysed: 97,
    contentIdentity: 'Calm Wavy Dominance — effortlessly cool energy, genre-bending aesthetic, global pop ambition wrapped in Afrobeats DNA.',
    clusterName: 'Afrobeats Fusion Global',
    clusterTrend: '+22% this month',
    contentDna: {
      hookSpeed: 'Slow-burn open — first 2s sets vibe, payoff by 4s',
      visualDensity: 'Moody, low-saturation palette with sporadic colour pops',
      audioCharacter: 'Calm delivery over hi-energy production — the contrast IS the hook',
      captionStyle: 'One-word or no-word captions. Lets the visual speak.',
      emotionalPull: 'Cool detachment that paradoxically creates FOMO and aspiration',
      formatMix: '45% aesthetic lifestyle, 35% music drops, 20% behind-scenes',
    },
    trendClusters: [
      { name: 'Afrobeats Fusion', growth: '+22%', hot: true },
      { name: 'Global Pop Crossover', growth: '+31%', hot: true },
      { name: 'Aesthetic Lifestyle', growth: '+15%' },
      { name: 'Lagos Street Culture', growth: '+9%' },
    ],
    contentGaps: [
      { title: 'Fan-facing personality content', desc: 'Rema\'s mystique is strong but personality-driven content (humor, candid takes) outperforms pure aesthetic in sustained engagement.' },
      { title: 'International collaboration moments', desc: 'Collab announcement content with Western artists performs 5x average in this cluster — untapped runway here.' },
      { title: 'Trending sound adoption speed', desc: 'Slower to adopt rising TikTok audio than peers. First-mover advantage on trending sounds is being left on the table.' },
    ],
    neighborhoodCreators: [
      { handle: '@wizkidayo', similarity: 84 },
      { handle: '@burnaboygram', similarity: 81 },
      { handle: '@davido', similarity: 73 },
      { handle: '@omahlay', similarity: 69 },
    ],
    similarFormats: ['Cinematic location drop reels', 'Minimal-caption vibe posts', 'Studio recording glimpses'],
    storytellingStyles: ['Visual mood board storytelling', 'Enigmatic drop-and-disappear', 'Slow reveal announcement'],
    risingVariations: ['Genre-fusion preview clips', 'International press moment highlights', 'Ambient day-in-life vlogs'],
    neighborhoodCards: [
      { handle: '@wizkidayo', deo: 97, cluster: 'Afrobeats Global', badge: 'TOP' },
      { handle: '@burnaboygram', deo: 93, cluster: 'Afrobeats Global' },
      { handle: '@omahlay', deo: 88, cluster: 'Afro R&B', badge: 'HOT' },
      { handle: '@davido', deo: 90, cluster: 'Afrobeats Pop' },
      { handle: '@bnxn', deo: 86, cluster: 'Afro Soul' },
      { handle: '@victoo', deo: 79, cluster: 'Afropop Fusion' },
    ],
  },

  johnnydrille: {
    handle: '@johnnydrille',
    name: 'Johnny Drille',
    deoScore: 90,
    followers: '1.1M',
    engagement: '11.2%',
    postsAnalysed: 62,
    contentIdentity: 'Intimate Indie Soul — acoustic-first storytelling, warm visual language, the rare Nigerian creator whose audience comes for the person not just the music.',
    clusterName: 'Indie Soul / Alt Naija',
    clusterTrend: '+14% this month',
    contentDna: {
      hookSpeed: 'Gentle — opens with atmosphere or soft vocal, earns attention not demands it',
      visualDensity: 'Warm, grainy, low-fi aesthetic — authenticity over polish',
      audioCharacter: 'Acoustic guitar, natural room sound, intimate mic presence',
      captionStyle: 'Storytelling captions — 2-4 sentences. Context matters.',
      emotionalPull: 'Nostalgia + warmth + quiet longing. Makes you miss someone.',
      formatMix: '50% acoustic performances, 30% narrative vlogs, 20% fan covers',
    },
    trendClusters: [
      { name: 'Indie Naija', growth: '+14%', hot: true },
      { name: 'Acoustic Cover Culture', growth: '+19%', hot: true },
      { name: 'Slow-Burn Storytelling', growth: '+8%' },
      { name: 'Wedding / Love Soundtrack', growth: '+12%' },
    ],
    contentGaps: [
      { title: 'Songwriting process content', desc: 'The "how I wrote this" format is exploding in the indie space globally. Johnny\'s songwriting credibility makes this a massive untapped asset.' },
      { title: 'Covers of trending mainstream songs', desc: 'Indie-acoustic covers of afrobeats hits are algorithm gold. This cluster performs 4x base reach.' },
      { title: 'Duet/collab acoustic videos', desc: 'Cross-genre acoustic collabs are creating new audience bridges. Zero here — prime opportunity.' },
    ],
    neighborhoodCreators: [
      { handle: '@simi', similarity: 86 },
      { handle: '@adekunleGold', similarity: 83 },
      { handle: '@praizworld', similarity: 71 },
      { handle: '@falzthebahdguy', similarity: 64 },
    ],
    similarFormats: ['Unplugged living room sessions', 'Storytime caption + single image', 'Fan song dedication posts'],
    storytellingStyles: ['Letter-to-audience narrative', 'Memory and nostalgia callback', 'Quiet revelation moments'],
    risingVariations: ['Multi-part song story series', 'Raw vocal mic test drops', 'Acoustic mashup formats'],
    neighborhoodCards: [
      { handle: '@simi', deo: 83, cluster: 'Indie Afro Pop', badge: 'TOP' },
      { handle: '@adekunleGold', deo: 88, cluster: 'Afro Soul' },
      { handle: '@asa', deo: 81, cluster: 'World Indie' },
      { handle: '@praizworld', deo: 76, cluster: 'Gospel Soul' },
      { handle: '@cobhams', deo: 74, cluster: 'Neo Soul Nigeria' },
      { handle: '@niniola', deo: 72, cluster: 'House Afro' },
    ],
  },

  ladipoe: {
    handle: '@ladipoe',
    name: 'Ladipoe',
    deoScore: 88,
    followers: '890K',
    engagement: '8.6%',
    postsAnalysed: 71,
    contentIdentity: 'Sharp Lyrical Architect — rap punchlines as visual captions, intelligent humor, the only Nigerian rapper who makes thinking feel like dancing.',
    clusterName: 'Afrap / Spoken Word Elite',
    clusterTrend: '+10% this month',
    contentDna: {
      hookSpeed: 'Punchline-first — opens mid-sentence or with the quotable',
      visualDensity: 'Clean, minimal backgrounds — the words ARE the visual',
      audioCharacter: 'Rhythmic speech cadence even in casual clips. Every word intentional.',
      captionStyle: 'Lyric drops, wordplay, rhetorical questions. High re-read value.',
      emotionalPull: 'Intellectual pride + cultural wit — "I get this, do you?" energy',
      formatMix: '40% rap snippet/quotable drops, 35% personality content, 25% collab',
    },
    trendClusters: [
      { name: 'Afrap', growth: '+10%', hot: true },
      { name: 'Lyricism Culture', growth: '+16%', hot: true },
      { name: 'Pan-African Identity', growth: '+13%' },
      { name: 'Humor x Hip-Hop', growth: '+8%' },
    ],
    contentGaps: [
      { title: 'Freestyle challenge content', desc: 'Impromptu freestyle formats are driving massive engagement in the rap space. Ladipoe\'s freestyle credibility is underutilized on social.' },
      { title: 'Verse breakdown / annotation', desc: '"What I meant by this line" content is blowing up on TikTok. Lyricists who do this see 5x comment engagement.' },
      { title: 'Brand-safe humor content series', desc: 'Branded content that uses Ladipoe\'s humor DNA is an untapped monetization cluster.' },
    ],
    neighborhoodCreators: [
      { handle: '@vectorthaviper', similarity: 82 },
      { handle: '@falzthebahdguy', similarity: 79 },
      { handle: '@blaqbonez', similarity: 76 },
      { handle: '@ajibolaolayinka', similarity: 68 },
    ],
    similarFormats: ['Quotable lyric drop reels', 'Reaction + commentary clips', 'Behind-the-verse BTS'],
    storytellingStyles: ['Punch-then-context', 'Cultural commentary through verse', 'Self-aware humor with depth'],
    risingVariations: ['Album bar annotation clips', 'Live audience reaction captures', 'Challenge-starter hooks'],
    neighborhoodCards: [
      { handle: '@vectorthaviper', deo: 85, cluster: 'Afro Hip-Hop' },
      { handle: '@falzthebahdguy', deo: 84, cluster: 'Rap x Comedy', badge: 'HOT' },
      { handle: '@blaqbonez', deo: 83, cluster: 'Alt Rap Nigeria' },
      { handle: '@odunlade', deo: 77, cluster: 'Nollywood x Music' },
      { handle: '@brainee', deo: 75, cluster: 'Indie Rap' },
      { handle: '@show_dem_camp', deo: 73, cluster: 'Alt Hip-Hop' },
    ],
  },

  thislovn: {
    handle: '@thislovn',
    name: 'Lovn',
    deoScore: 85,
    followers: '620K',
    engagement: '9.8%',
    postsAnalysed: 58,
    contentIdentity: 'Afro R&B Intimacy — soft-wave visual language, emotional vulnerability as strength, building a community of listeners who feel genuinely seen.',
    clusterName: 'Afro R&B Rising',
    clusterTrend: '+16% this month',
    contentDna: {
      hookSpeed: 'Melody-led open — voice or instrument within 1.5s establishes tone',
      visualDensity: 'Soft, warm tones. Candlelight aesthetic. Low-contrast intimacy.',
      audioCharacter: 'Breathy R&B vocals, minimal production in snippets, raw feel',
      captionStyle: 'Poetic fragment captions — incomplete sentences that invite projection',
      emotionalPull: 'Tender vulnerability — "this is the part I don\'t usually show"',
      formatMix: '55% intimate vocal performances, 25% mood visual posts, 20% personal share',
    },
    trendClusters: [
      { name: 'Afro R&B', growth: '+16%', hot: true },
      { name: 'Intimate Vocal', growth: '+21%', hot: true },
      { name: 'Soft Life Aesthetic', growth: '+14%' },
      { name: 'Night Mood Content', growth: '+9%' },
    ],
    contentGaps: [
      { title: 'Vulnerability narrative series', desc: 'Multi-part personal stories are driving follower retention in this cluster. Single posts leave connection on the table.' },
      { title: 'Cross-cluster romantic storytelling', desc: 'Romantic/relationship commentary content blending music and life advice is growing 3x in the R&B space.' },
      { title: 'Live session clips', desc: 'Unedited live vocal moments are outperforming polished clips 2:1 in intimacy-cluster accounts. Untapped here.' },
    ],
    neighborhoodCreators: [
      { handle: '@tems', similarity: 78 },
      { handle: '@simi', similarity: 74 },
      { handle: '@omahlay', similarity: 71 },
      { handle: '@bnxn', similarity: 67 },
    ],
    similarFormats: ['Soft vocal snippet reels', 'Mood board photo series', 'Night drive audio posts'],
    storytellingStyles: ['Quiet confession format', 'Sensory detail storytelling', 'Open-ended emotional question'],
    risingVariations: ['Candlelit acoustic sessions', 'Voice note to song transformation', 'Whispered hook teasers'],
    neighborhoodCards: [
      { handle: '@tems', deo: 96, cluster: 'Afro Soul', badge: 'TOP' },
      { handle: '@omahlay', deo: 88, cluster: 'Afro R&B', badge: 'HOT' },
      { handle: '@simi', deo: 83, cluster: 'Indie Afro Pop' },
      { handle: '@bnxn', deo: 86, cluster: 'Afro Soul' },
      { handle: '@gyakie', deo: 80, cluster: 'Afropop Ghana' },
      { handle: '@amaarae', deo: 77, cluster: 'Alt Afropop' },
    ],
  },

  iam_magixx: {
    handle: '@iam_magixx',
    name: 'Magixx',
    deoScore: 82,
    followers: '510K',
    engagement: '8.2%',
    postsAnalysed: 55,
    contentIdentity: 'Effortless Afropop Energy — youthful, fun-forward, dance-baiting hooks with a personality that makes fans feel like they\'re hanging with a friend.',
    clusterName: 'New-Wave Afropop',
    clusterTrend: '+13% this month',
    contentDna: {
      hookSpeed: 'Fast — movement or beat drop in first 1s',
      visualDensity: 'Bright, saturated, energetic — Lagos street colour palette',
      audioCharacter: 'Upbeat afropop, catchy chorus-first, hooks designed for lip-sync',
      captionStyle: 'Playful, slang-heavy, emoji clusters. Gen-Z vernacular.',
      emotionalPull: 'Joy and celebration — music as the party, not the after-party',
      formatMix: '50% dance/performance, 30% personality/humor, 20% announcement',
    },
    trendClusters: [
      { name: 'New-Wave Afropop', growth: '+13%', hot: true },
      { name: 'Dance Challenge Culture', growth: '+28%', hot: true },
      { name: 'Street Fashion Nigeria', growth: '+11%' },
      { name: 'Youth Anthem Content', growth: '+9%' },
    ],
    contentGaps: [
      { title: 'Dance challenge seeding', desc: 'Explicitly launched dance challenges with tutorial step are generating 10-100x organic spread for artists in this cluster. Not yet deployed here.' },
      { title: 'Creator-to-creator challenges', desc: 'Tagging specific creators to participate in content drives algorithm lift and new audience bridges. Underused.' },
      { title: 'Behind-the-fun content', desc: 'Bloopers, outtakes, and rehearsal fails outperform polished content 3:1 in this cluster. None visible.' },
    ],
    neighborhoodCreators: [
      { handle: '@boyspyce', similarity: 84 },
      { handle: '@itsbayanni', similarity: 81 },
      { handle: '@ayrastarr', similarity: 72 },
      { handle: '@zinoleesky', similarity: 67 },
    ],
    similarFormats: ['Trending audio dance reels', 'Plug-and-play challenge starters', 'Fun personality Q&A'],
    storytellingStyles: ['Celebration-mode energy', 'Playful bragging rights', 'Best-friend charisma'],
    risingVariations: ['Street session dance drops', 'Reaction to fan covers', 'Challenge winner spotlights'],
    neighborhoodCards: [
      { handle: '@itsbayanni', deo: 79, cluster: 'Afropop', badge: 'HOT' },
      { handle: '@boyspyce', deo: 76, cluster: 'Indie Afrobeats' },
      { handle: '@zinoleesky', deo: 81, cluster: 'Naija Street Pop' },
      { handle: '@seun_kuti', deo: 74, cluster: 'Afrobeats Heritage' },
      { handle: '@fireboy_dml', deo: 87, cluster: 'Alt Afropop' },
      { handle: '@joeboy', deo: 84, cluster: 'Afro Soul Pop' },
    ],
  },

  itsbayanni: {
    handle: '@itsbayanni',
    name: 'Bayanni',
    deoScore: 79,
    followers: '445K',
    engagement: '7.9%',
    postsAnalysed: 49,
    contentIdentity: 'Textured Afropop Warmth — smooth vocal energy, warm color world, content that feels like a Sunday afternoon that slowly turns into a Friday night.',
    clusterName: 'Afropop Soul Blend',
    clusterTrend: '+9% this month',
    contentDna: {
      hookSpeed: 'Warm open — melodic intro or casual mood-set within 2s',
      visualDensity: 'Medium — warm tones, natural light, Lagos street meets studio',
      audioCharacter: 'Smooth afropop, clear vocal tone, easy listening with rhythmic bounce',
      captionStyle: 'Casual vibe captions, light humor, fan-addressing tone',
      emotionalPull: 'Feel-good warmth — the human side of celebrity',
      formatMix: '45% music performance, 35% casual lifestyle, 20% fan interaction',
    },
    trendClusters: [
      { name: 'Afropop Soul', growth: '+9%', hot: true },
      { name: 'Feel-Good Content', growth: '+17%', hot: true },
      { name: 'Lagos Day-in-Life', growth: '+11%' },
      { name: 'Smooth Vocal Snippets', growth: '+7%' },
    ],
    contentGaps: [
      { title: 'Consistent series content', desc: 'Recurring weekly series ("Sunday vibes", "studio diaries") drive follower retention 4x compared to one-off posts. No consistent series here.' },
      { title: 'Comment response video format', desc: '"Responding to your comments" videos are driving outsized engagement in this cluster. Not adopted yet.' },
      { title: 'Collaboration spotlight content', desc: 'Featuring other artists/producers in the content frame (not just songs) builds credibility and cross-audience reach. Untapped.' },
    ],
    neighborhoodCreators: [
      { handle: '@iam_magixx', similarity: 81 },
      { handle: '@fireboy_dml', similarity: 76 },
      { handle: '@joeboy', similarity: 74 },
      { handle: '@boyspyce', similarity: 70 },
    ],
    similarFormats: ['Smooth vocal performance reels', 'Warm lifestyle day-in-life', 'Fan appreciation posts'],
    storytellingStyles: ['Casual hangout energy', 'Warm personal revelation', 'Joy-forward celebration'],
    risingVariations: ['Sunday chill session format', 'Studio snippet + caption story', 'Artist appreciation callouts'],
    neighborhoodCards: [
      { handle: '@joeboy', deo: 84, cluster: 'Afro Soul Pop', badge: 'HOT' },
      { handle: '@fireboy_dml', deo: 87, cluster: 'Alt Afropop' },
      { handle: '@iam_magixx', deo: 82, cluster: 'New-Wave Afropop' },
      { handle: '@kizzdaniel', deo: 88, cluster: 'Afrobeats Pop' },
      { handle: '@Rexxie', deo: 76, cluster: 'Afrobeats Production' },
      { handle: '@boyspyce', deo: 76, cluster: 'Indie Afrobeats' },
    ],
  },

  boyspyce: {
    handle: '@boyspyce',
    name: 'Boy Spyce',
    deoScore: 76,
    followers: '380K',
    engagement: '8.8%',
    postsAnalysed: 44,
    contentIdentity: 'Indie Afrobeats Newcomer Energy — raw ambition made visible, underdog authenticity, content that documents a career in real time and brings fans on the journey.',
    clusterName: 'Indie Afrobeats Emerging',
    clusterTrend: '+7% this month',
    contentDna: {
      hookSpeed: 'Energy-first — opens with charisma or movement, no slow burn',
      visualDensity: 'High energy, quick cuts, natural and spontaneous feel',
      audioCharacter: 'Youthful afrobeats, high-energy delivery, melody-driven',
      captionStyle: 'Grateful and ambitious — "God did" energy with humility',
      emotionalPull: 'Underdog ambition — fans root for you because they believe in you',
      formatMix: '40% music performance, 30% personal milestones, 30% behind-scenes',
    },
    trendClusters: [
      { name: 'Emerging Afrobeats', growth: '+7%', hot: true },
      { name: 'Newcomer Storytelling', growth: '+22%', hot: true },
      { name: 'Milestone Content', growth: '+18%' },
      { name: 'Authentic Lagos Youth', growth: '+10%' },
    ],
    contentGaps: [
      { title: 'Journey documentation series', desc: 'Long-form "road to success" content series outperform individual posts 5x for emerging artists. Strong origin story waiting to be told.' },
      { title: 'Mentor-artist dynamic content', desc: 'Content showing the Mavin mentorship dynamic creates narrative depth and borrows equity from established artists.' },
      { title: 'Hyper-local Lagos content', desc: 'Street and neighborhood origin content is trending as authenticity differentiator. Not leveraged here yet.' },
    ],
    neighborhoodCreators: [
      { handle: '@iam_magixx', similarity: 79 },
      { handle: '@itsbayanni', similarity: 75 },
      { handle: '@cupidfszn', similarity: 72 },
      { handle: '@zinoleesky', similarity: 68 },
    ],
    similarFormats: ['First milestone celebration clips', 'Raw practice session drops', 'Fan DM response videos'],
    storytellingStyles: ['Hustle acknowledgement narrative', 'Grateful to be here energy', 'Before-and-after reveal'],
    risingVariations: ['Hometown street performance', 'Industry first-timer reaction', 'Collab request call-outs'],
    neighborhoodCards: [
      { handle: '@cupidfszn', deo: 71, cluster: 'Street Afropop' },
      { handle: '@iam_magixx', deo: 82, cluster: 'New-Wave Afropop' },
      { handle: '@zinoleesky', deo: 81, cluster: 'Naija Street Pop', badge: 'HOT' },
      { handle: '@lojay', deo: 78, cluster: 'Afro Soul Fusion' },
      { handle: '@fave', deo: 80, cluster: 'Afrobeats Pop' },
      { handle: '@cheque', deo: 77, cluster: 'Indie Afropop' },
    ],
  },

  cupidfszn: {
    handle: '@cupidfszn',
    name: 'Cupid',
    deoScore: 71,
    followers: '290K',
    engagement: '10.4%',
    postsAnalysed: 38,
    contentIdentity: 'Street Afropop Authenticity — raw Lagos energy, unapologetically local, high engagement rate despite lower reach signals a loyal core fanbase with strong conversion potential.',
    clusterName: 'Street Afropop Underground',
    clusterTrend: '+5% this month',
    contentDna: {
      hookSpeed: 'Aggressive-open — loud, immediate, in-your-face energy from frame 1',
      visualDensity: 'Raw, unfiltered, street-level — authenticity as aesthetic',
      audioCharacter: 'Street beats, heavy percussion, Lagos vernacular delivery',
      captionStyle: 'Slang-heavy, code-switching, area-boy energy in text form',
      emotionalPull: 'Pride of place — "for the streets, by the streets" energy',
      formatMix: '55% street performance, 25% lifestyle, 20% fan engagement',
    },
    trendClusters: [
      { name: 'Street Afropop', growth: '+5%' },
      { name: 'Naija Underground', growth: '+19%', hot: true },
      { name: 'Viral Street Energy', growth: '+14%', hot: true },
      { name: 'Lagos Youth Culture', growth: '+11%' },
    ],
    contentGaps: [
      { title: 'Crossover accessibility content', desc: 'Street artists who create one "entry-point" video per month (accessible to non-local audiences) see 4x follower growth vs those who don\'t.' },
      { title: 'Consistent upload cadence', desc: 'Irregular posting is costing algorithm visibility. Accounts in this cluster with 4+ posts/week see 3x the reach. Current cadence is ~1.5/week.' },
      { title: 'Caption storytelling upgrade', desc: 'Adding 1-sentence context captions to street content increases saves and shares by 60% in this cluster. Low effort, high return.' },
    ],
    neighborhoodCreators: [
      { handle: '@boyspyce', similarity: 77 },
      { handle: '@zinoleesky', similarity: 73 },
      { handle: '@lil_kesh', similarity: 68 },
      { handle: '@oladips', similarity: 64 },
    ],
    similarFormats: ['Street cypher drops', 'Area anthem performance clips', 'Raw unedited jam sessions'],
    storytellingStyles: ['Neighbourhood pride narrative', 'Hustle-from-nothing energy', 'Community call-and-response'],
    risingVariations: ['Street-to-studio contrast content', 'Area OG cosign moments', 'Underground showcase clips'],
    neighborhoodCards: [
      { handle: '@zinoleesky', deo: 81, cluster: 'Naija Street Pop', badge: 'HOT' },
      { handle: '@boyspyce', deo: 76, cluster: 'Indie Afrobeats' },
      { handle: '@lil_kesh', deo: 74, cluster: 'Street Afropop Legacy' },
      { handle: '@oladips', deo: 72, cluster: 'Afro Street Rap' },
      { handle: '@idowest', deo: 70, cluster: 'DMW Street Pop' },
      { handle: '@naira_marley', deo: 80, cluster: 'Marlian Pop' },
    ],
  },
}

// ── Artist Modal Data ─────────────────────────────────────────────────────────

export interface HoodMapNode {
  handle: string
  followers: string
  color: string
}

export interface ScanDetection {
  badge: string
  badgeColor: 'blue' | 'green' | 'amber'
  headline: string
  detail: string
  time: string
}

export interface ScanAlert {
  tag: string
  text: string
}

export interface ArtistModalData {
  hoodMapNodes: HoodMapNode[]
  unclaimedZone: string
  scanDetections: ScanDetection[]
  scanAlerts: ScanAlert[]
  briefHeading: string
  briefCluster: string
  briefScore: number
  briefCadence: {
    postsPerWeek: number
    peakWindow: string
    bestDay: string
  }
  briefInsight: string
}

const MODAL_DATA: Record<string, ArtistModalData> = {
  ayrastarr: {
    hoodMapNodes: [
      { handle: '@tiwa_savage', followers: '3.8M', color: '#FF6B35' },
      { handle: '@simi', followers: '2.1M', color: '#AB47BC' },
      { handle: '@lojay_', followers: '890K', color: '#4A9EFF' },
      { handle: '@ckay_yo', followers: '2.4M', color: '#26C6DA' },
    ],
    unclaimedZone: 'Unclaimed: Fan response series +312% growth',
    scanDetections: [
      { badge: 'NEW ENTRY', badgeColor: 'blue', headline: '@newcomer_afropop just entered your cluster', detail: 'New creator in Afropop Crossover. 78K followers · 89% similarity to your content style.', time: '2 hours ago' },
      { badge: 'RISING', badgeColor: 'green', headline: 'Fan response format up +312% in your cluster', detail: '4 creators are now using this format. Still unclaimed in your content mix.', time: '14 hours ago' },
      { badge: 'OPPORTUNITY', badgeColor: 'amber', headline: 'Outfit-to-music storytelling window open', detail: 'Nobody in your cluster owns this combination. First mover window: approximately 3 weeks.', time: 'Yesterday' },
    ],
    scanAlerts: [
      { tag: 'AFROPOP CROSSOVER', text: 'New entries in Afropop Crossover cluster' },
      { tag: 'GROWTH VELOCITY', text: 'Formats above +200% in your cluster' },
      { tag: 'GAP OPPORTUNITY', text: 'Unclaimed crossover opportunities' },
    ],
    briefHeading: 'Your category has a gap only you can own.',
    briefCluster: 'Afropop Crossover — Global',
    briefScore: 94,
    briefCadence: { postsPerWeek: 5, peakWindow: '7–9pm', bestDay: 'Friday' },
    briefInsight: 'Fan response and vocal reaction content are at the center of what\'s next in your cluster. Your combination of emotional authenticity and fashion identity puts you ahead of every other creator competing for this format. Three weeks is the window — post the first one this week.',
  },
  heisrema: {
    hoodMapNodes: [
      { handle: '@burnaboy', followers: '11.2M', color: '#FF6B35' },
      { handle: '@wizkidayo', followers: '9.8M', color: '#AB47BC' },
      { handle: '@davido', followers: '14.1M', color: '#4A9EFF' },
      { handle: '@omah_lay', followers: '2.3M', color: '#26C6DA' },
    ],
    unclaimedZone: 'Unclaimed: Alien concept series +289% growth',
    scanDetections: [
      { badge: 'NEW ENTRY', badgeColor: 'blue', headline: '@cinematic_artist_ entered your neighborhood', detail: 'New creator in Afrobeats Global. 134K followers · 87% similarity.', time: '3 hours ago' },
      { badge: 'RISING', badgeColor: 'green', headline: 'Alien concept format velocity: +289%', detail: 'Your visual identity is perfectly positioned. Still completely unclaimed.', time: '14 hours ago' },
      { badge: 'OPPORTUNITY', badgeColor: 'amber', headline: 'Cross-cultural lifestyle format window open', detail: 'Global audience documentation is rising fast. You are the most positioned artist for this.', time: 'Yesterday' },
    ],
    scanAlerts: [
      { tag: 'AFROBEATS GLOBAL', text: 'New entries in Afrobeats Global cluster' },
      { tag: 'GROWTH VELOCITY', text: 'Cinematic format velocity alerts' },
      { tag: 'GAP OPPORTUNITY', text: 'Global crossover opportunities' },
    ],
    briefHeading: 'Your visual world is unclaimed territory.',
    briefCluster: 'Afrobeats Global Mainstream',
    briefScore: 91,
    briefCadence: { postsPerWeek: 3, peakWindow: '8–10pm', bestDay: 'Wednesday' },
    briefInsight: 'Your visual aesthetic is globally distinctive and the cinematic/alien concept format is rising in exactly the spaces where your audience lives. Nobody at your level owns it consistently. One post a week in this direction for the next four weeks builds a visual world nobody can replicate.',
  },
  johnnydrille: {
    hoodMapNodes: [
      { handle: '@adekunleGOLD', followers: '2.4M', color: '#FF6B35' },
      { handle: '@praiz', followers: '1.1M', color: '#AB47BC' },
      { handle: '@bez_idakula', followers: '678K', color: '#4A9EFF' },
      { handle: '@wavychronicles', followers: '284K', color: '#26C6DA' },
    ],
    unclaimedZone: 'Unclaimed: Letter to younger self +312% growth',
    scanDetections: [
      { badge: 'NEW ENTRY', badgeColor: 'blue', headline: '@acoustic_ng just entered your cluster', detail: 'New creator in Acoustic Soul. 45K followers · 91% similarity.', time: '1 hour ago' },
      { badge: 'RISING', badgeColor: 'green', headline: 'Letter to younger self format up +312%', detail: 'Highest save rate format in your cluster. Zero creators own it consistently.', time: '14 hours ago' },
      { badge: 'OPPORTUNITY', badgeColor: 'amber', headline: 'Acoustic cover storytelling window open', detail: 'The format is rising. Your cluster is primed. Window: approximately 2 weeks.', time: 'Yesterday' },
    ],
    scanAlerts: [
      { tag: 'ACOUSTIC SOUL', text: 'New entries in Acoustic Soul cluster' },
      { tag: 'GROWTH VELOCITY', text: 'Intimate format velocity alerts' },
      { tag: 'GAP OPPORTUNITY', text: 'Storytelling format opportunities' },
    ],
    briefHeading: 'Your audience is ready for the deeper story.',
    briefCluster: 'Acoustic Soul Storytelling',
    briefScore: 90,
    briefCadence: { postsPerWeek: 4, peakWindow: '8–10pm', bestDay: 'Sunday' },
    briefInsight: 'The letter to younger self format is generating the highest save rates in the acoustic soul cluster globally. Your vocal credibility and authentic storytelling style are the exact combination this format requires. This is the moment to claim a format that will compound over time.',
  },
  ladipoe: {
    hoodMapNodes: [
      { handle: '@blaqbonez', followers: '1.8M', color: '#FF6B35' },
      { handle: '@falz', followers: '2.3M', color: '#AB47BC' },
      { handle: '@show_dem_camp', followers: '890K', color: '#4A9EFF' },
      { handle: '@manifestghana', followers: '1.1M', color: '#26C6DA' },
    ],
    unclaimedZone: 'Unclaimed: Bar breakdown series +312% growth',
    scanDetections: [
      { badge: 'NEW ENTRY', badgeColor: 'blue', headline: '@lyrical_new entered your neighborhood', detail: 'New creator in Lyrical Rap. 67K followers · 83% similarity.', time: '4 hours ago' },
      { badge: 'RISING', badgeColor: 'green', headline: 'Bar breakdown format velocity: +312%', detail: 'Intellectual audiences are obsessing over this. Still unclaimed in your feed.', time: '14 hours ago' },
      { badge: 'OPPORTUNITY', badgeColor: 'amber', headline: 'Language and etymology series window open', detail: 'Completely unclaimed at your level. High save rate potential.', time: 'Yesterday' },
    ],
    scanAlerts: [
      { tag: 'LYRICAL RAP', text: 'New entries in Lyrical Rap cluster' },
      { tag: 'GROWTH VELOCITY', text: 'Cultural commentary format velocity' },
      { tag: 'GAP OPPORTUNITY', text: 'Intellectual content opportunities' },
    ],
    briefHeading: 'Your words have formats waiting to carry them.',
    briefCluster: 'Lyrical Rap — Cultural Commentary',
    briefScore: 88,
    briefCadence: { postsPerWeek: 4, peakWindow: '7–9pm', bestDay: 'Thursday' },
    briefInsight: 'Bar breakdown content is the highest-leverage format available to lyricists on short-form right now. Your intellectual credibility is a differentiator that no other Nigerian rapper is actively deploying in this format. Own this weekly before another voice claims it.',
  },
  thislovn: {
    hoodMapNodes: [
      { handle: '@damilola_music', followers: '678K', color: '#FF6B35' },
      { handle: '@bayo_voice', followers: '345K', color: '#AB47BC' },
      { handle: '@rexxie', followers: '892K', color: '#4A9EFF' },
      { handle: '@wavychronicles', followers: '284K', color: '#26C6DA' },
    ],
    unclaimedZone: 'Unclaimed: Golden hour duet +312% growth',
    scanDetections: [
      { badge: 'NEW ENTRY', badgeColor: 'blue', headline: '@afrorb_creator entered your cluster', detail: 'New creator in Afro R&B. 56K followers · 88% similarity.', time: '2 hours ago' },
      { badge: 'RISING', badgeColor: 'green', headline: 'Golden hour duet format up +312%', detail: 'Nobody in your cluster owns this consistently. Save rates are extraordinary.', time: '14 hours ago' },
      { badge: 'OPPORTUNITY', badgeColor: 'amber', headline: 'Love letters to Lagos window open', detail: 'Personal and universal. High share rate format. First mover advantage available.', time: 'Yesterday' },
    ],
    scanAlerts: [
      { tag: 'AFRO R&B', text: 'New entries in Afro R&B cluster' },
      { tag: 'GROWTH VELOCITY', text: 'Romantic format velocity alerts' },
      { tag: 'GAP OPPORTUNITY', text: 'Intimacy format opportunities' },
    ],
    briefHeading: 'The romantic format gap is yours to claim.',
    briefCluster: 'Afro R&B — Romantic Intimacy',
    briefScore: 85,
    briefCadence: { postsPerWeek: 4, peakWindow: '9–11pm', bestDay: 'Saturday' },
    briefInsight: 'The golden hour duet format sits at the intersection of your visual language and your audience\'s emotional expectations. Save rates in this format are extraordinary, and nobody in the Afro R&B cluster owns it consistently. This is a low-barrier, high-return first move.',
  },
  iam_magixx: {
    hoodMapNodes: [
      { handle: '@fireboy_dml', followers: '2.8M', color: '#FF6B35' },
      { handle: '@oxlade', followers: '2.1M', color: '#AB47BC' },
      { handle: '@joeboy', followers: '1.6M', color: '#4A9EFF' },
      { handle: '@zinoleesky', followers: '1.3M', color: '#26C6DA' },
    ],
    unclaimedZone: 'Unclaimed: Joy-as-narrative series +289% growth',
    scanDetections: [
      { badge: 'NEW ENTRY', badgeColor: 'blue', headline: '@feelgood_creator entered your neighborhood', detail: 'New creator in Afropop Feel-Good. 89K followers · 86% similarity.', time: '3 hours ago' },
      { badge: 'RISING', badgeColor: 'green', headline: 'Joy-as-narrative format velocity: +289%', detail: 'Your audience is primed for this story. Still unclaimed in your content.', time: '14 hours ago' },
      { badge: 'OPPORTUNITY', badgeColor: 'amber', headline: 'Behind the smile format window open', detail: 'Contrast content drives extraordinary save rates. Window open now.', time: 'Yesterday' },
    ],
    scanAlerts: [
      { tag: 'FEEL-GOOD AFROPOP', text: 'New entries in Feel-Good Afropop cluster' },
      { tag: 'GROWTH VELOCITY', text: 'Energy format velocity alerts' },
      { tag: 'GAP OPPORTUNITY', text: 'Joy narrative opportunities' },
    ],
    briefHeading: 'Joy is a strategy. Here is the playbook.',
    briefCluster: 'Afropop Feel-Good Energy',
    briefScore: 82,
    briefCadence: { postsPerWeek: 5, peakWindow: '6–8pm', bestDay: 'Monday' },
    briefInsight: 'Joy as a narrative arc is an untapped content strategy at your level. Your audience engagement data already shows they respond to feel-good energy — but structured story arcs around joy generate dramatically higher retention and saves. Launch the series this week.',
  },
  itsbayanni: {
    hoodMapNodes: [
      { handle: '@fave_official', followers: '789K', color: '#FF6B35' },
      { handle: '@zinoleesky', followers: '1.3M', color: '#AB47BC' },
      { handle: '@iam_magixx', followers: '678K', color: '#4A9EFF' },
      { handle: '@victonymusic', followers: '1.1M', color: '#26C6DA' },
    ],
    unclaimedZone: 'Unclaimed: Come-up documentary +267% growth',
    scanDetections: [
      { badge: 'NEW ENTRY', badgeColor: 'blue', headline: '@emerging_afropop entered your cluster', detail: 'New creator in Emerging Mainstream. 34K followers · 84% similarity.', time: '5 hours ago' },
      { badge: 'RISING', badgeColor: 'green', headline: 'Come-up documentary format up +267%', detail: 'You are living this story right now. Document it.', time: '14 hours ago' },
      { badge: 'OPPORTUNITY', badgeColor: 'amber', headline: 'First experience series window open', detail: 'Every first matters at your stage. This format builds the deepest loyalty.', time: 'Yesterday' },
    ],
    scanAlerts: [
      { tag: 'EMERGING MAINSTREAM', text: 'New entries in Emerging Mainstream cluster' },
      { tag: 'GROWTH VELOCITY', text: 'Rise documentation velocity alerts' },
      { tag: 'GAP OPPORTUNITY', text: 'Come-up format opportunities' },
    ],
    briefHeading: 'The rise is happening. Document it now.',
    briefCluster: 'Afropop Emerging Mainstream',
    briefScore: 79,
    briefCadence: { postsPerWeek: 4, peakWindow: '7–9pm', bestDay: 'Tuesday' },
    briefInsight: 'The come-up documentary is not just a content format — it is a narrative that your audience can emotionally invest in over time. You are living the story right now. The artists who document their emergence consistently build the deepest long-term fanbases.',
  },
  boyspyce: {
    hoodMapNodes: [
      { handle: '@omah_lay', followers: '2.3M', color: '#FF6B35' },
      { handle: '@bnxn', followers: '1.9M', color: '#AB47BC' },
      { handle: '@tems', followers: '4.1M', color: '#4A9EFF' },
      { handle: '@bez_idakula', followers: '678K', color: '#26C6DA' },
    ],
    unclaimedZone: 'Unclaimed: Cinematic day-in-life +245% growth',
    scanDetections: [
      { badge: 'NEW ENTRY', badgeColor: 'blue', headline: '@indie_afro_creator entered your neighborhood', detail: 'New creator in Indie Afrobeats. 78K followers · 82% similarity.', time: '2 hours ago' },
      { badge: 'RISING', badgeColor: 'green', headline: 'Cinematic day-in-life format velocity: +245%', detail: 'Your visual sensibility is already there. Apply it to the everyday.', time: '14 hours ago' },
      { badge: 'OPPORTUNITY', badgeColor: 'amber', headline: 'Colour story series window open', detail: 'Your grading is distinctive. Build a visual world around it.', time: 'Yesterday' },
    ],
    scanAlerts: [
      { tag: 'INDIE AFROBEATS', text: 'New entries in Indie Afrobeats cluster' },
      { tag: 'GROWTH VELOCITY', text: 'Cinematic format velocity alerts' },
      { tag: 'GAP OPPORTUNITY', text: 'Visual storytelling opportunities' },
    ],
    briefHeading: 'Your visual world needs a series to live in.',
    briefCluster: 'Indie Afrobeats — Cinematic Introspection',
    briefScore: 76,
    briefCadence: { postsPerWeek: 3, peakWindow: '8–10pm', bestDay: 'Thursday' },
    briefInsight: 'Your grading style and visual instincts already have the DNA of cinematic storytelling. Applying that sensibility to everyday moments — the journey, the studio, the city — creates a visual world that functions as a brand. Start with three posts this week and build the template.',
  },
  cupidfszn: {
    hoodMapNodes: [
      { handle: '@portable_baeby', followers: '1.8M', color: '#FF6B35' },
      { handle: '@zlatan_ibile', followers: '2.4M', color: '#AB47BC' },
      { handle: '@zinoleesky', followers: '1.3M', color: '#4A9EFF' },
      { handle: '@broda_shaggi', followers: '3.1M', color: '#26C6DA' },
    ],
    unclaimedZone: 'Unclaimed: Area pride documentary +312% growth',
    scanDetections: [
      { badge: 'NEW ENTRY', badgeColor: 'blue', headline: '@street_creator_ng entered your cluster', detail: 'New creator in Street Energy. 45K followers · 79% similarity.', time: '1 hour ago' },
      { badge: 'RISING', badgeColor: 'green', headline: 'Area pride documentary velocity: +312%', detail: 'Community documentation before the world discovers you. Window is open right now.', time: '14 hours ago' },
      { badge: 'OPPORTUNITY', badgeColor: 'amber', headline: 'Street wisdom series window open', detail: 'High relatability, high shareability, completely unclaimed.', time: 'Yesterday' },
    ],
    scanAlerts: [
      { tag: 'STREET ENERGY', text: 'New entries in Street Energy cluster' },
      { tag: 'GROWTH VELOCITY', text: 'Community format velocity alerts' },
      { tag: 'GAP OPPORTUNITY', text: 'Authenticity format opportunities' },
    ],
    briefHeading: 'Your community is your content. Own it.',
    briefCluster: 'Street Energy — Raw Authenticity',
    briefScore: 71,
    briefCadence: { postsPerWeek: 4, peakWindow: '5–7pm', bestDay: 'Friday' },
    briefInsight: 'Your engagement rate is the highest in this analysis relative to your follower count — which means your core audience is deeply loyal. The area pride documentary format sits perfectly at the intersection of your identity and your audience\'s pride. Document your community before the wider world discovers it.',
  },
}

export function getArtistModalData(handle: string): ArtistModalData | null {
  const key = handle.replace('@', '').toLowerCase()
  return MODAL_DATA[key] ?? null
}
