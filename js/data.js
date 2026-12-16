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
  resume: "/resume/", // the résumé page people read online (resume/index.html)
  resumePdf: "/resume.pdf", // the PDF they can download; replace the file to update it
  location: "Hong Kong",
  // Order slip on the home page: paste your Web3Forms access key here (free, from web3forms.com).
  // While it's empty, the slip falls back to opening the visitor's email app instead.
  formKey: "94c8f9ed-3deb-48d9-9fd7-9098fbb3da59",

  heroTitle: "Still doing it on paper? I can help.",
  heroIntro: `I'm Jessica. I started out in graphic design in 2016, got into branding, and grew into UX design
    and strategy. Now I help traditional companies go digital, so their teams get more done and the day-to-day
    runs smoother. I've worked across service, e-commerce, hospitality, construction and civil engineering,
    and now AI. I love being the new person who gets to ask the obvious questions.`,

  /* The "House special" board on the home page: your elevator pitch.
     Each row is one thing that sets you apart, with proof from a case study:
       item    what you do differently
       usual   what people normally get
       skills  the keywords a recruiter scans for
       figure  the big number, and label, what it means
       links   the case studies that back it up (their slugs)
     Only use numbers that are already in those case studies. */
  special: {
    title: "House special",
    intro: "Most UX designers hand over a picture of the product. I learn how your team works, test what I design, and can build it in real code.",
    usualLabel: "The usual order:",
    rows: [
      { item: "I build what I design",
        usual: "a Figma file, handed to developers.",
        skills: "UX and UI design, HTML, CSS, JavaScript, PHP, Claude Code",
        figure: "1–2 → 8–10",
        label: "enquiries a week, three months after I designed and built Hopewell's first website and its CMS.",
        links: ["hopewell"] },
      { item: "I learn the job before I design for it",
        usual: "a brief, then straight to screens.",
        skills: "User research, workflow mapping, internal tools",
        figure: "1–2 days → 1 hour",
        label: "to price a small tender, by the team's estimate. I learned their pen-and-pencil maths, then built the tools to replace it.",
        links: ["hopewell-calculators", "hopewell-quotation-tool"] },
      { item: "I design for results you can measure",
        usual: "done when the screens are approved.",
        skills: "E-commerce UX, A/B testing, Contentsquare",
        figure: "1.49% → 2.93%",
        label: "conversion in Decathlon's seller storefronts. My gift card wallet also grew the number of cards used by 180%.",
        links: ["decathlon-marketplace", "gift-card-wallet"] },
      { item: "I tell you when I'm wrong",
        usual: "only the wins.",
        skills: "GA4, hypothesis testing, data-informed decisions",
        figure: "+6% add-to-cart",
        label: "but overall conversion stayed level, and my hypothesis didn't hold. I said so, studied the heatmaps, and made the case study about what we learned.",
        links: ["shipping-abandonment"] }
    ]
  },
  heroTryLabel: "This is the Gift Card Wallet I designed for Decathlon's app. Tap \"Gift Cards Wallet\" to try it.",

  about: `<p>I started in graphic design in 2016, moved through branding and project management, and found
    my way to UX because I kept asking why people did what they did. I still ask, and I learn the job before
    I design for it. At Hopewell, that meant learning to price cubicles with pen and paper, then building the
    calculators that do it now.</p>
    <p>At Decathlon, it meant reading months of customer reviews, watching how people shopped, and A/B testing
    my designs, even when the result proved me wrong. I usually take a project from first research to final
    design myself, and I can build it in code too. Every industry has its own jargon, and learning it from
    scratch is the part I look forward to most.</p>`,
  tools: ["Figma", "Claude Code", "Contentsquare", "GA4", "Medallia", "Amplitude", "Baymard", "Jira", "Adobe Creative Suite", "HTML/CSS/JavaScript", "PHP"],

  /* The "How I work" tickets on the home page. This IS a sequence, so it's numbered.
       methods   the techniques, shown as small tags
       result    the label above each example's outcome
       cases     real examples from your case studies:
                   slug     which case study
                   section  the part of that page the link opens (its "id" below)
                   did      what you did
                   got      what came of it
     Only use facts that are already in those case studies. */
  process: [
    { name: "Discover", text: "Find where people struggle before deciding what to build.",
      methods: ["Session replays", "Review mining", "User interviews", "Surveys", "Heuristic evaluation"],
      result: "What I found",
      cases: [
        { slug: "shipping-abandonment", section: "research",
          did: "43% of Hong Kong shoppers left at the shipping step. I read six months of reviews and watched session replays to learn why.",
          got: "Delivery dates and fees showed up too late, after people had filled a cart and logged in." },
        { slug: "hopewell-calculators", section: "research",
          did: "I asked the team to walk me through pricing a job with pen and paper, then learned the maths myself.",
          got: "Speed wasn't enough. They sign the quote, so they need a number they can check." }
      ] },
    { name: "Define", text: "Turn raw observations into a problem the team agrees on.",
      methods: ["Affinity mapping", "Personas", "Journey maps", "Benchmarking against other markets"],
      result: "What became clear",
      cases: [
        { slug: "gift-card-wallet", section: "research",
          did: "Customers couldn't find gift cards they'd paid for. I ran an affinity mapping session with the business team.",
          got: "There were four types of card, and all of them needed the same three things: number, balance and expiry." },
        { slug: "hopewell-quotation-tool", section: "research",
          did: "I studied past quotations to separate what changes on every job from what stays the same.",
          got: "Most of a quotation is known before anyone starts typing, so the tool should fill that part in." }
      ] },
    { name: "Design", text: "Sketch wide, narrow down, and build it in code when the project needs it.",
      methods: ["Card sorting and sitemaps", "User flows", "Wireframes", "Figma prototypes", "HTML, CSS and JavaScript"],
      result: "What I made",
      cases: [
        { slug: "decathlon-marketplace", section: "design",
          did: "Shoppers couldn't tell who was selling what. I used a card sort to plan a new sitemap, then designed it for web and app.",
          got: "Sellers are now visible in three places: the listing, the product page and their own storefront." },
        { slug: "hopewell", section: "design",
          did: "Architects couldn't picture a finished cubicle from a small swatch. I designed and built Hopewell's first website.",
          got: "Any designer can search 469 colours, and see one in 3D on a cubicle, locker or wall panel." }
      ] },
    { name: "Test", text: "Find out what's wrong before it's expensive to change.",
      methods: ["Moderated usability tests", "Usability audits", "UAT with stakeholders", "Checks against work done by hand"],
      result: "What it showed",
      cases: [
        { slug: "hopewell", section: "cms",
          did: "I audited my own CMS twice, asking one question: could the office work without me?",
          got: "Not yet. The forms kept people away from the page, so now they click the page and type." },
        { slug: "hopewell-calculators", section: "results",
          did: "I ran a 29-cubicle tender through the calculator and compared it with the team's hand count.",
          got: "Every line came within one sheet. The gap in the total showed me what to improve next: sharing half-sheets." }
      ] },
    { name: "Measure", text: "Ship it, then let the data tell you if it worked.",
      methods: ["50/50 A/B tests", "Cart-to-detail and buy-to-detail", "Heatmaps", "Post-launch usage"],
      result: "What happened",
      cases: [
        { slug: "decathlon-marketplace", section: "results",
          did: "I tested the new seller labels and storefronts against the original in a three-week A/B test.",
          got: "Conversion inside storefronts went from 1.49% to 2.93%, and average order value from $560 to $794." },
        { slug: "shipping-abandonment", section: "results",
          did: "I tested showing delivery options on the product page, expecting fewer people to leave at shipping.",
          got: "I was wrong about that. But add-to-cart rose 6% and conversion held steady, so we launched it." }
      ] }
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
    seoTitle: "Decathlon Marketplace: e-commerce UX case study",
    client: "Decathlon Hong Kong",
    year: "2024",
    tags: ["Research", "E-commerce", "Web + App", "A/B tested", "Prototype"],
    cover: img("marketplace", 20, "jpg", "Marketplace product pages on desktop and mobile"),
    prototype: "marketplace",
    summary: "Shoppers couldn't tell partner-brand products from Decathlon's own, or why their shipping fees stacked up. I made the difference visible, and seller storefront conversion nearly doubled.",
    meta: { Role: "Sole UX researcher and designer", Platform: "Website and app", Tools: "Figma, Contentsquare, Google Slides", Duration: "6+ months" },
    owned: [
      "I watched session replays to find where shoppers hesitated, then mapped their whole journey instead of fixing one page.",
      "Qualitative: replays, customer feedback and a card sort. Quantitative: add-to-cart and purchase rates from a 50/50 A/B test.",
      "I made the seller visible at three points: the listing, the product page and a new storefront for each brand."
    ],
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
    slug: "shipping-abandonment",
    title: "Decathlon Shipping Abandonment",
    seoTitle: "Decathlon shipping and checkout UX case study",
    client: "Decathlon Hong Kong",
    year: "2023",
    tags: ["Research", "Checkout", "Web + App", "A/B tested", "Prototype"],
    cover: img("shipping", 1, "jpg", "Mobile cart, store finder and product page with delivery options, dates and fees"),
    prototype: "shipping",
    summary: "Hong Kong shoppers were leaving at the shipping step, where delivery fees and options first appeared. I moved that information to the product page. Add-to-cart rose 6%, the drop-off didn't move, and the test showed us why to launch anyway.",
    meta: { Role: "Sole UX researcher and designer", Platform: "Website, desktop and mobile", Tools: "Figma, Contentsquare, GA4, Baymard Insights", Duration: "4+ months" },
    owned: [
      "I compared Hong Kong with other countries and traced the gap to one step: 43% of shoppers left at shipping, against about 17% elsewhere.",
      "Qualitative: six months of customer reviews and session replays. Quantitative: GA4, an A/B test and heatmaps.",
      "I moved delivery details three steps earlier. The A/B test covered the product page only, so we could see what that one change did."
    ],
    metrics: [
      { value: 43, suffix: "%", label: "of Hong Kong shoppers dropped out at the shipping step when I started" },
      { value: 6.05, prefix: "+", suffix: "%", decimals: 2, label: "cart-to-detail rate in the A/B test, statistically significant" },
      { value: 1.35, suffix: "%", decimals: 2, label: "overall conversion in both versions: more carts, but not more orders" },
      { value: 1000, suffix: "+", label: "customer reviews analysed" }
    ],
    sections: [
      { id: "problem", title: "The problem",
        body: `<p>Shipping was the second-biggest drop-off in checkout: 43% in Hong Kong, against about 17% in other
          Decathlon countries.</p>
          <p>The product page showed a free-delivery threshold and, at best, an earliest delivery date. The full
          picture, <strong>which options you had and what each one cost</strong>, waited until the shipping step.
          By then shoppers had already chosen a size, filled a cart and logged in.</p>`,
        images: [img("shipping", 23, "png", "The original product page: an earliest date and a free-delivery threshold, but no delivery options or fees")] },
      { id: "research", title: "Research",
        body: `<p>I read six months of customer reviews, watched sessions in Contentsquare and compared Hong Kong with other
          countries in GA4. Reviews kept returning to the same gaps: when it will arrive, what it will cost, and
          whether the option they were promised is really available.</p>
          <p>Outside research agreed. In Baymard's 2022 survey of US shoppers, 48% gave extra costs as a reason for
          abandoning a checkout, and 22% said delivery was too slow.</p>
          <p>Others were already answering these questions earlier. Decathlon Germany and Poland showed delivery times
          and fees on the product page. Home Depot, Office Depot, HKTVmall and Zalando showed them in the cart.</p>`,
        notes: ["e-shopping would be better if a definite delivery time would be advised at time of order confirmation.", "Stated delivery Friday the following day. Product did not arrive until Monday.", "After I've chosen products over the required value, the website said they cannot provide that delivery method."],
        images: [img("shipping", 20, "png", "Decathlon Germany and Poland: delivery times and fees on the product page"), img("shipping", 6, "png", "Baymard survey: reasons for abandoning a checkout"), img("shipping", 7, "png", "SaleCycle chart: what online shoppers want most from delivery"), img("shipping", 8, "png", "Home Depot: delivery options for each item in the cart"), img("shipping", 10, "png", "HKTVmall: cart split by delivery, with the amount left to reach free shipping"), img("shipping", 11, "png", "Zalando: estimated delivery dates in the bag")] },
      { id: "hypothesis", title: "The hypothesis",
        body: `<p>If shoppers see delivery options, dates and fees <strong>before they add to cart</strong>, fewer will
          leave at the shipping step, because nothing there will surprise them.</p>
          <p>Shipping abandonment was the primary measure. Cart-to-detail
          (product views that lead to an add to cart) and buy-to-detail (product views that lead to a purchase)
          were the secondary ones.</p>` },
      { id: "flow", title: "User flow", flow: true,
        body: `<p>I mapped what each step should tell people, then moved delivery information up to the product page,
          three steps earlier. Highlighted steps are the ones I redesigned. The A/B test covered the product page only,
          so we could see what that one change did. Click the product page step to open it in the prototype.</p>` },
      { id: "prototype", title: "Try the A/B test", prototype: true,
        body: `<p>These are the mobile screens from the test. <strong>Tap the size menu</strong> to change size and watch the
          delivery block respond to stock. Use <strong>Show the original</strong> to see what the other half of shoppers saw.</p>` },
      { id: "design", title: "Design decisions",
        body: `<ul>
            <li><strong>Three options, one glance.</strong> Click &amp; Collect, pick-up points and home delivery each show a
              fee, and the two delivery options show a date range.</li>
            <li><strong>Delivery before description.</strong> On mobile the block would have fallen below the fold, so the
              product description moved down to make room for it.</li>
            <li><strong>Honest in every state.</strong> Dates change when an item ships from overseas, fees switch to FREE
              once the price passes the threshold, and sold-out options say so before anyone reaches checkout.</li>
          </ul>`,
        images: [img("shipping", 12, "png", "Content map: what each step of the journey should tell shoppers"), img("shipping", 13, "png", "Mid-fi product page on desktop and mobile"), img("shipping", 14, "png", "Mid-fi product page for marketplace sellers"), img("shipping", 24, "png", "Redesigned desktop product page with the delivery block under Add to cart"), img("shipping", 19, "png", "Four delivery states: standard, overseas, unavailable and free"), img("shipping", 16, "jpg", "Desktop product and cart pages")] },
      { id: "results", title: "Results",
        body: `<p>We split product page visitors 50/50 for three weeks, from 31 January to 21 February 2023.
          <strong>The hypothesis didn't hold.</strong> Shipping abandonment improved for two weeks, then reversed from
          13 February, and ended with no significant difference.</p>
          <p>The gain came higher up: significantly more product views turned into an add to cart. But slightly more
          people then dropped out at login, shipping and payment, so overall conversion stayed level.</p>`,
        extra: `<table class="compare">
          <caption>A/B test results, 31 January to 21 February 2023</caption>
          <thead><tr><th scope="col">Measure</th><th scope="col">Original</th><th scope="col">Redesign</th><th scope="col">Verdict</th></tr></thead>
          <tbody>
            <tr><th scope="row">Shipping abandonment (primary)</th><td>32.30%</td><td>33.57%</td><td>No significant change</td></tr>
            <tr><th scope="row">Cart-to-detail</th><td>6.18%</td><td>6.55%</td><td>Up 6.05%, significant</td></tr>
            <tr><th scope="row">Buy-to-detail</th><td>0.88%</td><td>0.83%</td><td>Down 5.84%</td></tr>
            <tr><th scope="row">Overall conversion</th><td>1.35%</td><td>1.35%</td><td>Level</td></tr>
          </tbody></table>
          <p class="diagram-note">These rates cover product page visitors during the test, so they aren't directly comparable with the 43% at the top of the page.</p>` },
      { id: "behaviour", title: "What the heatmaps showed",
        body: `<p>The numbers said what happened. Contentsquare helped explain how people used the block.</p>
          <ul>
            <li><strong>Desktop saw it, mobile often didn't.</strong> 96% of desktop visitors had the delivery options on
              screen, against about 60% on mobile, even after I moved the block up.</li>
            <li><strong>It looked tappable.</strong> Few people tapped the rows, but those who did tapped two or three times.
              They seemed to expect to choose an option or see more detail.</li>
            <li><strong>It overshadowed another feature.</strong> On desktop, clicks on "Check stock in-store" fell from
              12% to 1.68%, and express checkout orders fell 13%.</li>
          </ul>`,
        images: [img("shipping", 21, "png", "Mobile exposure heatmap: about 60% of visitors saw the delivery options"), img("shipping", 22, "png", "Mobile tap heatmap: people who tapped a delivery row did so two or three times")] },
      { id: "next", title: "The decision, and what's next",
        body: `<p>The block did its job at the moment people decide to buy, and overall conversion didn't suffer. So we chose to
          <strong>launch it to everyone</strong>, and to fix the "Check stock in-store" button in the next version.</p>
          <p>If I ran it again, I'd make the delivery rows open into more detail, since people were already tapping them.
          I'd also test the cart and shipping step on their own. The product page could set expectations, but it couldn't fix
          the steps where people were actually leaving.</p>` }
    ],
    flow: {
      columns: [
        [{ id: "pdp", label: "Product page with delivery block", isNew: true }],
        [{ id: "cart", label: "Cart with free-shipping progress", isNew: true }],
        [{ id: "login", label: "Log in" }],
        [{ id: "ship", label: "Shipping step with delivery dates", isNew: true }],
        [{ id: "pay", label: "Payment" }]
      ],
      edges: [["pdp", "cart"], ["cart", "login"], ["login", "ship"], ["ship", "pay"]]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "hopewell",
    title: "Hopewell website and CMS",
    seoTitle: "Hopewell website and CMS: UX case study",
    client: "Hopewell Plastic LLC",
    year: "2026",
    tags: ["Research", "Web + CMS", "Construction", "Built in code", "Prototype"],
    cover: img("hopewell", 1, "jpg", "The Hopewell CMS: a headline being edited directly on the home page"),
    prototype: "hopewell",
    summary: "Hopewell had no website, only a swatch book about eight years out of date. I designed and built its first website, in English and Chinese, and the CMS that lets the office keep it up to date. In three months, enquiries grew from 1 or 2 a week to between 8 and 10.",
    meta: { Role: "UX designer and vibe coder: designed and built the website and CMS", Platform: "Bilingual website and custom CMS", Tools: "Claude Code, HTML, CSS, JavaScript, PHP", Duration: "Since August 2026, ongoing" },
    owned: [
      "Hopewell had no website. I designed and built its first one, then audited my own CMS twice to see if the office could work without me.",
      "Qualitative: two usability audits and feedback from architects. Quantitative: enquiries a week, up from 1 or 2 to between 8 and 10.",
      "I replaced my own form-based CMS. It worked, but it still felt old school, so people now edit the page itself."
    ],
    metrics: [
      { value: 10, from: 8, prefix: "8–", label: "enquiries a week after three months, up from 1 or 2" },
      { value: 469, label: "up-to-date laminate colours to search online, from the new swatch book" },
      { value: 50, label: "pages designed and built in English and Chinese" },
      { value: 8, from: 2, label: "of 8 product categories can be added to a quote, up from 2 in my first version" }
    ],
    sections: [
      { id: "problem", title: "The problem",
        body: `<p>Hopewell makes decorative laminate, toilet cubicles and lockers. <strong>It had no website.</strong> To show its colours,
          the sales team had to visit architecture firms in person and hand over a swatch book.</p>
          <p>That book was about eight years out of date, and most of its swatches had been discontinued.</p>` },
      { id: "pain-points", title: "Pain points",
        body: `<ul>
            <li><strong>Designers couldn't picture the result.</strong> A small swatch doesn't show how a colour looks on a finished
              toilet cubicle. They had to keep colour matching, with nothing to inspire them.</li>
            <li><strong>Designers couldn't rely on the book.</strong> They could choose a colour that was no longer made.</li>
            <li><strong>Sales had a hard sell.</strong> Every firm needed a visit, and people weren't excited to receive the book.</li>
          </ul>` },
      { id: "research", title: "Research",
        body: `<p>The swatch book showed me what the website had to do: <strong>inspire designers, and stay up to date.</strong> Once I'd
          built a first version, I tested it against both.</p>
          <ul>
            <li><strong>I walked the site as a designer</strong>, from choosing a colour to asking for a quote. The quote list held only
              colours, and the enquiry form opened blank.</li>
            <li><strong>I audited the CMS twice</strong> against Nielsen's usability heuristics and UX laws, using Claude to help
              check every screen. Could the office work without me? Not yet.</li>
          </ul>` },
      { id: "design", title: "Design thinking loop: the website",
        body: `<p>I designed and built the whole website from scratch, then kept refining it. <strong>Each part does something the old swatch
          book couldn't.</strong></p>
          <p>The colours come from Hopewell's newly updated swatch book. I used Claude to extract every swatch from its PDF, and turned them
          into a catalogue of 469 colours people can search.</p>`,
        extra: `<table class="compare">
          <caption>From pain point to website</caption>
          <thead><tr><th scope="col">Pain point</th><th scope="col">What I built</th></tr></thead>
          <tbody>
            <tr><td>A swatch doesn't show the finished product</td><td>See a colour in 3D on a cubicle, locker or wall panel</td></tr>
            <tr><td>The book gave designers no inspiration</td><td>A home page of moving swatches, and past projects to browse</td></tr>
            <tr><td>Most swatches were discontinued</td><td>The updated range, to search by name or code and filter by colour or finish</td></tr>
            <tr><td>Seeing the range took a sales visit</td><td>A website open to anyone, in English and Chinese</td></tr>
            <tr><td>Choices got lost on the way to a quote</td><td>One list for colours and products, which fills in the form</td></tr>
          </tbody></table>`,
        images: [img("hopewell", 4, "jpg", "Trying a colour on a toilet cubicle in 3D"), img("hopewell", 3, "jpg", "Colour catalogue, searched for oak"), img("hopewell", 2, "jpg", "The Hopewell home page, with a moving river of colour swatches"), img("hopewell", 5, "jpg", "Past projects, with filters and a map"), img("hopewell", 7, "jpg", "The quote list, with a Request a quotation button"), img("hopewell", 9, "jpg", "The Chinese home page on a phone")] },
      { id: "cms", title: "Design thinking loop: the CMS",
        body: `<p>A website can go out of date just like a swatch book. So I also built a CMS where <strong>the office can add colours and
          change pages without a developer.</strong></p>
          <p>My first version used forms. I fixed it round by round, but it still felt old school, so I replaced the forms with the
          page itself.</p>`,
        extra: `<table class="compare">
          <caption>What I learned, and what I changed</caption>
          <thead><tr><th scope="col">What I learned</th><th scope="col">What I changed</th></tr></thead>
          <tbody>
            <tr><td>Forms kept the editor away from the page</td><td>Click the page and type</td></tr>
            <tr><td>Three ideas of "save" were confusing</td><td>Drafts save themselves. Publish is the only button</td></tr>
            <tr><td>Two computers could overwrite each other</td><td>The CMS stops and asks which version to keep</td></tr>
          </tbody></table>
          <div class="prose" style="margin-top: 2rem">
          <p><strong>Try it:</strong> click the headline to change it, then publish. "Show the original" opens the old form-based
          version. On a phone, swipe the screen sideways.</p>
          <p class="diagram-note">Real screens from a demo copy, with made-up enquiries and dates.</p>
          </div>`,
        prototype: true },
      { id: "results", title: "Outcome",
        body: `<p><strong>In its first three months, the website went from 1 or 2 enquiries a week to between 8 and 10.</strong> Each one is a lead who
          came to Hopewell, which gives the sales team more chances to close a deal.</p>
          <p>Designers can find a colour, see it on a cubicle and ask for a quote, without waiting for a visit or a swatch book.</p>
          <p><strong>Architects have told us the website significantly helps them picture their designs in real form</strong>, so they can pitch them to
          land developers.</p>
          <blockquote>
            <p>“I've never seen other websites that has a 3D view like what you have, so it's now easier to picture. I'll share this
            information to the land developers to get their approval.”</p>
            <footer>An architect who used the website</footer>
          </blockquote>
          <p><strong>Hopewell is showing up more often on Google.</strong> In Google Search Console, from 5 November to 13 December 2026:</p>
          <ul>
            <li><strong>Appearances in search more than doubled</strong>, from 242 in the first week to 521 in the fifth.</li>
            <li><strong>The site was shown 2,287 times and clicked 111 times.</strong> 81% of those clicks came from Hong Kong.</li>
            <li><strong>Chinese pages brought in about 4 in 10 clicks</strong>, so building the site in two languages was worth it.</li>
          </ul>
          <p>Clicks haven't grown yet. They stayed between 17 and 29 a week.</p>
          <ul>
            <li><strong>What I don't know yet:</strong> how many enquiries turn into orders, or how much of the growth comes from search. I also haven't watched the office use the
              new editor, finished in December 2026.</li>
            <li><strong>What I'm working on now:</strong> search engine optimisation (SEO), to turn those appearances into visits. The data shows one gap
              to close: the English toilet cubicles page ranks around 22nd on average, and the Chinese one around 6th.</li>
            <li><strong>What's next:</strong> track enquiries through to orders, and watch the office make three everyday changes
              without my help.</li>
          </ul>
          <p><strong>What I learned:</strong> I wasn't competing with other websites. I was competing with a swatch book in someone's hand. So the site
          had to do what paper can't: show the colour on a finished cubicle.</p>
          <p><a href="https://www.hopewellplastics.com/" target="_blank" rel="noopener">Visit the Hopewell website</a></p>` }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "gift-card-wallet",
    title: "Decathlon Gift Card Wallet",
    seoTitle: "Decathlon gift card wallet: app UX case study",
    client: "Decathlon APAC",
    year: "2024",
    tags: ["App", "E-commerce", "Prototype", "Shipped"],
    cover: img("giftcard", 8, "jpg", "Gift Card Wallet on phone, tablet and desktop"),
    summary: "After a site revamp, customers couldn't find gift cards they'd paid for. I designed a wallet that shows every card's balance, expiry and barcode. Card usage grew 180%.",
    prototype: "giftcard",
    meta: { Role: "Sole UX designer", Platform: "Website, and the app's web view", Tools: "Figma, Medallia, Google Docs", Duration: "2 months" },
    owned: [
      "I ran an affinity mapping session with the business team, so we agreed on what the wallet had to cover before I designed it.",
      "Qualitative: four card types, which all needed a number, balance and expiry. Quantitative: 76% of gift card use happens in store.",
      "I built the card screen around the barcode, for scanning at the till, and designed the empty and error states too."
    ],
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
    slug: "hopewell-calculators",
    title: "Hopewell Sheet Calculators",
    seoTitle: "Hopewell calculators: internal tool UX case study",
    client: "Hopewell Plastic LLC",
    year: "2026",
    tags: ["Design thinking", "Internal tool", "Construction", "Designed and built"],
    cover: img("hopewell-calculators", 1, "png", "A cutting plan for toilet cubicles above a front view of a locker run"),
    summary: "Pricing a small cubicle job took Hopewell's team a day or two of pen-and-pencil maths. I designed and built two calculators that get it done in about an hour.",
    meta: { Role: "UX research, design and build", Platform: "Internal web tools, desktop", Tools: "Claude Code, HTML, JSON", Users: "The people who price cubicle and locker jobs" },
    owned: [
      "I learned the team's pricing maths myself, and followed the paperwork from the tender to the costing sheet.",
      "Qualitative: the team walked me through pricing a job by hand. Quantitative: I checked the tool against a hand count, line by line.",
      "I drew every sheet to scale instead of showing one total, because estimators need a number they can check."
    ],
    metrics: [
      { value: 1, suffix: " hour", label: "on average to price 10 to 20 cubicles, down from a day or two" },
      { value: 2, suffix: " days", label: "to price a hospital project, down from a whole week" },
      { value: 1, suffix: " sheet", label: "at most between the tool and the hand count, on each line of a test tender" }
    ],
    sections: [
      { id: "problem", title: "The problem",
        body: `<p>Hopewell makes toilet cubicles and lockers from large laminate sheets. To price a job, the team has to work
          out how many sheets it needs. <strong>They did it by hand, and it could take days.</strong></p>` },
      { id: "pain-points", title: "Pain points",
        body: `<ul>
            <li><strong>Slow.</strong> A tender of 10 to 20 cubicles took a day or two. A hospital project took a week.</li>
            <li><strong>Hard to check.</strong> The answer was one figure, such as "5.5 pcs", with no working shown.</li>
            <li><strong>Repetitive.</strong> One job had 45 lines, and each needed its own set of figures.</li>
            <li><strong>Easy to get wrong.</strong> Width and depth could swap places partway through a tender.</li>
          </ul>
          <p>Count too low and the job runs out of material. Count too high and the quote is less competitive.</p>` },
      { id: "research", title: "Research",
        body: `<ul>
            <li><strong>I talked to the team.</strong> They walked me through how they price a job by hand.</li>
            <li><strong>I learned the maths.</strong> I worked out how a cubicle breaks into panels, and how panels are cut
              from a sheet.</li>
            <li><strong>I followed the paperwork</strong> from the tender to the costing sheet.</li>
          </ul>
          <p>Most of the work was repeatable maths, so a tool could do it. But estimators put their name to the quote, so
          <strong>they need a number they can check.</strong></p>` },
      { id: "design", title: "Design thinking loop",
        body: `<p>Talk to the team, build a working version, use it, learn, repeat. Each round aimed for the same thing:
          <strong>quick to pick up and easy to check.</strong></p>`,
        extra: `<table class="compare">
          <caption>What I learned, and what I changed</caption>
          <thead><tr><th scope="col">What I learned</th><th scope="col">What I changed</th></tr></thead>
          <tbody>
            <tr><td>Sizes change order between tenders</td><td>Drag the size fields to match the page</td></tr>
            <tr><td>A single total is hard to trust</td><td>Draw every sheet to scale</td></tr>
            <tr><td>Customers order lockers by the column, not the set</td><td>Start from one column and a total</td></tr>
            <tr><td>The locker drawing only showed one set</td><td>Draw the whole run</td></tr>
            <tr><td>The costing sheet used a margin, not a markup</td><td>Correct the sum and explain it on screen</td></tr>
          </tbody></table>`,
        images: [img("hopewell-calculators", 2, "png", "Tender pages as tabs, and size fields that can be dragged into the document's order"), img("hopewell-calculators", 3, "png", "Cutting plan: ten sets of three cubicles need 55 sheets, against 60 if each set is cut separately"), img("hopewell-calculators", 4, "png", "Front view of a 37-column run: 12 sets of three and one single column")] },
      { id: "results", title: "Outcome",
        body: `<p>Pricing a small job went from a day or two to about an hour.</p>`,
        extra: `<table class="compare">
          <caption>Time to work out a tender, as reported by the team</caption>
          <thead><tr><th scope="col">Job</th><th scope="col">Pen and pencil</th><th scope="col">With the calculator</th><th scope="col">Time saved</th></tr></thead>
          <tbody>
            <tr><th scope="row">10 to 20 cubicles</th><td>A day or two</td><td>Within an hour, on average</td><td>About 88%</td></tr>
            <tr><th scope="row">Hospital project, about 145 cubicles</th><td>A whole week</td><td>2 days</td><td>60%</td></tr>
          </tbody></table>
          <p class="diagram-note">These are the team's own estimates, not a timed study. Time saved assumes an 8-hour day and a
          5-day week, and counts the small tender as one day.</p>
          <div class="prose">
          <ul>
            <li><strong>Is it accurate?</strong> On a 29-cubicle tender, every line came within one sheet of the hand count.
              The total was 65 sheets against 61, because the estimator shares half-sheets between lines.</li>
            <li><strong>What's next?</strong> Teach the cubicle tool to share sheets too. A prototype got the same tender down to 60.</li>
            <li><strong>Where did it lead?</strong> It started <a href="/work/hopewell-quotation-tool/">the quotation tool</a>. The team types in the total, reviews the quote
              and sends it to the client and architects.</li>
          </ul>
          <p><strong>What I learned:</strong> the most useful test was the one where the tool and the estimator disagreed. Next
          time I'd run it first.</p>
          </div>` }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "hopewell-quotation-tool",
    title: "Hopewell Quotation Tool",
    seoTitle: "Hopewell quotation tool: UX case study",
    client: "Hopewell Plastic LLC",
    year: "2026",
    tags: ["Design thinking", "Internal tool", "Construction", "Designed and built"],
    cover: img("hopewell-quotation-tool", 1, "png", "A search for a saved client beside a finished quotation"),
    summary: "My calculators gave Hopewell's team a total in about an hour. But that total still had to become a quotation, typed up by hand in Excel, Illustrator or Adobe Sign. I designed and built one tool that turns it into a finished PDF.",
    meta: { Role: "UX research, design and build", Platform: "Internal web tool, desktop", Tools: "Claude Code, HTML, JavaScript, PHP", Users: "The people who price and send quotations" },
    owned: [
      "My calculators exposed the next slow step, so I designed and built a second tool to fix it.",
      "I talked to the team and studied past quotations, to separate what changes on every job from what stays the same.",
      "I let the tool suggest but never lock. Prices, terms and numbers fill themselves in, and people can change them."
    ],
    metrics: [
      { value: 2, label: "steps from tender to quotation: the calculators, then this tool" },
      { value: 1, suffix: " hour", label: "on average for a tender of 10 to 20 cubicles, using both. This is the team's estimate" },
      { value: 3, label: "languages: English, Traditional Chinese and Simplified Chinese" }
    ],
    sections: [
      { id: "problem", title: "The problem",
        body: `<p>I first built <a href="/work/hopewell-calculators/">two calculators</a> that work out how many laminate sheets a cubicle
          or locker job needs. They sped up the maths, and exposed the next slow step.</p>
          <p>The client never sees the maths. They see a quotation, and <strong>the team had three ways of making one: an Excel form, Adobe
          Illustrator, or typing onto a PDF in Adobe Sign.</strong></p>` },
      { id: "pain-points", title: "Pain points",
        body: `<ul>
            <li><strong>No standard format.</strong> Quotations looked different depending on who made them, and how.</li>
            <li><strong>Fiddly to lay out.</strong> In Excel, everything had to be lined up by hand, with no spacing errors.</li>
            <li><strong>Number mix-ups.</strong> Several salespeople share one number sequence. They went back and forth to find the last
              one used, and mistakes slipped in.</li>
            <li><strong>Wrong client details.</strong> Company names and addresses were typed each time, so they could be misspelt or
              mismatched.</li>
          </ul>
          <p>A wrong sheet count costs material. <strong>A wrong quotation goes to the client with Hopewell's name on it.</strong></p>` },
      { id: "research", title: "Research",
        body: `<ul>
            <li><strong>I started with the team.</strong> They had shown me how they price a job by hand. Their next step was to put the
              total into a quotation, check it and send it to the client and architects.</li>
            <li><strong>I looked at past quotations</strong> to separate what changes on every job from what stays the same.</li>
            <li><strong>I found two kinds of quotation.</strong> Some clients need an itemised price. Others send their own tender document
              and only need one total back. That total is what the calculators produce.</li>
          </ul>
          <p>Most of a quotation was already known before anyone started typing. So the tool should <strong>fill in what Hopewell knows, and
          leave people to check what's new.</strong></p>` },
      { id: "design", title: "Design thinking loop",
        body: `<p>Three rules guided each round:</p>
          <ul>
            <li><strong>Type it once.</strong> If it's been on a quotation before, offer it again.</li>
            <li><strong>Suggest, don't lock.</strong> Prices, terms and numbers fill themselves in, but people can change them. They know the
              job better than the tool does.</li>
            <li><strong>Keep the PDF as the file.</strong> The team already saves and sends PDFs. Drag one back in and it opens, ready
              to revise.</li>
          </ul>`,
        extra: `<table class="compare">
          <caption>What I learned, and what I changed</caption>
          <thead><tr><th scope="col">What I learned</th><th scope="col">What I changed</th></tr></thead>
          <tbody>
            <tr><td>People had to look up the last quotation number</td><td>The next number fills itself in, shared by everyone</td></tr>
            <tr><td>A revision is the same quotation, not a new one</td><td>It keeps its number and adds V2, with today's date</td></tr>
            <tr><td>One company can have several contacts</td><td>Pick a client, and the address and latest contact fill in</td></tr>
            <tr><td>Scope and remarks are similar on most projects</td><td>Save the wording as templates the whole team can use</td></tr>
            <tr><td>Laminate prices sat in a separate PDF</td><td>Choose the sheet, and its list price fills in</td></tr>
            <tr><td>Reopening a PDF brought back terms someone had deleted</td><td>Every term now returns exactly as it was sent</td></tr>
          </tbody></table>
          <p class="diagram-note">The screens below are from the real tool, with made-up clients and prices.</p>`,
        images: [img("hopewell-quotation-tool", 2, "png", "The form on the left updates the quotation on the right"), img("hopewell-quotation-tool", 3, "png", "Typing part of a name suggests saved clients"), img("hopewell-quotation-tool", 4, "png", "A revised quotation keeps its number and becomes V2"), img("hopewell-quotation-tool", 5, "png", "The return slip, for clients who only need one total")] },
      { id: "results", title: "Outcome",
        body: `<p><strong>The whole team can now make quotations in one tool, in one standard format.</strong> With the calculators, they say a tender of
          10 to 20 cubicles takes about an hour on average, down from a day or two. That's their own estimate.</p>`,
        extra: `<table class="compare">
          <caption>Making a quotation, before and after</caption>
          <thead><tr><th scope="col">Part of the job</th><th scope="col">Before</th><th scope="col">With the tool</th></tr></thead>
          <tbody>
            <tr><th scope="row">Format</th><td>Excel, Illustrator or Adobe Sign</td><td>One standard format for everyone</td></tr>
            <tr><th scope="row">Layout</th><td>Lined up by hand</td><td>Lines itself up as you type</td></tr>
            <tr><th scope="row">Quotation number</th><td>Check with other salespeople for the last one</td><td>The next number fills itself in</td></tr>
            <tr><th scope="row">Client details</th><td>Typed again each time</td><td>Pick a saved client, and the details fill in together</td></tr>
          </tbody></table>
          <div class="prose" style="margin-top: 2rem">
          <p><strong>What's next:</strong> send the total straight from the calculators, because people still type it in. After that,
              turn an accepted quotation into the factory order form, which staff fill in by hand today.</p>
          <p><strong>What I learned:</strong> I started from scratch, and found out some of what a quotation needs only after the first version. Next
          time I'd gather and study all the past cases first, so the structure is well organised before the first design.</p>
          </div>` }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    // LOCKED: this is only the public teaser. The case study itself is encrypted in
    // work/decathlon-membership/locked.json. See "Password-protected case study" in CONTENT-GUIDE.md.
    slug: "decathlon-membership",
    hidden: true, // off the home page, but its link still works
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
    hidden: true, // off the home page, but its link still works
    title: "Italian Tomato",
    seoTitle: "Italian Tomato: cake ordering UX case study",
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
    hidden: true, // off the home page, but its link still works
    title: "Kollabo",
    seoTitle: "Kollabo: restaurant website UX case study",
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
  }
];
