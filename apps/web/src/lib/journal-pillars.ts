import type { BlogArticle } from './blog-data';
import { freeShippingFromLabel, shippingPreparationDays, standardShippingLabel } from './store-policies';

export const JOURNAL_PILLAR_GUIDES: BlogArticle[] = [
  {
    slug: 'tibetan-silver-vs-925-sterling-silver',
    title: 'Tibetan Silver vs 925 Sterling Silver: Differences, Composition & Care',
    description: 'Read the metal description on a clasp, pendant or earring hook. Learn what 925 means, why a style name leaves the alloy open, and what to ask before polishing.',
    keywords: ['tibetan silver vs 925 sterling silver', 'what is tibetan silver made of', 'sterling silver clasp'],
    category: 'Materials',
    author: 'Nara Charm', publishedAt: '2026-11-24', updatedAt: '2026-12-02', readingTime: '3 min read',
    quickAnswer: '925 describes an alloy containing 925 parts of silver per thousand. “Tibetan silver” alone gives no silver percentage. Look for the metal named beside the part that matters to you. A sterling clasp tells you about the clasp. A pendant, ear hook or spacer on the same piece needs its own description.',
    relatedProducts: ['tibetan-amulet-925-bracelet', 'caravan-fusion-necklace', 'miao-filigree-drop-earrings'],
    relatedArticles: ['natural-turquoise-vs-dyed-howlite-guide', 'silver-color-vs-sterling', 'miao-silver-filigree-tradition'],
    editorialLink: '/collections/tibetan-silver',
    sources: [
      { title: 'US Federal Trade Commission — Buying Platinum, Gold, and Silver Jewelry, “Silver Jewelry”', url: 'https://consumer.ftc.gov/articles/buying-platinum-gold-and-silver-jewelry' },
      { title: 'Rubin Museum, Project Himalayan Art — James Gentry on a gau box made in Kathmandu', url: 'https://rubinmuseum.org/projecthimalayanart/essays/amulet-box-gau-with-its-contents/' },
    ],
    content: [
      {
        heading: 'How to read a silver description',
        body: [
          'Start with the noun after the metal. “Sterling silver hooks” describes the two curved fittings that pass through the ears. The frame below each hook may have its own alloy, plating or finish. US Federal Trade Commission guidance explains the 925 mark and the difference between sterling and silver plate.',
          'The small print matters most where the parts meet. Open a necklace listing and make three lines on paper for the clasp, the chain or cord, and the pendant. Copy only the material explicitly attached to each one. A blank line gives you a precise question for the maker.',
        ],
        table: {
          caption: 'Four common silver descriptions and what each establishes',
          headers: ['Wording', 'What it tells you', 'Question to ask'],
          rows: [
            ['925 sterling silver clasp', 'The clasp is described as 92.5% silver.', 'What metal is the pendant body?'],
            ['Silver-plated pendant', 'A layer of silver covers another material.', 'What is the base and how should I clean the coating?'],
            ['Silver-tone frame', 'The frame is silver-colored.', 'What are the frame and the ear hook made from?'],
            ['Tibetan-inspired design', 'A design reference is being named.', 'Which object or feature inspired the design, and which metal was used?'],
          ],
        },
      },
      {
        heading: 'What a museum record can establish',
        body: [
          'Compare the gau box documented by James Gentry for the Rubin Museum. The record gives its place as Kathmandu, dates it to the first decade of the twenty-first century and describes its material as a metal alloy. The essay separately explains how its contents were used. These are three different questions about one object. No silver percentage follows from its regional or religious context.',
          'For a closer look at the relationship between object and use, read our [guide to Tibetan amulet forms](/blog/tibetan-jewelry-symbols-meaning).',
        ],
      },
      {
        heading: 'How to read a product listing before you buy',
        body: [
          'Use the [Caravan Fusion Necklace](/products/caravan-fusion-necklace) as a component-reading exercise. Find the clasp in the specification, then find the separate entry for the medallion. If you need a sterling pendant, ask specifically about the medallion and request written confirmation for the piece you are considering.',
          'In a photograph, a dark recess beside a polished ridge makes relief easy to see. The same contrast can appear on different base metals. For skin contact, ask about the composition of posts, hooks and backs individually.',
        ],
      },
      {
        heading: 'Caring for oxidized silver without stripping the detail',
        body: [
          'Before polishing an intentionally darkened piece, ask which areas should keep their finish. Try a clean, soft, untreated cloth on the raised metal with very light pressure. If the piece has a coating, glued setting, stone or textile, get care instructions for the whole assembly before using a dip or abrasive.',
        ],
      },
    ],
    faq: [
      { question: 'Does an antique-looking surface tell me how much silver a piece contains?', answer: 'An aged surface shows a finish. For silver content, look for a component-specific fineness description and ask the seller what supports it.' },
      { question: 'What should I ask about a pendant on a sterling chain?', answer: 'Ask for the metal of the pendant body and its bail, the loop that joins it to the chain. Those are separate parts.' },
    ],
  },
  {
    slug: 'natural-turquoise-vs-dyed-howlite-guide',
    title: 'Natural Turquoise vs Dyed Howlite: How to Tell the Difference',
    description: 'See what a photograph can show, compare turquoise, stabilized turquoise and dyed howlite, and ask for a treatment statement you can actually use.',
    keywords: ['natural turquoise vs dyed howlite', 'how to tell real turquoise from howlite', 'stabilized turquoise meaning'],
    category: 'Materials',
    author: 'Nara Charm', publishedAt: '2026-11-24', updatedAt: '2026-12-02', readingTime: '3 min read',
    quickAnswer: 'A photograph can show blue-green color, veins and surface texture. Those features alone cannot establish whether a bead is untreated turquoise, stabilized turquoise or dyed howlite. Ask the seller to name the material and its treatments separately. If the distinction determines what you would pay, request identification covering the actual piece.',
    relatedProducts: ['turquoise-sky-bracelet', 'howlite-turquoise-bracelet'],
    relatedArticles: ['how-to-choose-turquoise-color-jewelry', 'how-to-read-stone-treatment-language', 'natural-variation-in-bead-jewelry'],
    editorialLink: '/collections/crystal',
    sources: [
      { title: 'Darla Sondrol, GeoDIL — Turquoise, Santa Fe, image 2384', url: 'https://geodil.dperkins.org/h/2384.html' },
      { title: 'Didier Descouens — Blue-dyed howlite, Tick Canyon, Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Howlite_-_turkenite.jpg' },
      { title: 'GIA — Turquoise: Tips and Advice, including imitations and care', url: 'https://4cs.gia.edu/wp-content/uploads/2014/12/Tourquoise-Buying-Guide.pdf' },
      { title: 'Gems & Gemology — Impregnated and Dyed Turquoise, Fall 2015', url: 'https://www.gia.edu/gems-gemology/fall-2015-gemnews-impregnated-dyed-turquoise' },
      { title: 'Gems & Gemology — The Identification of Turquoise by Infrared Spectroscopy and X-Ray Powder Diffraction', url: 'https://www.gia.edu/gems-gemology/fall-1983-turquoise-spectroscopy-lind' },
    ],
    content: [
      {
        heading: 'Comparison table: natural turquoise vs stabilized turquoise vs dyed howlite',
        body: [
          'Read two fields on any listing: the stone identity and the treatment. “Natural” can describe a stone’s origin while leaving treatment unstated. In the first column below, “untreated” is an explicit claim. GIA’s buying guide names dyed howlite as one material used to imitate the appearance of turquoise.',
        ],
        table: {
          caption: 'What three blue-green bead descriptions say about identity and treatment',
          headers: ['Question', 'Untreated turquoise', 'Stabilized turquoise', 'Dyed howlite'],
          rows: [
            ['What is the underlying stone?', 'Turquoise', 'Turquoise', 'Howlite'],
            ['What is being claimed?', 'The stone is described as untreated.', 'A stabilizing treatment has been applied, often polymer impregnation.', 'Dye has been used to give howlite its color.'],
            ['What needs checking?', 'What evidence supports “untreated” for this piece?', 'What stabilizer was used, and was color also added?', 'Does the description name both howlite and dye?'],
            ['What does a photograph show?', 'The visible color and pattern of the photographed surface.', 'Its visible color and pattern. Treatment can be difficult to see.', 'Its visible color and pattern. Veins can resemble those on other stones.'],
          ],
        },
      },
      {
        heading: 'How to tell them apart without damaging your jewelry',
        body: [
          'The turquoise photograph above is catalogued as GeoDIL image 2384. Its record gives no treatment status. The second photograph shows howlite identified by its photographer as dyed. The two different specimens were photographed at different scales and in different light. Use their records for identification and the pictures to see where the colors and lines appear.',
          'Look at the whole strand in neutral light. Note where color changes or veins cross the surface. Then compare the same part in a closer view. These observations help you choose a pattern you like and check that two images show the same bead. A dark network of lines, an even blue, a pale drill hole or a high price cannot settle the mineral identity.',
          'A useful question for the seller is “What is the stone in this specific strand? Was color added, and was it impregnated with resin or another material? Do you have a report or supplier disclosure for this piece?” A report for a different bead or a general picture of mine material leaves your question open.',
        ],
      },
      {
        heading: 'What a laboratory can add',
        body: [
          'In a Gems & Gemology case involving a green turquoise sphere, laboratory staff found evidence of both impregnation and dye. One object can have more than one treatment. Published work on infrared spectroscopy and X-ray diffraction also illustrates why a photograph alone cannot answer every identification question.',
          'Skip home scratch, solvent and heat tests. Record what the seller can confirm and decide whether an independent gemological report is worth requesting. If the seller can only describe the color, you can still choose it for a [blue-green palette](/blog/how-to-choose-turquoise-color-jewelry).',
        ],
      },
      {
        heading: 'Everyday care for both stones',
        body: [
          'GIA advises keeping turquoise away from perfume, cosmetics, steam and ultrasonic cleaning. A strung bracelet also contains cord and fittings. Follow the care advice for those components and any disclosed treatment before wetting the finished piece. For an unidentified blue bead, start with a soft dry cloth.',
        ],
      },
    ],
    faq: [
      { question: 'Is dyed howlite a stone?', answer: 'Yes. Howlite is a mineral. “Dyed howlite” names both the underlying material and the color treatment.' },
      { question: 'Can turquoise have no dark veins?', answer: 'Yes. Turquoise can occur with or without visible matrix. A clear blue surface on its own does not identify the stone or its treatment.' },
      { question: 'Does stabilized mean dyed?', answer: 'Stabilization and dyeing describe different treatments. Both may occur in one stone, so ask the seller to disclose them separately.' },
    ],
  },
  {
    slug: 'red-cord-bracelet-meaning-which-wrist',
    title: 'Red Cord Bracelet Meaning: Which Wrist to Wear It On, Knots & Care',
    description: 'Learn where one familiar left-wrist custom comes from, how to ask about a ceremonial thread, and how to fit a sliding cord for everyday wear.',
    keywords: ['red string bracelet meaning which wrist', 'red cord bracelet knot meaning', 'adjustable cord bracelet care'],
    category: 'Symbolism',
    author: 'Nara Charm', publishedAt: '2026-11-24', updatedAt: '2026-12-02', readingTime: '2 min read',
    quickAnswer: 'For an everyday red bracelet, either wrist works. If a thread was tied during a ceremony, the person who tied it is the best guide to that practice. One specific left-wrist custom comes from the Kabbalah Centre. Its explanation applies to the string used in its own tradition.',
    relatedProducts: ['hadas-knot-red-cord', 'mongolian-road-knot-cord'],
    relatedArticles: ['meaningful-handmade-jewelry-gifts-under-100', 'endless-knot-meaning', 'how-to-read-a-bracelet-closure'],
    editorialLink: '/collections/bracelets',
    sources: [
      { title: 'Kabbalah Centre — The Red String, the centre’s account of its practice', url: 'https://onehouse.kabbalah.com/en/articles/the-red-string-8/' },
      { title: 'Chabad.org — Red String Kabbalah Bracelets: Are They Real?', url: 'https://www.chabad.org/library/article_cdo/aid/3937562/jewish/Kabbalah-Red-String-Bracelets-Are-They-Jewish.htm' },
    ],
    content: [
      {
        heading: 'Where the left-wrist advice comes from',
        body: [
          'The Kabbalah Centre describes a thread associated with Rachel’s tomb and a practice of tying it to the left wrist. Rabbi Yehuda Shurpin, writing for Chabad.org, takes a different view of the custom’s religious basis. Naming the community that gives the instruction matters even within one broad religious tradition.',
          'A bracelet chosen for its color, a thread received during a ceremony and a cord tied by a friend can look alike. If yours was a gift, ask what the giver had in mind. Their answer may have more to do with a shared journey or a family memory than with which hand you use.',
        ],
      },
      {
        heading: 'Which wrist should you wear a red cord bracelet on?',
        body: ['Try both sides during an ordinary task. Notice where the knot rests when you use a keyboard, slide on a jacket or reach for a bag.'],
        table: {
          caption: 'Choosing a wrist according to the particular bracelet and occasion',
          headers: ['Your situation', 'What to check'],
          rows: [
            ['Received in a ceremony', 'Ask the giver or organizer how their community wears this particular thread.'],
            ['Wearing a watch', 'Try the opposite wrist first. Check whether a long tail catches when you pull on a sleeve.'],
            ['Working at a desk', 'Rest your forearm on the desk. Move the knot away from the pressure point or try the other wrist.'],
            ['Giving a cord as a keepsake', 'Include a note explaining the personal meaning you chose for the color or knot.'],
          ],
        },
      },
      {
        heading: 'Check the opening and the knot',
        body: [
          'For a sliding cord, ask for its smallest closed inside circumference and its largest opening. The opening must pass over the hand. A wrist measurement alone cannot tell you whether it will. Ask for a photograph of the ends when the knot is tightened to your size.',
          'For a visual example of how a braid turns, follow the fold on [Long Horizon Braid](/products/long-horizon-braid). The [studio’s knot story](/stories/the-knot-that-counts-home) explains why the fold sits on the front of this design.',
        ],
      },
      {
        heading: 'Keeping braided cords crisp and durable',
        body: ['Inspect the cord where it runs through the knot. If that portion is thinning, remove the bracelet before a fitting works loose. Follow the maker’s care directions for the particular fiber, dye and attached bead.'],
      },
    ],
    faq: [
      { question: 'Can I wear a red cord on my right wrist?', answer: 'For a fashion bracelet or a personal keepsake, yes. If yours belongs to a particular observance, follow the practice of the person or community who gave it to you.' },
      { question: 'Does every decorative knot have a traditional meaning?', answer: 'A maker may choose a knot for its outline or to adjust the loop. Ask whether the maker identifies a specific tradition, source or personal meaning for that knot.' },
    ],
  },
  {
    slug: 'meaningful-handmade-jewelry-gifts-under-100',
    title: 'Meaningful Handmade Jewelry Gifts Under $100: A Practical Gift Guide',
    description: 'Plan a jewelry gift under $100 around the recipient’s habits, fit and delivery budget. Compare cord bracelets, openwork earrings, phone charms and pendants.',
    keywords: ['meaningful handmade jewelry gifts under 100', 'artisan bracelet gift under 50', 'jewelry gift without knowing size'],
    category: 'Gift Guide',
    author: 'Nara Charm', publishedAt: '2026-11-24', updatedAt: '2026-12-02', readingTime: '2 min read',
    quickAnswer: 'Start with something the recipient already wears. Someone with an open collar may enjoy a small pendant, while someone who keeps their wrists clear may prefer a phone charm. Treat $100 as the total you plan to spend and allow room for delivery and any applicable charges when comparing guide prices.',
    relatedProducts: ['tai-silk-cord-phone-charm', 'mongolian-road-knot-cord', 'miao-filigree-drop-earrings', 'han-jade-lotus-pendant'],
    relatedArticles: ['bead-size-guide-6mm-vs-8mm-vs-10mm-bracelets', 'choose-a-meaningful-jewelry-gift', 'meaningful-gift-note-for-jewelry'],
    editorialLink: '/gift-guide',
    content: [
      {
        heading: 'Build a shortlist around something they use',
        body: [
          'Think about the last time you saw them wearing jewelry. Did a pendant sit above a shirt button? Did they keep a bracelet on beside a watch or take it off at the keyboard? That detail gives you a better starting point than a generic size category.',
        ],
        table: {
          caption: 'Jewelry gift ideas by approximate item budget in USD',
          headers: ['Item budget', 'An idea to explore', 'Check before committing'],
          rows: [
            ['Under $40', 'A small decorative phone charm', 'Does their case have a compatible attachment point?'],
            ['$40–$70', 'A braided bracelet or an openwork earring', 'Ask for the adjustable fit range, or the weight and drop of one earring.'],
            ['$70–$100', 'A pendant with a carved or layered outline', 'Compare the necklace length with a favorite. Leave room for delivery within your total.'],
          ],
        },
      },
      {
        heading: 'Find the detail that makes the gift personal',
        body: [
          'For someone who always wears green, notice whether they choose misty celadon or saturated emerald. The pale crescent on the [Paper Moon Pendant](/products/paper-moon-pendant) overlaps a cream disc. That shift in color gives you something specific to mention in a gift note. The [Han Jade Lotus Pendant](/products/han-jade-lotus-pendant) offers a flower outline in a similar palette.',
          'If they wear earrings to work, compare the open center and lower corner of [Ink Window Drops](/products/ink-window-drops) with a pair they already own. A picture communicates the silhouette. A weight per earring, drop measured from the piercing and details of the hook tell you more about wear.',
        ],
      },
      {
        heading: 'Set a budget for the delivered gift',
        body: [
          `For destinations in the [shipping policy](/shipping), standard shipping is ${standardShippingLabel} below ${freeShippingFromLabel} USD. With a strict $100 total, an item priced at $96 would exceed your budget once that shipping charge is added. Check the destination and any applicable duties before settling on the piece.`,
          `When a piece can be supplied, the published preparation window is ${shippingPreparationDays.min}–${shippingPreparationDays.max} business days. Transit follows preparation. For a birthday or travel date, send the [studio an inquiry](/contact) with the design name, destination country and date you need it. Ask for availability and a delivered quote.`,
        ],
      },
    ],
    faq: [
      { question: 'What gift can I consider without a wrist measurement?', answer: 'Consider a pendant if you know a necklace length they like, earrings if you know their preferred fitting, or a decorative charm if their case supports one. A sliding bracelet still needs to open over their hand.' },
      { question: 'How can I check what was made by hand?', answer: 'Ask which part is shaped, carved, knotted or assembled by hand and who carried out that step. A close photograph of the relevant part can help explain the maker’s answer.' },
    ],
  },
  {
    slug: 'bead-size-guide-6mm-vs-8mm-vs-10mm-bracelets',
    title: 'Bracelet Bead Size Guide: 6 mm vs 8 mm vs 10 mm Compared',
    description: 'Compare three bead diameters on one scale. Measure a wrist, a closed bracelet opening and a straight strand, then use the right number to choose a fit.',
    keywords: ['6mm vs 8mm vs 10mm bracelet bead size', 'bracelet inside circumference', 'how many 8mm beads for a bracelet'],
    category: 'Fit & Buying',
    author: 'Nara Charm', publishedAt: '2026-11-24', updatedAt: '2026-12-02', readingTime: '3 min read',
    quickAnswer: '6, 8 and 10 mm describe the width of one round bead. On the same wrist, 6 mm gives a narrow line, 10 mm a broader one, and 8 mm falls between. To choose a bracelet that fits, compare your wrist with the finished bracelet’s closed inside circumference or the maker’s recommended wrist range.',
    relatedProducts: [],
    relatedArticles: ['fit-with-wide-bracelet-beads', 'bracelet-size-guide-how-to-measure', 'how-to-style-beaded-bracelets'],
    editorialLink: '/size-guide',
    content: [
      {
        heading: '6 mm vs 8 mm vs 10 mm bead comparison chart',
        body: [
          'Take a ruler and draw three circles measuring 6, 8 and 10 mm across their widest point. The 10 mm circle is about two-thirds wider than the 6 mm circle. The relative widths in the illustration show this change, even when a phone scales the picture. Use your ruler for actual millimeters.',
        ],
        table: {
          caption: 'Calculated widths of five touching round beads laid in a straight line, with no gaps or spacers',
          headers: ['Bead diameter', 'Five beads in a straight line', 'What to try on your wrist'],
          rows: [
            ['6 mm', '30 mm', 'Sketch a narrow band beside a watch strap and see whether the edge stays visible.'],
            ['8 mm', '40 mm', 'Draw this width next to your narrow band and compare both beside your shirt cuff.'],
            ['10 mm', '50 mm', 'Compare the broader line with a single strand worn above the wrist bone.'],
          ],
        },
      },
      {
        heading: 'How bead size affects inner circumference and fit',
        body: [
          'Three lengths answer three questions. Your bare wrist circumference is the distance around the place where the bracelet will sit. The closed inside circumference follows the inner faces of the beads with the bracelet fastened and at rest. Straight strand length follows the cord through the beads laid in a line.',
          'To picture the difference, bend a strand into a ring. The holes through the bead centers trace a path farther from your skin than the inside faces do. With the same cord length, larger round beads take up more of the opening. A count calculated from 170 mm of straight beads cannot tell you what will fit a 170 mm wrist.',
        ],
      },
      {
        heading: 'Compare two bracelets on your own wrist',
        body: [
          'Wrap a narrow strip of paper around the place where you wear a bracelet. Keep it flat and close to the skin, mark the overlap and measure that distance. Write it down as “bare wrist.” Our [wrist-measuring guide](/blog/bracelet-size-guide-how-to-measure) shows where to place the strip.',
          'Pick a bracelet that fits as you like. Close it without stretching the elastic. Slip a paper strip around its inside edge, mark the overlap and measure it flat. Repeat once to check the strip has not slipped. Record this second measurement as “inside of favorite bracelet.”',
          'As a worked example, a 160 mm wrist and a comfortable 170 mm closed opening differ by 10 mm. That is the wearer’s observed allowance in this example. Use your own comfortable bracelet for a starting point, then consider the shape of the beads and how far the bracelet must open to pass over your hand.',
          'To compare your favorite with the [Amethyst Peace Bracelet design](/products/amethyst-peace-bracelet), open its “Ask for measurements” link. Give the studio your bare wrist measurement and the inside circumference you prefer. Ask them to check the finished loop at rest, with the elastic unstretched.',
        ],
      },
      {
        heading: 'Pairing different bead sizes in one stack',
        body: [
          'Try a paper-width comparison at your desk first. Rest your forearm where you type, put your sleeve and watch in their usual positions, and see how much space is left. A flat textile shape like the [Long Horizon Braid design](/products/long-horizon-braid) illustrates another way to give a stack breadth. For actual clearance or weight, ask for the thickness or weight of the finished piece.',
        ],
      },
    ],
    faq: [
      { question: 'How many 8 mm beads fit on a 160 mm straight strand?', answer: 'The arithmetic gives 20 beads if each bead is exactly 8 mm wide and touches its neighbor. Spacers, a clasp, gaps or slightly different bead widths change the count. A 160 mm straight strand and a 160 mm closed inside circumference measure different paths.' },
      { question: 'Which bead diameter fits a 17 cm wrist?', answer: 'Any of the three diameters can be used in a bracelet made to fit that wrist. Ask for the closed inside circumference or a recommended wrist range and the opening needed to get it on.' },
      { question: 'Can a photograph tell me the weight?', answer: 'Weight depends on the material, the number of beads, their construction and the fittings. Ask for grams for the completed bracelet in the size you want.' },
    ],
  },
];
