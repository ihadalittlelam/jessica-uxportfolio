/* =========================================================================
   SITE CONTENT
   -------------------------------------------------------------------------
   Almost everything you'll want to edit lives in this one file:
   your bio, every case study's words, images, metrics and user flows.

   - Text inside `backticks` can span several lines and can hold simple
     HTML like <strong>, <em> and <a href="">.
   - Image paths start with /images/... (they match the folders on disk).
   - After saving, refresh the browser to see changes.
   ========================================================================= */

window.SITE = {
  name: "Jessica Lam",
  role: "UX designer and vibe coder",
  email: "jesslam.design@gmail.com",
  linkedin: "https://www.linkedin.com/in/jessicalamdesign/",
  resume: "/resume.pdf", // drop your résumé PDF in the project folder with this name
  location: "Hong Kong",
  // Order slip on the home page: paste your Web3Forms access key here (free, from web3forms.com).
  // While it's empty, the slip falls back to opening the visitor's email app instead.
  formKey: "94c8f9ed-3deb-48d9-9fd7-9098fbb3da59",

  heroTitle: "Still doing it on paper? I can help.",
  heroIntro: `I'm Jessica. I started out in graphic design in 2016, got into branding, and grew into UX design
    and strategy. Now I help traditional companies go digital, so their teams get more done and the day-to-day
    runs smoother. I've worked across service, e-commerce, hospitality, construction and civil engineering,
    and now AI. I love being the new person who gets to ask the obvious questions.`,

  /* The "House special" board on the home page: what sets you apart.
     Each row compares the usual order with yours. Use true/false for the ticks,
     or write a short word instead. */
  special: {
    title: "House special",
    intro: "Most UX designers hand over a picture of the product. I hand over the product.",
    columns: ["The usual order", "Jessica's set"],
    rows: [
      { item: "Research and usability testing", usual: true, mine: true },
      { item: "Design thinking on every design, not just the big projects", usual: "Sometimes", mine: true },
      { item: "Hi-fi designs in Figma", usual: true, mine: true },
      { item: "A working prototype in real code", usual: false, mine: true },
      { item: "Ideas tested as working code, early on", usual: false, mine: true }
    ],
    proof: "This website is one. I designed it and vibe coded it with AI tools: the vending machine, the queue tickets, even the face you can pinch."
  },
  heroTryLabel: "This is the Gift Card Wallet I designed for Decathlon's app. Tap \"Gift Cards Wallet\" to try it.",

  about: `<p>My first job, in 2016, was in graphic design. Branding came next, then key account and
    project management, and I found my way to UX because I kept asking why people did what they did.</p>
    <p>Ten years on, I'm still asking. These days it's mostly at traditional companies that are going
    digital. I learn how the work gets done today, find what slows people down, and design tools and
    services that make their operations run better.</p>
    <p>Every industry comes with its own jargon and its own way of doing things. Learning it from
    scratch is the part I look forward to most.</p>
    <p>I've led digital work for Decathlon, Epicurean Group and Studio AM, and I advise brand and
    C-suite leaders on where design can move the business.</p>`,
  tools: ["Figma", "Contentsquare", "Medallia", "Amplitude", "Baymard", "Jira", "Adobe Creative Suite", "HTML/CSS"],

  /* The "How I work" stepper on the home page. This IS a sequence, so it's numbered. */
  process: [
    { name: "Discover", text: "Find where people struggle before deciding what to build.",
      methods: ["Session replays (Contentsquare)", "Review mining (1,000+ reviews)", "User interviews", "Surveys", "Heuristic evaluation"],
      projects: ["shipping-abandonment", "decathlon-membership", "italian-tomato"] },
    { name: "Define", text: "Turn raw observations into a problem the team agrees on.",
      methods: ["Affinity mapping", "Personas", "Journey maps", "Benchmarking against other markets"],
      projects: ["decathlon-marketplace", "gift-card-wallet"] },
    { name: "Design", text: "Sketch wide, then narrow down in Figma with the design system.",
      methods: ["Card sorting and sitemaps", "User flows", "Paper wireframes", "Mid- and hi-fi prototypes"],
      projects: ["decathlon-marketplace", "kollabo"] },
    { name: "Test", text: "Put it in front of people before it's expensive to change.",
      methods: ["Moderated usability tests", "UAT with stakeholders", "Iterating on findings"],
      projects: ["italian-tomato", "kollabo"] },
    { name: "Measure", text: "Ship it as an experiment and let the data decide.",
      methods: ["A/B tests (50/50 split)", "KPI tracking: cart-to-detail, buy-to-detail", "Post-launch usage"],
      projects: ["decathlon-marketplace", "shipping-abandonment", "gift-card-wallet"] }
  ],

  branding: [
    { src: "/images/branding/01.png", alt: "A La Chefs brand showcase", caption: "A La Chefs: identity and packaging" },
    { src: "/images/branding/02.jpg", alt: "A La Chefs cardboard box packaging", caption: "A La Chefs: delivery box" },
    { src: "/images/branding/03.jpg", alt: "A La Chefs stationery set", caption: "A La Chefs: stationery" },
    { src: "/images/branding/04.jpg", alt: "Tea Palace paper shopping bag", caption: "Tea Palace, Grand Lisboa Palace: shopping bag" },
    { src: "/images/branding/05.jpg", alt: "Tea Palace printed menu", caption: "Tea Palace: printed menu" },
    { src: "/images/branding/06.jpg", alt: "Tea Palace cup sleeve", caption: "Tea Palace: cup sleeve" },
    { src: "/images/branding/07.jpg", alt: "Vom Fass recycle bag", caption: "Macau Food Hall: Vom Fass bag" },
    { src: "/images/branding/08.jpg", alt: "The Peak Lookout hoarding", caption: "The Peak Lookout: site hoarding" },
    { src: "/images/branding/09.png", alt: "Ship Kee logo", caption: "Ship Kee: logo" },
    { src: "/images/branding/10.jpg", alt: "Ship Kee projecting signage", caption: "Ship Kee: signage" },
    { src: "/images/branding/11.png", alt: "Ship Kee business card", caption: "Ship Kee: business cards" },
    { src: "/images/branding/12.jpg", alt: "Epicurean Group rebrand mockup", caption: "Epicurean Group: rebrand" },
    { src: "/images/branding/13.jpg", alt: "Epicurean brand guidelines page", caption: "Epicurean Group: brand guidelines" },
    { src: "/images/branding/14.jpg", alt: "Epicurean brand guidelines page", caption: "Epicurean Group: brand guidelines" }
  ]
};

/* Shorthand so the image lists below stay readable. img("marketplace", 20, "jpg") */
function img(folder, n, ext, alt, caption) {
  return { src: `/images/projects/${folder}/${String(n).padStart(2, "0")}.${ext || "png"}`, alt: alt || "", caption: caption || "" };
}

window.PROJECTS = [
  /* ---------------------------------------------------------------- */
  {
    slug: "decathlon-marketplace",
    title: "Decathlon Marketplace",
    client: "Decathlon Hong Kong",
    year: "2024",
    tags: ["Research", "E-commerce", "Web + App", "A/B tested", "Prototype"],
    cover: img("marketplace", 20, "jpg", "Marketplace product pages on desktop and mobile"),
    prototype: "marketplace",
    summary: "Shoppers couldn't tell partner-brand products from Decathlon's own, or why their shipping fees stacked up. I made the difference visible, and seller storefront conversion nearly doubled.",
    meta: { Role: "UX researcher and designer", Platform: "Website and app", Tools: "Figma, Contentsquare, Google Slides", Duration: "6+ months" },
    metrics: [
      { value: 2.93, from: 1.49, suffix: "%", decimals: 2, label: "storefront conversion, up from 1.49%" },
      { value: 794, from: 560, prefix: "$", label: "average order value in storefronts, up from $560" },
      { value: 6, prefix: "+", suffix: "%", label: "cart-to-detail rate in the A/B test" },
      { value: 60, suffix: "%", label: "of visitors reached a storefront from the product page" }
    ],
    sections: [
      { id: "problem", title: "The problem",
        body: `<p>Decathlon opened its site to 300+ partner sellers, including Nike, Adidas, Yonex and Wilson.
          But to shoppers, everything looked like it came from Decathlon. Each seller had different
          return and shipping terms, and fees <strong>added up per seller</strong> at checkout without warning.</p>
          <p>People found out at the worst possible moment: right before paying.</p>`,
        images: [img("marketplace", 2, "png", "Original product page"), img("marketplace", 3, "png", "Original mobile product page"), img("marketplace", 4, "gif", "Session replay of a shopper hesitating")] },
      { id: "research", title: "Research",
        body: `<p>I watched Contentsquare session replays to see where shoppers hesitated, mapped the journey,
          and compared how other marketplaces flag third-party sellers. Customer feedback shaped two
          personas, Phillip and Janice. Affinity mapping and a card sort fed a new sitemap with brand
          listing pages and seller storefronts.</p>`,
        notes: ["I can't tell who's selling this.", "Why is shipping charged twice?", "What's the return policy for this one?"],
        images: [img("marketplace", 5, "png", "Journey mapping"), img("marketplace", 6, "png", "Competitor comparison"), img("marketplace", 7, "png", "Persona"), img("marketplace", 9, "png", "Affinity map"), img("marketplace", 11, "png", "Card sorting"), img("marketplace", 12, "png", "New sitemap")] },
      { id: "flow", title: "User flow", flow: true,
        body: `<p>The redesign added three moments where the seller becomes visible. Highlighted steps are new.
          Click a step to open it in the prototype below.</p>` },
      { id: "prototype", title: "Try the A/B test", prototype: true,
        body: `<p>These are the mobile screens from the test. Tap <strong>Sold and shipped by FitBoxx</strong> to reach the
          new seller storefront, then use <strong>Show the original</strong> to see what shoppers saw before.
          In the original, the seller's name was a plain link buried under the product name.</p>` },
      { id: "design", title: "Design",
        body: `<p>I went from mid-fi to hi-fi in Figma for desktop and the app, adding seller labels and tags,
          seller terms on the product page, and storefronts for each brand.</p>`,
        images: [img("marketplace", 14, "png", "Mid-fi product page"), img("marketplace", 15, "png", "Mid-fi storefront"), img("marketplace", 16, "png", "Mid-fi listing"), img("marketplace", 17, "png", "Mid-fi cart"), img("marketplace", 18, "png", "Mid-fi seller terms"), img("marketplace", 19, "png", "Mid-fi mobile"), img("marketplace", 21, "png", "Mobile flow"), img("marketplace", 24, "png", "Hi-fi product page"), img("marketplace", 25, "png", "Hi-fi storefront")] },
      { id: "results", title: "Results",
        body: `<p>We ran a multipage 50/50 A/B test from 7 to 28 December. The primary KPI, cart-to-detail rate,
          rose <strong>6%</strong>; buy-to-detail rose <strong>8%</strong>.</p>
          <p>Storefronts did more than we expected. About 60% of visitors reached one from a product page, and
          inside storefronts conversion went from 1.49% to 2.93%, with average order value up from $560 to $794.</p>` }
    ],
    flow: {
      columns: [
        [{ id: "search", label: "Search or browse" }],
        [{ id: "plp", label: "Listing with seller tags", isNew: true }],
        [{ id: "pdp", label: "Product page with seller terms", isNew: true }],
        [{ id: "store", label: "Seller storefront", isNew: true }, { id: "cart", label: "Cart grouped by seller" }],
        [{ id: "checkout", label: "Checkout" }]
      ],
      edges: [["search", "plp"], ["plp", "pdp"], ["pdp", "store"], ["pdp", "cart"], ["store", "cart"], ["cart", "checkout"]]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "gift-card-wallet",
    title: "Decathlon Gift Card Wallet",
    client: "Decathlon APAC",
    year: "2024",
    tags: ["App", "E-commerce", "Prototype", "Shipped"],
    cover: img("giftcard", 8, "jpg", "Gift Card Wallet on phone, tablet and desktop"),
    summary: "After a site revamp, customers couldn't find gift cards they'd paid for. I designed a wallet that shows every card's balance, expiry and barcode. Card usage grew 180%.",
    prototype: "giftcard",
    meta: { Role: "UX designer", Platform: "Website, and the app's web view", Tools: "Figma, Medallia, Google Docs", Duration: "2 months" },
    metrics: [
      { value: 180, prefix: "+", suffix: "%", label: "gift cards used" },
      { value: 26.8, prefix: "+", suffix: "%", decimals: 1, label: "weekly gift card spend" },
      { value: 498, prefix: "+", suffix: "%", label: "refunded cards used in store" },
      { value: 76, suffix: "%", label: "of gift card use happens in store, so the barcode had to be one tap away" }
    ],
    sections: [
      { id: "problem", title: "The problem",
        body: `<p>After the APAC website revamp, the wallet only listed cards bought with membership points.
          Gift cards bought in store, refunds and B2B cards disappeared from customers' accounts, and
          support inquiries piled up.</p>`,
        images: [img("giftcard", 2, "png", "The wallet before the redesign")] },
      { id: "research", title: "Research",
        body: `<p>I ran an affinity mapping session with the business team and found four card types: commercial
          gestures, cards bought in store, membership rewards, and B2B. Every card needed the same three
          things on screen: <strong>number, balance and expiry</strong>.</p>`,
        notes: ["Where did my refund card go?", "How much is left on this?", "Does it still work?"],
        images: [img("giftcard", 3, "png", "Four types of gift card"), img("giftcard", 4, "png", "Information architecture"), img("giftcard", 5, "png", "Flow mapping")] },
      { id: "flow", title: "User flow", flow: true,
        body: `<p>Click a step to open that screen in the prototype below.</p>` },
      { id: "prototype", title: "Try the prototype", prototype: true,
        body: `<p>Tap through the wallet the way a customer would. Use the buttons to see the empty and error
          states I designed for, because a wallet with nothing in it still has to make sense.</p>` },
      { id: "design", title: "Design",
        body: `<p>The work followed Decathlon's design system closely, so I went straight to hi-fi: active cards
          first, redeemed and expired cards below, and a detail screen built around the barcode for
          scanning at the till.</p>`,
        images: [img("giftcard", 6, "png", "Wallet screens and states"), img("giftcard", 7, "png", "Desktop wallet"), img("giftcard", 9, "png", "Annotated flow")] },
      { id: "results", title: "Results",
        body: `<p>After UAT, the wallet launched on Android on 22 October and on iOS on 23 October. In the first weeks,
          weekly gift card spend rose 26.8%, the number of cards used rose 180%, and refunded cards used in
          store rose 498%. Gift card inquiries to customer service went down.</p>` }
    ],
    flow: {
      columns: [
        [{ id: "account", label: "Account" }],
        [{ id: "wallet", label: "Gift Cards Wallet", isNew: true }],
        [{ id: "detail", label: "Gift card detail" }, { id: "voucher", label: "Membership voucher" }, { id: "error", label: "Card can't load" }],
        [{ id: "scan", label: "Scan barcode at checkout" }]
      ],
      edges: [["account", "wallet"], ["wallet", "detail"], ["wallet", "voucher"], ["wallet", "error"], ["detail", "scan"], ["voucher", "scan"]]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "shipping-abandonment",
    title: "Decathlon Shipping Abandonment",
    client: "Decathlon Hong Kong",
    year: "2025",
    tags: ["Research", "Checkout", "Web + App", "A/B tested"],
    cover: img("shipping", 16, "jpg", "Product page with delivery information"),
    summary: "43% of Hong Kong shoppers dropped out at the shipping step, more than double other Decathlon markets. I moved delivery information to where people decide to buy.",
    meta: { Role: "UX researcher and designer", Platform: "Website and app", Tools: "Figma, Contentsquare, Baymard Insights, Google Slides", Duration: "4+ months" },
    metrics: [
      { value: 43, suffix: "%", label: "shipping-step drop-off in Hong Kong, against about 17% elsewhere" },
      { value: 6.05, prefix: "+", suffix: "%", decimals: 2, label: "cart-to-detail rate, at 100% significance" },
      { value: 1000, suffix: "+", label: "customer reviews analysed" }
    ],
    sections: [
      { id: "problem", title: "The problem",
        body: `<p>Shipping was the second-biggest drop-off in checkout: 43% in Hong Kong, against about 17% in other
          Decathlon countries. Shipping costs and delivery times only appeared at the shipping step, so
          shoppers met them for the first time after they'd committed.</p>`,
        images: [img("shipping", 2, "png", "Checkout funnel"), img("shipping", 3, "png", "Original shipping step")] },
      { id: "research", title: "Research",
        body: `<p>I read six months of customer reviews (1,000+), benchmarked Hong Kong against other countries in GA4,
          watched sessions in Contentsquare, and compared our checkout with Baymard's benchmark (42.68% vs 48%)
          and with Home Depot, Amazon, Kohl's and Zalando.</p>`,
        notes: ["When will it arrive?", "How much more to get free shipping?", "I only saw the fee at the end."],
        images: [img("shipping", 4, "png", "Review themes"), img("shipping", 5, "png", "Country benchmark"), img("shipping", 6, "png", "Baymard benchmark"), img("shipping", 7, "png", "Abandonment reasons"), img("shipping", 8, "png", "Competitor checkout"), img("shipping", 9, "png", "Competitor checkout"), img("shipping", 10, "png", "Competitor checkout"), img("shipping", 11, "png", "Competitor checkout")] },
      { id: "flow", title: "User flow", flow: true,
        body: `<p>Shipping information now appears three steps earlier. Highlighted steps are new.</p>` },
      { id: "design", title: "Design",
        body: `<p>From paper wireframes to mid-fi in Figma, for both Decathlon and marketplace product pages. Three
          ideas carried through: a delivery information block, a progress bar toward free shipping, and real
          delivery dates.</p>`,
        images: [img("shipping", 12, "png", "Paper wireframes"), img("shipping", 13, "png", "Mid-fi product page"), img("shipping", 14, "png", "Mid-fi marketplace page"), img("shipping", 15, "png", "Hi-fi desktop"), img("shipping", 17, "png", "Hi-fi mobile"), img("shipping", 18, "png", "Delivery block"), img("shipping", 19, "png", "Free shipping progress")] },
      { id: "results", title: "Results",
        body: `<p>A 3-week A/B test (31 January to 21 February) didn't move shipping abandonment overall: it improved for
          two weeks, then reversed. But cart-to-detail rate rose <strong>6.05%</strong> at 100% significance.</p>
          <p>Because the gain was higher up the funnel, the team launched the delivery information block permanently.
          Not every test wins where you expect, and reading the whole funnel is part of the job.</p>` }
    ],
    flow: {
      columns: [
        [{ id: "pdp", label: "Product page with delivery block", isNew: true }],
        [{ id: "cart", label: "Cart with free-shipping progress", isNew: true }],
        [{ id: "ship", label: "Shipping step with delivery dates", isNew: true }],
        [{ id: "pay", label: "Payment" }]
      ],
      edges: [["pdp", "cart"], ["cart", "ship"], ["ship", "pay"]]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    // LOCKED: this is only the public teaser. The case study itself is encrypted in
    // work/decathlon-membership/locked.json. See "Password-protected case study" in CONTENT-GUIDE.md.
    slug: "decathlon-membership",
    locked: true,
    title: "Decathlon Membership Strategy",
    client: "Decathlon Hong Kong",
    year: "2023",
    tags: ["Research", "Strategy"],
    cover: img("membership", 1, "png", "A padlock: this case study needs a password"),
    summary: "A solo research project on membership strategy. This one is private, so you'll need a password to read it.",
    meta: {},
    metrics: [],
    sections: []
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "italian-tomato",
    title: "Italian Tomato",
    client: "Italian Tomato",
    year: "2022",
    tags: ["End-to-end", "Food & beverage", "Web + App", "Prototype"],
    cover: img("italian-tomato", 1, "jpg", "Italian Tomato website and app"),
    summary: "Ordering a cake from this Japanese bakery chain meant leaving its website and app. I brought ordering, store finding and pickup into one flow.",
    externalPrototypes: [
      { label: "Open the website prototype (Adobe XD)", url: "https://xd.adobe.com/view/30161590-2822-4a3d-9d68-aa9243d35bf1-6545/" },
      { label: "Open the app prototype (Adobe XD)", url: "https://xd.adobe.com/view/1f602073-168b-4590-be36-1b1ad9e0bb32-4a33/" }
    ],
    meta: { Role: "UI/UX designer", Platform: "Website and mobile app", Tools: "Adobe XD, Photoshop, Illustrator, InDesign, Principle", Duration: "6+ months" },
    metrics: [
      { value: 80, suffix: "%", label: "of testers found the new layout intuitive" },
      { value: 30000, suffix: "+", label: "Tomato Club app downloads" },
      { value: 5, label: "user interviews, plus 23 surveys" }
    ],
    sections: [
      { id: "problem", title: "The problem",
        body: `<p>Italian Tomato runs several sub-brands, and its Tomato Club app has over 30,000 downloads. But cake
          ordering lived on a separate site. Customers couldn't find stores, couldn't order promotional cakes,
          and had no delivery option.</p>`,
        images: [img("italian-tomato", 5, "png", "Original website"), img("italian-tomato", 6, "png", "Original cake ordering site")] },
      { id: "research", title: "Research",
        body: `<p>Two heuristic evaluations (website and app), a competitor analysis of four bakeries, five user interviews
          and 23 surveys. From those came a journey map and a persona, Sofia.</p>`,
        notes: ["Which store has this cake?", "Can I pick it up today?", "I wish they delivered."],
        images: [img("italian-tomato", 7, "png", "Heuristic evaluation: website"), img("italian-tomato", 8, "png", "Heuristic evaluation: app"), img("italian-tomato", 9, "png", "Competitor analysis"), img("italian-tomato", 10, "png", "Interview quotes"), img("italian-tomato", 12, "png", "Persona: Sofia"), img("italian-tomato", 13, "png", "Journey map"), img("italian-tomato", 14, "gif", "Affinity mapping")] },
      { id: "flow", title: "User flow", flow: true,
        body: `<p>Card sorting shaped the sitemap; this is the ordering flow it produced. Highlighted steps are new.</p>`,
        images: [img("italian-tomato", 15, "png", "Card sort"), img("italian-tomato", 16, "png", "Sitemap"), img("italian-tomato", 17, "png", "User flow")] },
      { id: "design", title: "Design",
        body: `<p>Paper wireframes, then mid-fi in Adobe XD after three rounds of usability testing. I built a design system
          around the brand's red and green, and added flash pickup, store and brand filters, and promotions.</p>`,
        images: [img("italian-tomato", 19, "png", "Paper wireframes"), img("italian-tomato", 20, "png", "Mid-fi wireframes"), img("italian-tomato", 21, "png", "Design system"), img("italian-tomato", 22, "png", "Hi-fi website"), img("italian-tomato", 24, "png", "Hi-fi app"), img("italian-tomato", 25, "gif", "Animated add-to-cart button"), img("italian-tomato", 3, "jpg", "App mockup")] },
      { id: "results", title: "Results",
        body: `<p>In testing with five people, 80% found the new layout intuitive.</p>
          <p>Looking back, I'd extend the palette beyond the brand's red and green to give states and
          feedback more room.</p>`,
        images: [img("italian-tomato", 27, "png", "Usability testing")] }
    ],
    flow: {
      columns: [
        [{ id: "home", label: "Home" }],
        [{ id: "find", label: "Filter by store and brand", isNew: true }, { id: "promo", label: "Promotions", isNew: true }],
        [{ id: "cake", label: "Cake detail" }],
        [{ id: "pickup", label: "Flash pickup", isNew: true }, { id: "delivery", label: "Delivery", isNew: true }],
        [{ id: "pay", label: "Checkout" }]
      ],
      edges: [["home", "find"], ["home", "promo"], ["find", "cake"], ["promo", "cake"], ["cake", "pickup"], ["cake", "delivery"], ["pickup", "pay"], ["delivery", "pay"]]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "kollabo",
    title: "Kollabo",
    client: "Epicurean Group",
    year: "2022",
    tags: ["End-to-end", "Food & beverage", "Responsive web", "Prototype"],
    cover: img("kollabo", 1, "png", "Kollabo website on desktop"),
    summary: "A Korean BBQ restaurant in Tai Koo had no way to book online and a menu that was hard to read. I designed a responsive site with reservations, in six weeks.",
    externalPrototypes: [
      { label: "Open the prototype (Adobe XD)", url: "https://xd.adobe.com/view/fe83e89a-9a00-4aee-a423-11d25d630414-abd0/" }
    ],
    meta: { Role: "UI/UX designer", Platform: "Responsive website", Tools: "Adobe XD, Figma, Illustrator, After Effects", Duration: "6 weeks", Developers: "David Cheng, Jari Yang" },
    metrics: [
      { value: 83, suffix: "%", label: "of testers found the site intuitive" },
      { value: 7, label: "restaurants in the competitor analysis" }
    ],
    sections: [
      { id: "problem", title: "The problem",
        body: `<p>Kollabo pairs Korean BBQ with regional Japanese dishes, and its Tai Koo branch was the first under new
          management. The old site had a disorganised menu, no reservations and confusing navigation.</p>`,
        images: [img("kollabo", 2, "png", "Kollabo website")] },
      { id: "research", title: "Research",
        body: `<p>I compared seven restaurant sites, ran an affinity map on what diners needed from each page, and built
          a persona, Warren Lee, with his journey from craving to table.</p>`,
        images: [img("kollabo", 4, "png", "Competitor analysis"), img("kollabo", 6, "png", "Affinity map"), img("kollabo", 7, "png", "Affinity map for pages"), img("kollabo", 8, "png", "Persona: Warren Lee"), img("kollabo", 9, "png", "Customer journey")] },
      { id: "flow", title: "User flow", flow: true,
        body: `<p>The booking flow the old site was missing. Highlighted steps are new.</p>` },
      { id: "design", title: "Design",
        body: `<p>Wireframes, a design system and hi-fi screens, handed to developers David Cheng and Jari Yang.</p>`,
        images: [img("kollabo", 11, "png", "Wireframes"), img("kollabo", 12, "png", "Design system"), img("kollabo", 13, "png", "Hi-fi screens")] },
      { id: "results", title: "Results",
        body: `<p>Five of six testers (83%) found the site intuitive, and staff said reservations were faster to handle.</p>
          <p>Next time I'd give "About us" its own page and add a fixed booking button so reserving is always one tap away.</p>`,
        images: [img("kollabo", 15, "png", "Usability testing")] }
    ],
    flow: {
      columns: [
        [{ id: "home", label: "Home" }],
        [{ id: "menu", label: "Menu by category", isNew: true }],
        [{ id: "book", label: "Reserve a table", isNew: true }],
        [{ id: "confirm", label: "Booking confirmed", isNew: true }]
      ],
      edges: [["home", "menu"], ["home", "book"], ["menu", "book"], ["book", "confirm"]]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "ui-design",
    title: "UI explorations",
    client: "Personal",
    year: "2022",
    tags: ["Visual design", "UI"],
    cover: img("ui-design", 2, "png", "UI exploration"),
    summary: "Visual exercises in layout, colour and motion, outside client constraints.",
    meta: { Role: "UI designer" },
    metrics: [],
    sections: [
      { id: "work", title: "The work",
        body: `<p>Self-initiated screens I use to try out visual ideas quickly.</p>`,
        images: [img("ui-design", 1, "png", "Credit card UI"), img("ui-design", 2, "png", "Web layout"), img("ui-design", 3, "png", "Web layout")] }
    ]
  }
];
