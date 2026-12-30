/**
 * Central project registry for the work archive and vertical pages.
 * The home page renders every entry; vertical landing pages filter by
 * `vertical`. Add new builds here and they flow everywhere.
 */

const S3 = "https://dripdome-site.s3.us-east-2.amazonaws.com";

export type VerticalKey =
  "podcast" | "activation" | "interior" | "setDesign" | "musicVideo";

export interface Vertical {
  key: VerticalKey;
  label: string;
  /** Landing page. Legacy verticals have none: shown in the archive only. */
  href?: string;
  /** Sunset services: still taken for the right project, not promoted. */
  legacy?: boolean;
}

export const VERTICALS: Record<VerticalKey, Vertical> = {
  podcast: {
    key: "podcast",
    label: "PODCAST STUDIOS",
    href: "/podcast-studios",
  },
  activation: {
    key: "activation",
    label: "BRAND ACTIVATIONS",
    href: "/brand-activations",
  },
  interior: {
    key: "interior",
    label: "INTERIOR DESIGN",
    href: "/interior-office-design",
  },
  setDesign: {
    key: "setDesign",
    label: "SET DESIGN",
    href: "/set-design",
  },
  musicVideo: { key: "musicVideo", label: "MUSIC VIDEOS", legacy: true },
};

export interface ProjectStat {
  value: string;
  label: string;
}

/**
 * A filmstrip frame. Use a bare URL for the default framing, or an object with
 * a per-image `position` (CSS object-position) to override the project default
 * for a single shot that crops badly, and/or its own `alt` text (otherwise the
 * frame falls back to "<title>, frame N").
 */
export type ProjectImage =
  string | { src: string; position?: string; alt?: string };

/**
 * Pre-build concept render (SketchUp / 3D). Shown in its own panel beside the
 * filmstrip so the design intent sits next to the shipped build.
 */
/** An external link on a phrase inside a blurb or case study copy. */
export interface TextLink {
  href: string;
  /** Exact substring of the copy that becomes the link. */
  text: string;
}

export interface ProjectRender {
  src: string;
  /** CSS object-position for the render crop. Defaults to "center". */
  position?: string;
}

export interface Project {
  slug: string;
  jobNo: string;
  client: string;
  title: string;
  vertical: VerticalKey;
  scope: string;
  blurb: string;
  /** Optional external link on a phrase inside `blurb`. */
  blurbLink?: TextLink;
  images: ProjectImage[];
  /** Optional concept render, displayed alongside the build filmstrip. */
  render?: ProjectRender;
  /**
   * CSS object-position for the filmstrip frames. Only matters when
   * `imageFit` is "cover"; frames letterbox ("contain") by default so the
   * whole photo is always visible.
   */
  imagePosition?: string;
  /**
   * "contain" (default) shrinks each photo to fit the 4:3 frame on the dark
   * well. "cover" fills the frame and crops, honoring `imagePosition`.
   */
  imageFit?: "cover" | "contain";
  stats: ProjectStat[];
  /** Featured projects get a full job file on the home archive. */
  featured?: boolean;
  /** Position on the home archive, lowest first. Ordered by client recognition. */
  featuredOrder?: number;
  /**
   * Position within its vertical page, lowest first. Jobs without a value keep
   * registry order after any pinned ones. Job numbers never change with this.
   */
  sortOrder?: number;
}

export const PROJECTS: Project[] = [
  {
    slug: "lesgc-alice",
    jobNo: "01",
    client: "LOWER EAST SIDE GIRLS CLUB",
    title: "ALICE IN WONDERLAND GALA - LOWER EAST SIDE GIRLS CLUB",
    vertical: "activation",
    scope: "CONCEPT · FABRICATION · TWO-HOUR VENUE INSTALL",
    blurb: `Built a 10 by 8 foot Alice in Wonderland photo moment featuring custom vinyl wrapped playing cards with the organization's initials and a lush garden wall backdrop. Fabricated off site and installed in under two hours despite strict venue constraints. Organizers cited it as the highlight of the evening.`,
    render: { src: `${S3}/lesgc/render.jpg` },
    featured: true,
    featuredOrder: 1,
    images: [
      `${S3}/lesgc/view.jpg`,
      `${S3}/lesgc/twogirls.jpg`,
      `${S3}/lesgc/frame.jpg`,
      `${S3}/lesgc/mattdiana.jpg`,
    ],
    stats: [
      { value: "200+", label: "GUESTS" },
      { value: "100+", label: "UGC STORIES" },
      { value: "< 2 HR", label: "VENUE INSTALL" },
      { value: "10 × 8 FT", label: "CUSTOM BUILD" },
    ],
  },
  {
    slug: "seismic-systems-office",
    jobNo: "02",
    client: "SEISMIC SYSTEMS",
    title: "SEISMIC SYSTEMS HQ - FLATIRON NYC",
    vertical: "interior",
    scope: "INTERIOR DESIGN · SPACE PLANNING · SIGNAGE · FF&E · STYLING",
    blurb: `Designed Seismic Systems' headquarters in the Flatiron District, turning a raw loft floor into a working office with a point of view. The entry is anchored by a Seismic wordmark we CNC cut from a single panel, then reused the leftover negative as a second sign elsewhere in the office. A private conference room sits behind black steel and glass, and we handled space planning, furniture and FF&E, and styling across every zone. Warm white oak floors, heavy biophilic planting, and reclaimed wood details keep the industrial shell warm, while a retro lounge with modular seating and a game area gives the team somewhere to decompress. The result photographs like a brand and works like an office.`,
    render: { src: `${S3}/seismic/render.jpg` },
    images: [
      `${S3}/seismic/hero.jpg`,
      `${S3}/seismic/1.jpg`,
      `${S3}/seismic/2.jpg`,
      `${S3}/seismic/3.jpg`,
      `${S3}/seismic/4.jpg`,
      `${S3}/seismic/5.jpg`,
      `${S3}/seismic/6.jpg`,
      `${S3}/seismic/7.jpg`,
      `${S3}/seismic/8.jpg`,
      `${S3}/seismic/9.jpg`,
      `${S3}/seismic/10.jpg`,
      `${S3}/seismic/11.jpg`,
    ],
    stats: [
      { value: "FLATIRON", label: "NYC HEADQUARTERS" },
      { value: "FULL FLOOR", label: "LOFT FIT-OUT" },
      { value: "1 PANEL", label: "2 CNC-CUT SIGNS" },
      { value: "TURNKEY", label: "DESIGN TO STYLING" },
    ],
    featured: true,
    featuredOrder: 8,
  },
  {
    slug: "this-is-not-a-billboard",
    jobNo: "03",
    client: "VITA KARI",
    title: "THIS IS NOT A BILLBOARD - VITA KARI",
    vertical: "activation",
    scope: "PUBLIC ART · LIGHT BOX FABRICATION · ROOFTOP INSTALL",
    blurb: `Fabricated and installed THIS IS NOT A BILLBOARD, a large scale public art installation by artist Vita Kari, mounted on the roof of Endless Romance at 8722 Santa Monica Blvd, directly on the WeHo Pride parade route on June 7, 2026. We built the 16 foot monochrome light box to read as a half rendered digital billboard from the street: a black and white shell with no branding, a foil lined interior, and a wall of light on one side that turned the performers inside into moving silhouettes. Up close it revealed live bodies repeating looping gestures for hours, a nod to Magritte's "This is not a pipe" that turned an advertising format into a living performance. The project was funded through Instagram's Drafts Fund, featured by Instagram Creators, and covered by WeHo Times and Wonderland, which credited DripDome among the collaborators.`,
    render: { src: `${S3}/vita_tinab/render.jpg` },
    images: [
      `${S3}/vita_tinab/1.png`,
      `${S3}/vita_tinab/2.png`,
      `${S3}/vita_tinab/3.png`,
      `${S3}/vita_tinab/4.png`,
    ],
    stats: [
      { value: "8.8M+", label: "SOCIAL VIEWS" },
      { value: "16 FT", label: "LIGHT BOX BUILD" },
      { value: "100K+", label: "WEHO PRIDE ATTENDEES" },
      { value: "IG DRAFTS FUND", label: "PROJECT BACKING" },
    ],
    featured: true,
    featuredOrder: 6,
  },
  {
    slug: "google-photos",
    jobNo: "04",
    client: "GOOGLE PHOTOS",
    title: "YEARLY RECAP WITH EJAE - GOOGLE PHOTOS",
    vertical: "setDesign",
    scope: "PRODUCTION DESIGN · SET DRESSING · PROP SOURCING",
    blurb: `Led production design for Google Photos' video recap campaign featuring K-pop star EJAE. Full scope: set design, prop and furniture sourcing, and complete set dressing across multiple color stories. Every visual element curated to support a clean, lifestyle driven aesthetic aligned with the brand.`,
    images: [
      // EJAE is centered in frame with headroom, so "top" leaves her sitting
      // low. Nudge the crop down to ~17% to center her; the rest stay "top".
      { src: `${S3}/goog-photos/ejae.png`, position: "50% 17%" },
      `${S3}/goog-photos/purple.jpg`,
      `${S3}/goog-photos/red.jpg`,
      `${S3}/goog-photos/laydown.jpg`,
    ],
    imagePosition: "top",
    stats: [
      { value: "214K+", label: "IG ENGAGEMENTS" },
      { value: "208K+", label: "LIKES" },
      { value: "2.5K+", label: "REPOSTS" },
      { value: "1K+", label: "COMMENTS" },
    ],
    featured: true,
    featuredOrder: 5,
  },
  {
    slug: "notloveline",
    jobNo: "05",
    client: "TRISHA PAYTAS x TANA MONGEAU",
    title: "THE SET OF NOT LOVELINE - TRISHA PAYTAS AND TANA MONGEAU",
    vertical: "podcast",
    scope: "STUDIO DESIGN · FABRICATION · CUSTOM WIRING",
    blurb: `Designed and fabricated the NotLoveline podcast studio for Trisha Paytas and Tana Mongeau in four days. A vaporwave inspired environment anchored by a hand wired LED neon heart wall with alternating color sequences. We cut and rewired every heart sign individually so it could pass through the wall and sit flat against the face, and measured the pattern out meticulously so the layout landed exact. The set has since carried 65+ episodes and crossed 20 million YouTube views with 230K+ subscribers.`,
    images: [
      `${S3}/NLL/IMG_1.JPG`,
      `${S3}/NLL/IMG_2.JPG`,
      `${S3}/NLL/IMG_3.JPG`,
      // Portrait host shot: the cap and face sit in the top fifth, so a
      // centered crop beheads her.
      { src: `${S3}/NLL/IMG_4.jpeg`, position: "50% 12%" },
      `${S3}/NLL/IMG_5.jpeg`,
    ],
    stats: [
      { value: "20M+", label: "YOUTUBE VIEWS" },
      { value: "230K+", label: "SUBSCRIBERS" },
      { value: "65+", label: "EPISODES SHOT" },
      { value: "4 DAYS", label: "BUILD TIMELINE" },
    ],
    featured: true,
    featuredOrder: 4,
  },
  {
    slug: "original-southside",
    jobNo: "06",
    client: "THE ORIGINAL SOUTHSIDE",
    title: "PRODUCT LAUNCH CAMPAIGN",
    vertical: "setDesign",
    scope: "PROP SOURCING · STYLING · CUSTOM VINYL",
    blurb: `Collaborated with The Original Southside on their launch ad campaign. Scope included prop sourcing, styling, and custom vinyl wraps that reinforced a modern twist on the classic 1920s Southside cocktail. The campaign and product were later named among Forbes' Best Canned Cocktails.`,
    images: [
      `${S3}/southside/ss1.png`,
      `${S3}/southside/ss2.png`,
      `${S3}/southside/ss3.png`,
      `${S3}/southside/ss4.png`,
    ],
    stats: [
      { value: "FORBES", label: "BEST CANNED COCKTAIL" },
      { value: "LAUNCH", label: "CAMPAIGN SCOPE" },
      { value: "CUSTOM", label: "VINYL FABRICATION" },
    ],
  },
  {
    slug: "sunnyd",
    jobNo: "07",
    client: "WHETHAN x EMEI",
    title: "'SUNNYD' MUSIC VIDEO",
    vertical: "setDesign",
    scope: "WORLD BUILDING · PROPS · BRANDED VINYL",
    blurb: `Transformed a vacant office building into the world of the 'SUNNYD' music video for Whethan and Emei. We worked with the bones of the space, trucking in custom props, branded vinyl, and layered dressing. Empty corridors, lobbies, and offices became distinct performance and narrative beats inside the track's saturated Sunny D palette.`,
    // Stills pulled from the official video (Emei / Whethan, Oct 2024).
    images: [
      `${S3}/sunnyd/1.jpg`,
      `${S3}/sunnyd/2.jpg`,
      `${S3}/sunnyd/3.jpg`,
      `${S3}/sunnyd/4.jpg`,
      `${S3}/sunnyd/5.jpg`,
      `${S3}/sunnyd/6.jpg`,
      `${S3}/sunnyd/7.jpg`,
    ],
    stats: [
      { value: "444K+", label: "YOUTUBE VIEWS" },
      { value: "OFFICIAL", label: "MUSIC VIDEO" },
    ],
  },
  {
    slug: "fraim-freestyle",
    jobNo: "08",
    client: "FRAIM",
    title: "FRAIM FREESTYLE SET - TWO GIANT RED SPEAKERS",
    vertical: "setDesign",
    scope: "SET DESIGN · CARPENTRY · SCENIC PAINT · STUDIO SET BUILD",
    blurb: `Designed and fabricated two giant red speakers as the signature set piece for FRAIM Freestyle, the Brooklyn shot freestyle rap series from FRAIM, an NYC media brand covering hip-hop and art. Each cabinet is an oversized hip-hop speaker stack: a boxed wood shell with two black woofers set into the face and a faceted red horn crate on top, finished in a flat saturated red so it reads as one graphic block on camera. Built in our NYC shop and delivered as a two piece backdrop that frames every artist at the desk, the set has carried the whole first season, including Lord Sko, LIFEOFTHOM, ANKHLEJOHN, Andre Lawrence, Radamiz, and Nelovesbias. Across Instagram, YouTube, and TikTok, season one has pulled more than 325K views, 12K likes, and 1K comments with the speakers in frame.`,
    render: { src: `${S3}/fraim/render.jpg` },
    images: [
      // Shop photos are portrait; frame the crop on the speakers, not the ceiling.
      { src: `${S3}/fraim/1.jpg`, position: "50% 62%" },
      { src: `${S3}/fraim/2.jpg`, position: "50% 62%" },
      `${S3}/fraim/3.jpg`,
      `${S3}/fraim/4.jpg`,
      `${S3}/fraim/5.jpg`,
    ],
    // Season one tally, scanned Sep 12 2026 across FRAIM's Instagram (15 reels,
    // 6 carousels), YouTube (6 episodes, 3 shorts) and TikTok (15 clips).
    stats: [
      { value: "325K+", label: "VIEWS · IG / YT / TIKTOK" },
      { value: "12K+", label: "LIKES" },
      { value: "1K+", label: "COMMENTS" },
      { value: "6", label: "EPISODES · SEASON 1" },
    ],
    featured: true,
    featuredOrder: 7,
  },
  {
    slug: "crisscut-new-york",
    jobNo: "09",
    client: "CRISSCUT NEW YORK",
    title: "'BUY YOURSELF THE DIAMONDS' CAMPAIGN - CRISSCUT NEW YORK",
    vertical: "setDesign",
    scope: "SET DESIGN · SET DRESSING · PROP SOURCING",
    blurb: `Set design for Crisscut New York's "Buy yourself the diamonds. You earned them." campaign film, a self purchase spot for the Manhattan diamond house behind the patented Crisscut. We designed and dressed the world of a corner office with the Empire State Building in the window: a heavy executive desk under a green banker's lamp, a cream rotary phone, a period beige computer and keyboard, an abstract canvas on the wall, and a desktop layered with ring sketches and technical drawings so the jewelry sits inside a story about a woman who runs the room. Every prop was sourced and placed to hold up in extreme close up, from the Crisscut New York nameplate to the drawings under the rings, while the palette stays warm and restrained so the stones are the brightest thing in frame.`,
    images: [
      `${S3}/crisscut/1.jpg`,
      `${S3}/crisscut/2.jpg`,
      `${S3}/crisscut/3.jpg`,
      `${S3}/crisscut/4.jpg`,
      `${S3}/crisscut/5.jpg`,
      `${S3}/crisscut/6.jpg`,
      `${S3}/crisscut/7.jpg`,
    ],
    stats: [
      { value: "FULL SET", label: "DESIGN + DRESSING" },
      { value: "SINCE 1981", label: "NYC DIAMOND HOUSE" },
      { value: "PERIOD", label: "PROP SOURCING" },
      { value: "MAY 2026", label: "CAMPAIGN LAUNCH" },
    ],
  },
  {
    slug: "jennifers-body",
    jobNo: "10",
    client: "EDITORIAL PHOTO SHOOT",
    title: "'JENNIFER'S BODY' POOL SCENE RECREATION",
    vertical: "setDesign",
    scope: "SET DESIGN · SCENIC FABRICATION · WORKING POOL",
    blurb: `Rebuilt the pool scene from Jennifer's Body as a working set for an editorial photo shoot. We framed a roughly 20 by 20 foot structure around a functional above ground pool, then aged it into a derelict municipal pool: tiled walls distressed and stained to read as decades old, a numbered lane marker, moss and vines creeping through the grout, and the film's HOPELESS graffiti sprayed across the wall. Built and dressed on location so the talent could shoot in and out of the water, the set carries the whole story of the scene in a single frame.`,
    images: [
      // Talent sits low in the water on this frame; drop the window so her
      // face is centered instead of pinned to the bottom edge.
      { src: `${S3}/jennifersbody/jb1.png`, position: "50% 65%" },
      `${S3}/jennifersbody/jb2.png`,
      `${S3}/jennifersbody/jb3.png`,
      `${S3}/jennifersbody/jb4.png`,
    ],
    // Portrait shots in a 4:3 frame: anchor to the top so the talent and the
    // HOPELESS graffiti stay in frame instead of the pool water.
    imagePosition: "top",
    stats: [
      { value: "20 × 20 FT", label: "SET FOOTPRINT" },
      { value: "WORKING", label: "POOL ON SET" },
      { value: "SCENIC", label: "AGED + DISTRESSED" },
      { value: "ON LOCATION", label: "BUILT + DRESSED" },
    ],
  },
  {
    slug: "paris-hilton-easter",
    jobNo: "11",
    // Leads the set design page.
    sortOrder: 0,
    client: "PARIS HILTON",
    title: "'EASTER EDITORIAL' - PARIS HILTON x PARIVIE",
    vertical: "setDesign",
    scope: "SET DESIGN · FLORALS · PROP SOURCING · SET DRESSING",
    blurb: `Designed and dressed a whimsical spring garden at the Hilton residence for Paris Hilton's Easter and Mother's Day editorial, shot by Ashley Osborn and produced by 11:11 Media. We built the world in five days from brief to shoot: a lawn of oversized pastel eggs and inflatable bunnies and ducks, a white picket fence stacked with hydrangea and wildflower florals, a wildflower meadow for the beauty frames, and a full prop kit down to the baskets. The same build carried the Parivie beauty frames, and the installation landed so well that the family kept it in place for their own Easter celebration. Her own TikToks shot on the set have passed 3.7 million views.`,
    images: [
      `${S3}/paris/1.jpg`,
      // Family portrait sits low in frame; drop the window so the kids stay in.
      { src: `${S3}/paris/2.jpg`, position: "50% 28%" },
      `${S3}/paris/3.jpg`,
      `${S3}/paris/4.jpg`,
      `${S3}/paris/5.jpg`,
      `${S3}/paris/6.jpg`,
      `${S3}/paris/7.jpg`,
    ],
    imagePosition: "top",
    stats: [
      // Six @parishilton TikToks shot on the set (Easter + Mother's Day 2025),
      // tallied Sep 2026. IG posts hide like counts, so they are not included.
      { value: "3.7M+", label: "TIKTOK VIEWS ON HER POSTS" },
      { value: "5 DAYS", label: "BRIEF TO SHOOT" },
      { value: "KEPT UP", label: "FOR THE FAMILY'S EASTER" },
      { value: "PRIVATE", label: "HILTON RESIDENCE" },
    ],
    featured: true,
    featuredOrder: 2,
  },
  {
    slug: "james-oro-complexcon",
    jobNo: "12",
    client: "JAMES ORO",
    title: "JAMES ORO x COMPLEXCON - DECONSTRUCTED JAIL CELL",
    vertical: "activation",
    scope: "BOOTH DESIGN · SCENIC FABRICATION · ON-SITE INSTALL",
    blurb: `Designed and built a sculptural retail environment for eyewear brand James Oro at ComplexCon 2022 in the Long Beach Convention Center, working from the visual language of a deconstructed jail cell. Oversized bar-wall forms with cut-through entry points framed the booth and created a threshold that pulled the crowd in off the floor, with the James Oro graffiti wall and cased frames behind the bars. Every cell wall was fabricated in-house from plywood, fence posts, and friction-fit PVC, with 94 hand-drilled holes in the posts, then primed, painted, trucked to Long Beach, and installed on site. The booth stayed a high-engagement destination for the whole weekend.`,
    render: { src: `${S3}/oro/render.jpg` },
    // Tall booth shots and portrait reel stills: show the whole cell rather
    // than cropping the bars.
    imageFit: "contain",
    images: [
      `${S3}/oro/1.jpg`,
      `${S3}/oro/2.jpg`,
      `${S3}/oro/3.jpg`,
      `${S3}/oro/4.jpg`,
      `${S3}/oro/5.jpg`,
    ],
    stats: [
      { value: "COMPLEXCON", label: "LONG BEACH · 2022" },
      { value: "94", label: "HAND-DRILLED PIPE HOLES" },
      { value: "IN-HOUSE", label: "BUILT + PAINTED" },
      { value: "2 DAYS", label: "ON THE SHOW FLOOR" },
    ],
  },
  {
    slug: "x3-expo",
    jobNo: "13",
    client: "ISMYGIRL · NMG MANAGEMENT",
    title: "X3 EXPO SHOWCASE BOOTH - HOLLYWOOD PALLADIUM",
    vertical: "activation",
    scope: "BOOTH DESIGN · THREE PHOTO SETS · FABRICATION · INSTALL",
    blurb: `Built a three-set photo environment for the ismygirl and NMG Management booth at X3 Expo 2023, the creator expo at the Hollywood Palladium. Instead of a branded backdrop, the booth became three places to be photographed: a marble checkerboard floor with giant chess pieces, a floral wall with a wire butterfly bench and turf lounge, and a pink classroom with lockers, a chalkboard, picnic tables, and plush props. The sets kept creators and fans lining up to shoot all weekend, and the vendor told us they doubled the prior year's email signups on day one.`,
    images: [
      `${S3}/x3/1.jpg`,
      `${S3}/x3/2.jpg`,
      `${S3}/x3/3.jpg`,
      `${S3}/x3/4.jpg`,
    ],
    stats: [
      { value: "2×", label: "DAY-ONE SIGNUPS VS PRIOR YEAR" },
      { value: "3 SETS", label: "ONE BOOTH FOOTPRINT" },
      { value: "PALLADIUM", label: "X3 EXPO · JAN 2023" },
      { value: "2 DAYS", label: "SHOW RUN" },
    ],
  },
  // Soul of Science (job 14): not released yet. Uncomment when cleared by the client.
  // {
  //   slug: "soul-of-science-podcast",
  //   jobNo: "14",
  //   client: "THE SOUL OF SCIENCE · GILEAD SCIENCES",
  //   title: "THE SOUL OF SCIENCE PODCAST STUDIO - PRESENTED BY GILEAD",
  //   vertical: "podcast",
  //   scope: "3D DESIGN · ON-SITE FABRICATION · NEON · SET DRESSING",
  //   blurb: `Designed and built the studio for The Soul of Science, the Gilead Sciences presented podcast hosted by Michael Rice about science, health, social issues, and the queer community. We modeled the set in 3D, then fabricated it on site as two camera-ready zones in one room: a lounge with two armchairs, a round table, and a lit globe under the neon show logo, and a faux marble anchor desk with three mics and "the lab" in blue neon across its face. Deep green walls and warm wood slat panels frame floating shelves dressed with books, plants, and framed archival photos from the AIDS activism era, so the space reads as a working lab library instead of a backdrop. Built to shoot from multiple angles with the host and two guests in frame.`,
  //   images: [
  //     `${S3}/SOS/hero.JPG`,
  //     `${S3}/SOS/2.JPG`,
  //     `${S3}/SOS/4.JPG`,
  //     `${S3}/SOS/3.JPG`,
  //   ],
  //   stats: [
  //     { value: "GILEAD", label: "PRESENTING SPONSOR" },
  //     { value: "2 ZONES", label: "LOUNGE + ANCHOR DESK" },
  //     { value: "ON SITE", label: "FABRICATED IN PLACE" },
  //     { value: "3D", label: "MODELED BEFORE BUILD" },
  //   ],
  //   featured: true,
  //   featuredOrder: 8,
  // },
  {
    slug: "foot-locker-2-penn",
    jobNo: "15",
    client: "FOOT LOCKER",
    title: "PARTY PROPS FOR FOOT LOCKER'S NEW HQ - 2 PENN, NYC",
    vertical: "activation",
    scope: "PROP FABRICATION · CUSTOM VINYL · MAGNETIC FACEPLATE",
    blurb: `Fabricated a set of custom party props for a celebration at Foot Locker's new headquarters at 2 Penn, above Penn Station in New York City. The centerpiece is an oversized Foot Locker shoebox that hides a working cooler: a built shell with a striped lid, the referee logo and wordmark in cut vinyl, a 2 Penn "size label" on the end, and a magnetic faceplate that lifts off for access and swaps out for a new graphic. To route guests through the party, we built a pair of NYC-style street sign posts on cast-look bases, with vinyl blades pointing to each activation zone: Sneaker District, Bar Ave, Burger Borough, Pizza St, and Chinatown Rd. Small footprint, fully branded, and built to live on in the office after the party.`,
    images: [
      `${S3}/FL/cool1.JPG`,
      `${S3}/FL/sl1.JPG`,
      `${S3}/FL/cool4.JPG`,
      `${S3}/FL/sl2.JPG`,
      `${S3}/FL/cool2.JPG`,
      `${S3}/FL/cool3.JPG`,
    ],
    stats: [
      { value: "2 PENN", label: "NEW HQ · NYC" },
      { value: "MAGNETIC", label: "SWAPPABLE FACEPLATE" },
      { value: "5 BLADES", label: "CUSTOM STREET SIGNS" },
      { value: "CUT VINYL", label: "BRAND GRAPHICS" },
    ],
    featured: true,
    featuredOrder: 9,
  },
  // Holiday foyer install (job 16): not released yet. Uncomment when cleared by the client.
  // {
  //   slug: "holiday-foyer-install",
  //   jobNo: "16",
  //   client: "PRIVATE RESIDENCE",
  //   title: "HOLIDAY FOYER + STAIRCASE INSTALL - PRIVATE RESIDENCE",
  //   vertical: "interior",
  //   scope: "HOLIDAY DECOR · SOURCING · STYLING · IN-HOME INSTALLATION",
  //   blurb: `Dressed the double-height foyer and main staircase of a client's home for Christmas. Twin lit trees flank the stairs, each anchored by a gold reindeer and a spill of plaid-wrapped gifts, with a garland of ornaments and berries running the length of the iron balustrade up to the landing. At the top, red velvet curtains and an oversized bow frame the doors, guarded by a pair of life-size nutcrackers. Everything was sourced, delivered, and installed by our team in a single pass, then styled to work with the home's existing chandelier, gallery wall, and stone floor. No shop fabrication on this one, but the job says something we care about: a client handing us the keys to their home is the highest form of trust we get, and we treat the install accordingly.`,
  //   images: [
  //     `${S3}/TRISHAXMAS/hero.JPG`,
  //     `${S3}/TRISHAXMAS/2.JPG`,
  //   ],
  //   stats: [
  //     { value: "IN-HOME", label: "CLIENT RESIDENCE" },
  //     { value: "2 TREES", label: "FLANKING THE STAIRS" },
  //     { value: "FULL KIT", label: "SOURCED + STYLED" },
  //     { value: "1 PASS", label: "DELIVERED + INSTALLED" },
  //   ],
  // },
  {
    slug: "knockhouse-studios",
    jobNo: "17",
    client: "KNOCKHOUSE STUDIOS",
    title: "KNOCKHOUSE STUDIOS - DTLA",
    vertical: "interior",
    scope: "INTERIOR DESIGN · GROUND-UP BUILD · CUSTOM FURNITURE · ACOUSTIC PANELING",
    blurb: `Designed and built a three-room recording studio in Downtown Los Angeles, with a photo studio on the same floor. Two of the rooms were conversions of existing space and the third was built from the ground up, and each got its own identity so artists could pick a mood, not just a booking slot. The flagship room pairs floor-to-ceiling slatted wood paneling with a dark palette, a stone niche behind the console, and a Persian rug under the mix position. The live room next door goes the other way: whitewashed ceiling joists, an orange leather sofa, and lime and blue light over a patterned rug, a space that reads as a living room until the gear comes out. The ground-up room is the brightest of the set, with a neon script sign on a preserved moss wall, hexagonal acoustic panels as the graphic, and a built-in banquette wrapped in pillows under a run of LED. The furniture and acoustic paneling throughout were custom made by our team, and we carried the build from framing to the final plants.`,
    images: [
      `${S3}/knockhouse/hero.jpg`,
      `${S3}/knockhouse/1.jpg`,
      `${S3}/knockhouse/2.jpg`,
    ],
    stats: [
      { value: "DTLA", label: "LOS ANGELES" },
      { value: "3 ROOMS", label: "1 GROUND UP, 2 CONVERTED" },
      { value: "+ PHOTO", label: "STUDIO ON SITE" },
      { value: "CUSTOM", label: "FURNITURE + PANELING" },
    ],
  },
  {
    slug: "kingbird-recording-studio",
    jobNo: "18",
    client: "KINGBIRD RECORDING STUDIO",
    title: "KINGBIRD RECORDING STUDIO - HOLLYWOOD",
    vertical: "interior",
    scope: "INTERIOR DESIGN · GROUND-UP BUILD · CUSTOM FURNITURE · ACOUSTIC PANELING",
    blurb: `Designed and built a boutique recording studio and creative compound in the heart of Hollywood, from the ground up and executed entirely by our team. We kept the raw cinder block shell and vaulted timber ceiling, then warmed it up with wide plank walnut floors and floor-to-ceiling plum velvet drapes that double as acoustic treatment. The signature move is a series of preserved moss walls veined with amethyst crystal, set into the block like geodes, with a guitar rack and a vintage amp hung against them. The lounge layers a custom wood block diffuser wall, a black iron candelabra, a chesterfield sofa, patterned club chairs, and a glass coffee table under a canopy of greenery. Off the control room, a drape-lined vocal booth with a picture window keeps talent connected to the desk. Furniture and acoustic paneling were made in our shop, and two photo studios sit in the same compound so artists could track, shoot, and cut content without leaving the building.`,
    images: [
      `${S3}/kingbird/hero.jpg`,
      `${S3}/kingbird/1.jpg`,
      `${S3}/kingbird/2.jpg`,
      `${S3}/kingbird/3.jpg`,
      `${S3}/kingbird/4.jpg`,
    ],
    stats: [
      { value: "HOLLYWOOD", label: "LOS ANGELES" },
      { value: "GROUND UP", label: "DESIGNED + BUILT" },
      { value: "2 PHOTO", label: "STUDIOS ON SITE" },
      { value: "CUSTOM", label: "FURNITURE + PANELING" },
    ],
  },
  {
    slug: "catch-one-nightclub-activations",
    jobNo: "19",
    client: "CATCH ONE",
    title: "NIGHTCLUB ACTIVATIONS AT CATCH ONE - LOS ANGELES",
    vertical: "activation",
    scope: "INTERACTIVE INSTALL · DJ BOOTH FACADE · FABRICATION · INSTALL",
    blurb: `Two crowd pieces for club nights at Catch One in Los Angeles. The first is a glow wall: full height panels of glow-in-the-dark PVC sheet framed in black, lit under UV so the surface reads neon green in a dark room. Guests draw and write on it with UV pens all night, and the wall keeps filling up with tags, doodles, and messages as the party goes on. The second is a giant mouth DJ booth: an oversized red lips and teeth facade cut and painted in our shop, then wrapped around the booth so the DJ plays from inside an open mouth between the subs. Both pieces were built to survive a nightclub, load in fast, and give people something to photograph besides the dance floor.`,
    // Portrait phone shots from the floor: show the whole piece.
    imageFit: "contain",
    images: [`${S3}/catch_one/bigmouth.jpg`, `${S3}/catch_one/glowwall.jpg`],
    stats: [
      { value: "CATCH ONE", label: "LOS ANGELES" },
      { value: "UV PENS", label: "GUEST-DRAWN GLOW WALL" },
      { value: "GLOW PVC", label: "WALL SURFACE" },
      { value: "DJ BOOTH", label: "GIANT MOUTH FACADE" },
    ],
  },
  {
    slug: "adidas-nyc-marathon-wall",
    jobNo: "20",
    client: "ADIDAS",
    title: "NYC MARATHON ROUTE WALL - ADIDAS 5TH AVE",
    vertical: "activation",
    scope: "CNC ACRYLIC · CNC TYPOGRAPHY · VINYL · OVERNIGHT RETAIL INSTALL",
    blurb: `Race week photo moment for adidas at the 565 Fifth Avenue flagship, produced with agency Times10 Entertainment. A 6 by 9 foot freestanding wall in cranberry red carries the full 26.2 mile course as a raised route CNC cut from acrylic, running from the Staten Island start to the Central Park finish, with the adidas badge and New York 2026 typography CNC cut and mounted proud of the face and every borough and neighborhood called out in applied vinyl. Geometric rear legs hide the sandbags so the wall stands on its own on the sales floor.`,
    render: { src: `${S3}/adidas/render.jpg` },
    // Tall wall shot in portrait: show the whole piece.
    imageFit: "contain",
    images: [
      `${S3}/adidas/hero.jpg`,
      `${S3}/adidas/1.jpg`,
      `${S3}/adidas/2.jpg`,
      `${S3}/adidas/3.jpg`,
    ],
    featured: true,
    featuredOrder: 3,
    sortOrder: 1,
    stats: [
      { value: "565 5TH AVE", label: "ADIDAS FLAGSHIP · NYC" },
      { value: "ACRYLIC", label: "CNC CUT 26.2 MILE ROUTE" },
      { value: "DOUBLE SIDED", label: "BRANDED FRONT AND BACK" },
      { value: "HIDDEN", label: "SANDBAGS IN THE LEGS" },
    ],
  },
  {
    slug: "adidas-james-harden-what-if",
    jobNo: "21",
    client: "ADIDAS",
    title: "WHAT IF? LOCKER ROOM - ADIDAS x JAMES HARDEN, CLEVELAND",
    vertical: "activation",
    scope: "FABRICATION · INSTALL · DESIGN DEVELOPED WITH 10TIMES",
    blurb: `Locker room photo moment promoting James Harden's new adidas Harden Vol 11, installed in the Sherwin-Williams Atrium at Rocket Arena in Cleveland, Ohio for a regular season Cavaliers game on December 15, 2026. Working with agency 10times on the design, DripDome fabricated the 12 foot wide, 8 foot tall, 3 foot deep royal blue set in NYC, drove it to Cleveland and installed it on site. In the center bay, a floor-to-header portrait of Harden holding armfuls of sneakers sits under the WHAT IF? headline, with a blue bench in front where guests sit for the shot. The two flanking lockers are packed floor to ceiling with stacked sneakers in dozens of colorways, lit by blue LED strips under the header. An open locker door has three slanted vents as a nod to the three stripes, and two plinths with clear cases show single shoes above the campaign lines. The activation was reposted by the Cleveland Cavaliers' official Instagram account on game day, where it has drawn 6.7K+ likes and 60+ comments.`,
    blurbLink: {
      // Owner-supplied link to the repost. A repost only, not a partnership.
      href: "https://www.instagram.com/p/Dg_MbaZnYuN/",
      text: "reposted by the Cleveland Cavaliers' official Instagram account",
    },
    // Three of four frames are portrait: show the whole piece. The landscape
    // install-day shot leads because it fills the 4:3 frame. All four photos
    // cleared by the owner, including the edited ones with insets.
    imageFit: "contain",
    images: [
      {
        src: `${S3}/adidas_harden/wide.jpg`,
        alt: "Wide view of the adidas Harden Vol 11 What If? locker room set in the Sherwin-Williams Atrium at Rocket Arena in Cleveland, a royal blue three-bay build fabricated and installed by DripDome with a portrait graphic and bench at center, sneaker-filled lockers on both sides and two display plinths in front",
      },
      {
        src: `${S3}/adidas_harden/locker-bench.jpg`,
        alt: "Center bay of the What If? locker room set, a floor-to-header portrait of James Harden holding armfuls of sneakers with a blue bench on cream posts in front",
      },
      {
        src: `${S3}/adidas_harden/sneaker-locker.jpg`,
        alt: "Close-up of a locker bay packed floor to ceiling with stacked sneakers, next to an open blue door with three slanted vents, under no one lettering, taped-up photo prints and a shoe sketch sheet",
      },
      {
        src: `${S3}/adidas_harden/crew.jpg`,
        alt: "A group poses in front of the What If? center bay between two lockers of stacked sneakers, using the set as a photo moment",
      },
    ],
    // Leads the home archive and the brand activations vertical.
    featured: true,
    featuredOrder: 0,
    sortOrder: 0,
    stats: [
      { value: "ROCKET ARENA", label: "CLEVELAND, OHIO" },
      { value: "6.7K+ LIKES", label: "ON THE CAVALIERS' OFFICIAL INSTAGRAM" },
      { value: "12 × 8 × 3 FT", label: "ROYAL BLUE LOCKER ROOM SET" },
      { value: "NYC TO CLE", label: "FABRICATED IN NYC, DRIVEN AND INSTALLED ON SITE" },
    ],
  },
  {
    slug: "sloan-hooks-podcast-studio",
    jobNo: "22",
    client: "SLOAN HOOKS",
    title: "SLOAN HOOKS PODCAST STUDIO - LOS ANGELES",
    vertical: "podcast",
    scope: "DESIGN · 3D RENDERING · FABRICATION · INSTALL · BUILT-IN BACKDROP WALL · ARCHED LED NICHES · SLAT FEATURE PANEL",
    blurb: `Designed, 3D rendered, fabricated and installed a custom podcast studio build in Los Angeles for the Sloan Hooks podcast on YouTube, at a private location. A dark walnut-tone built-in spans the back wall as the podcast backdrop wall, composed for camera. At its center, a panel of vertical wood slats frames a custom neon sign. Two arched display niches with warm LED strip lighting sit either side, holding YouTube Creator Award plaques above cabinets with brass pulls, and open shelving closes the outer edges. A matching desk sits in front. The build took 3 days. On camera the set glows warm amber, with the host framed dead center under the neon. Since the set was completed, the show has drawn 5.6M+ YouTube views.`,
    // The wide shot (about 4:3) leads because it fills the frame and shows the
    // whole build. The on-air frame (about 16:9) letterboxes under the default
    // "contain", so nothing is cropped and the host's face stays in frame.
    images: [
      {
        src: `${S3}/sloan_hooks/studio-wide.png`,
        alt: "Wide view of the custom podcast studio DripDome designed and built in Los Angeles for the Sloan Hooks podcast, a walnut-tone podcast backdrop wall with a neon sign, two LED-lit arched niches holding YouTube Creator Award plaques, open shelving and a matching desk in front",
      },
      {
        src: `${S3}/sloan_hooks/on-air.png`,
        alt: "On-air frame from the Sloan Hooks podcast studio in Los Angeles, the host at a mic centered under a white LED neon sign reading LET'S GET INTO IT on a wood slat panel, between two arched niches lit with warm LED strips",
      },
    ],
    // SketchUp render, about 3:2. The 4:3 cover crop trims about 6% off each
    // side, which only touches the grey margin and cutaway side walls. The
    // built-in is centred in the shot, so the default "center" keeps the whole
    // wall, shelving column and desk in frame.
    render: { src: `${S3}/sloan_hooks/render.png` },
    stats: [
      { value: "5.6M+", label: "YOUTUBE VIEWS SINCE THE BUILD" },
      { value: "3 DAYS", label: "BUILD TIMELINE" },
      { value: "LOS ANGELES", label: "PRIVATE LOCATION" },
      { value: "DESIGN TO INSTALL", label: "3D RENDERED, FABRICATED AND INSTALLED" },
    ],
    // Placement: first on the podcast studios page and under the podcast tab.
    // Not in the home archive's featured list (owner request, 2026-12-30).
    sortOrder: 0,
  },
];

export const featuredProjects = () =>
  PROJECTS.filter((p) => p.featured)
    .map((p, i) => ({ p, i }))
    .sort(
      (a, b) =>
        (a.p.featuredOrder ?? a.i + 1000) - (b.p.featuredOrder ?? b.i + 1000),
    )
    .map(({ p }) => p);

export const projectsByVertical = (key: VerticalKey) =>
  PROJECTS.filter((p) => p.vertical === key)
    .map((p, i) => ({ p, i }))
    .sort(
      (a, b) => (a.p.sortOrder ?? a.i + 1000) - (b.p.sortOrder ?? b.i + 1000),
    )
    .map(({ p }) => p);
