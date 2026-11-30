# Design References: South African / African NGO Websites and Contemporary South African Design Culture (for the Nobomi Foundation site)

Research date: 30 November 2026. Method: live homepages were inspected with Firecrawl's `branding` extractor, which reads computed CSS for font families, hex colours and button styles, together with a page-content query. Awwwards listings were scraped directly. Remaining gaps were filled with web search. Caveat: the branding extractor is automated. Some values are obvious misreads, such as an "h1: 16px" on several sites, and confidence scores ranged from 0.56 to 0.96, so treat hex values as close approximations. Firecrawl credits ran out partway through, and direct fetches to several hosts were blocked by the session network. Pages that could not be inspected are listed under Gaps.

## 1. Which South African / African NGOs and foundations in this space have strong websites? (URL, what works, fonts, colours, photography, donations, local language)

### Takeaway
Most South African NPO sites in this space run on generic stacks: WordPress with Elementor, Slider Revolution and the GiveWP plugin, Open Sans, Poppins, Inter or Roboto, pill buttons and an orange or red CTA. They feel interchangeable. The few with a distinctive voice (Ubuntu Pathways, Grassroot Soccer, The Lunchbox Fund, DGMT, and the Awwwards-recognised Higherlife Foundation and POWA builds) share four traits: a restrained palette, an unusual typeface, editorial portrait storytelling, and concrete transparency or impact numbers. Local-language use is almost always limited to programme names, hashtags or the word "Ubuntu". That leaves real room for Nobomi to use isiZulu and township vernacular more confidently.

### Cited Findings

**Ubuntu Pathways (Gqeberha), https://ubuntupathways.org (the strongest in-category reference)**
- Built on Squarespace. Heading font is **Pathfinder** and body font is **Work Sans**. Colours: primary terracotta **#B15D37**, deep green-black text and secondary **#192E30**, warm grey background **#EDEDEB**. Buttons have **0px border radius** (square), in terracotta with white text — [Ubuntu Pathways](https://www.ubuntupathways.org)
- Headline copy, in uppercase: "CRADLE TO CAREER", "A CHILD'S BIRTHPLACE SHOULDN'T DETERMINE HER FUTURE.", "POVERTY IS COMPLEX. BUT THE CYCLE IS BREAKABLE.", "We focus on lives TRANSFORMED, not lives TOUCHED" — [Ubuntu Pathways](https://www.ubuntupathways.org)
- Uses isiXhosa: "Umuntu ngumuntu ngabantu." Shows impact stats: 260 students, 100% of HIV-positive mothers give birth to HIV-negative babies, 570 job-skills candidates employed — [Ubuntu Pathways](https://www.ubuntupathways.org)
- Photography is named portraits of donors and participants (Vuvu, Kholisa, Oyanda and others) with italic sub-captions describing each donor's action, such as "Donated their wedding, United States" and "Ran marathons, South Africa". The CTAs are "GIVE NOW" and "Join us to transform lives". No NPO or PBO number and no privacy notice appear on the homepage — [Ubuntu Pathways](https://www.ubuntupathways.org)

**Grassroot Soccer (adolescent health, founded in Southern Africa), https://grassrootsoccer.org**
- Body font is **Barlow** and headings use **Barlow Semi Condensed** at very large sizes (around 130px). Colours: deep teal **#004242**, acid lime **#A9DC10**, and a lighter lime **#DEFA60** for text on teal. The buttons are distinctive: an **asymmetric border radius** (about 12px on two corners, 0 on the others), lime fill with teal text — [Grassroot Soccer](https://www.grassrootsoccer.org)
- Headline is "Global Impact Through The Beautiful Game". Stats are 25 million adolescents and 60+ countries. The page uses a soccer-ball SVG graphic and photos of young participants. The donation strip reads "Finish your donation to create an impact today" with a "Give Now" button — [Grassroot Soccer](https://www.grassrootsoccer.org)

**The Lunchbox Fund (school nutrition), https://www.thelunchboxfund.org**
- Built on Webflow, in **Gibson** throughout. Colours are orange **#E15F1E** and blue **#0082F3**, with 8px-radius buttons — [The Lunchbox Fund](https://www.thelunchboxfund.org)
- The page leads with a transparency statement: "100% of all donations and grants go directly to food, logistics and monitoring costs… core staff salaries… are funded by a Lunchbox Fund Trustee." It gives dated stats, for example 2,023 schools, 132,000 children, 24.6 million meals and **104 "Food Mamas"** in 2025. It also has a video hero with pause/play controls, an Instagram feed widget, and mentions POPIA and B-BBEE — [The Lunchbox Fund](https://www.thelunchboxfund.org)

**Afrika Tikkun (cradle-to-career, Johannesburg townships), https://afrikatikkun.org**
- Built with Tailwind and shadcn, in **Open Sans**. Colours: navy **#21365B**, red CTA **#C50220**, gold **#FBC750**, off-white background **#FEFDFA**. Buttons have a 6px radius and a soft shadow — [Afrika Tikkun](https://afrikatikkun.org)
- Programme brands use local languages: **Bambanani** (ECD), **Arekopaneng**, Uthando, and "Ignite". Photography includes "children in yellow hats gardening with adult volunteers", a volunteer playing soccer, and children holding crafts. The headline reads "Your support changes a child's whole story." The site states that "Section 18A tax certificates are issued for South African donations." No NPO number or POPIA notice is on the homepage — [Afrika Tikkun](https://afrikatikkun.org)

**Nelson Mandela Foundation, https://www.nelsonmandela.org**
- Headings use **Optima** (a humanist serif-sans) and body text uses **Open Sans**. Colours: muted gold **#C6A85F**, deep navy text **#13164B**, bronze button **#A47B52**, coral accent **#FF5835**. Inputs and buttons have a 10px radius. Language is set to en-ZA — [Nelson Mandela Foundation](https://www.nelsonmandela.org)
- The donation form sits inline on the homepage with a **Monthly / Once-off toggle**, **rand presets of R50, R100, R500 and R1 000**, an "Enter your own amount" field, an email field, and a Donate button. Pull quote: "Overcoming poverty is not a task of charity, it is an act of justice." The page uses "Rolihlahla" and "Madiba", and has sections titled "Making Good Trouble" and "Threads of Solidarity" — [Nelson Mandela Foundation](https://www.nelsonmandela.org)

**Nelson Mandela Children's Fund, https://www.nelsonmandelachildrensfund.com**
- Built on WordPress with Elementor, Slider Revolution and the GiveWP donation plugin. Headings use **Chelsea Market**, a playful script-like display face, and body text uses **Poppins**. Colours: yellow **#FEC709**, red **#FF0F00**, cyan **#40D9F1**. Buttons are red pills with a 30px radius — [NMCF](https://www.nelsonmandelachildrensfund.com)
- Uses isiZulu campaign hashtags: **#KhulumaMntwanaSikuzwe** and **#PhambiliNgePondo**. No donation provider details, NPO number or POPIA notice appear on the homepage — [NMCF](https://www.nelsonmandelachildrensfund.com)

**Gift of the Givers, https://giftofthegivers.org**
- Built on WordPress with Elementor, Slider Revolution and GiveWP. Typefaces are **Trade Gothic LT** (body) and **Trade Gothic No. 20** (headings). Colours: bottle green **#175937**, gold **#F7C343** / **#FFC300**. The gold button with green text has a heavy drop shadow — [Gift of the Givers](https://giftofthegivers.org)
- Payment logos are shown: **Payfast, Visa, PayGate, SiD Secure EFT**. It links to a **BackaBuddy "Team Gift"** peer-fundraising campaign and displays **"NPO 032-031, PBO 930018993"**. Stat blocks include R6 billion in aid, 47 countries, 33 years, and "over 25 000 stationery packs distributed per year" — [Gift of the Givers](https://giftofthegivers.org)

**Imbumba Foundation (includes the Caring4Girls period-dignity programme), https://imbumbafoundation.org**
- Built on WordPress with WooCommerce. Headings use **Abel** and body text uses **Roboto**. Orange **#F1731F** / **#F27421** with near-black **#111827** — [Imbumba Foundation](https://www.imbumbafoundation.org)
- The homepage shows full banking details: FNB, "The Imbumba Foundation Trust", account number, branch code 220130 and SWIFT FIRNZAJJ. It also offers a **GivenGain** online option and **SMS giving** ("SMS 'GIRLCHILD' to 42513 to pledge R30"). The headline is the proverb "If You Want to Go Fast, Go Alone. If You Want to Go Far, Go Together." Programmes are Caring4Girls, Vision 20/20, Trek4Mandela and disaster relief — [Imbumba Foundation](https://www.imbumbafoundation.org)

**Sonke Gender Justice (GBV prevention, engaging men and boys), https://genderjustice.org.za**
- Headings use **Oswald**, a condensed sans, and body text uses **Public Sans**. Orange **#F05623** / **#F47121**, with 30px-radius pill buttons. The site has a language selector that includes **Xhosa and Zulu** — [Sonke Gender Justice](https://genderjustice.org.za)
- Banner: "365 DAYS OF ACTIVISM AGAINST GENDER-BASED VIOLENCE". Programmes include **MenCare** (non-violent fatherhood) and **MenEngage Africa**. The site says Sonke does not provide counselling and points to external resources. It lists a whistleblower hotline (0800 333 059). No quick-exit feature was detected — [Sonke Gender Justice](https://genderjustice.org.za)

**DG Murray Trust (DGMT), https://dgmt.co.za**
- Set in **Rubik**. Colours: blue **#104D8C**, orange **#DE6428**, cream **#FFF9EA**. Buttons are square (0 radius) — [DGMT](https://dgmt.co.za)
- The homepage is campaign-led, a stack of bold advocacy banners such as "Let's close the food gap" and "Zero-rate the content of public benefit organisations". It uses a fuchsia **Möbius-strip illustration** motif and links to topic microsites (changesa., youth., read., changewaste.dgmt.co.za) — [DGMT](https://dgmt.co.za)

**Motsepe Foundation, https://www.motsepefoundation.org**
- Built with Tailwind, in **Inter**. Colours: deep green **#124F25**, green **#118341**, yellow **#F8EE06** — [Motsepe Foundation](https://motsepefoundation.org)
- A values section pairs each value with a portrait and quote. "Ubuntu" is paired with a Desmond Tutu quote. Faith is expressed through a **"National Day of Prayer"** interfaith feature. This is a precedent for presenting faith and Ubuntu openly on a foundation site — [Motsepe Foundation](https://motsepefoundation.org)

**Award-recognised African foundation and NGO builds (seen on Awwwards; live sites not inspected because credits ran out)**
- **Higherlife Foundation** (Zimbabwe, education and health) by **DashDigital**: Awwwards Honorable Mention on 24 March 2026, built with GSAP, React and Sanity. Listed colours are **#FFFFFF** and navy **#0D163C**. Tags: "Clean, Minimal, Storytelling, Social responsibility". URL https://higherlifefoundation.org/ — [Awwwards: Higherlife Foundation](https://www.awwwards.com/sites/higherlife-foundation)
- **POWA (People Opposing Women Abuse)**, a South African GBV NGO, by **SALT AND PEPPER + MakeReign**: Awwwards Nominee on 7 November 2026, built with Next.js, GSAP and React. Described as a "Donation website… While donating, users create their own version of the female symbol." Tags: Social responsibility, Animation, Gestures/Interaction. URL https://powa.snp.agency/ — [Awwwards: POWA](https://www.awwwards.com/sites/powa)

**Period dignity organisations (searched, not inspected)**
- Project Dignity is the NPO of Subz Pants and Pads, founded by Sue Barnes. It has distributed "over 100 000 packs of Subz washable, reusable sanitary pad packs" since 2010. Its sites are https://www.projectdignity.org.za and https://subzpads.co.za — [Subz story](https://subzpads.co.za/the-subz-story-2/); [Project Dignity About](https://www.projectdignity.org.za/about-us/)
- Dignity Dreams, founded by Sandra Miller, makes reusable sanitary towels. Older coverage lists credit card, EFT and SMS "DIGNITY" to 40287 (R20) as donation methods — [SAnews](https://www.sanews.gov.za/node/27583)

### Inferences
- **Copy collision to avoid:** Ubuntu Pathways' "A CHILD'S BIRTHPLACE SHOULDN'T DETERMINE HER FUTURE." is nearly the same idea as Nobomi's "their beginnings need not determine their destinations". Nobomi should keep its own wording, which is longer and built on a journey metaphor, and stage it differently so it doesn't read as derivative.
- **Orange fatigue:** Sonke, Imbumba, Lunchbox, DGMT and Afrika Tikkun all lead with an orange or red CTA. Green with gold (Gift of the Givers, Motsepe) reads as national or institutional. A palette outside both clusters would help Nobomi stand out.
- **What makes the good ones feel high-end:** square or deliberately asymmetric buttons rather than default pills (Ubuntu Pathways, Grassroot Soccer, DGMT); one characterful display face over a neutral body face; named, captioned portraits rather than stock "sad child" imagery; and dated, specific numbers (Lunchbox's "104 Food Mamas").
- **What makes the weak ones feel generic:** the WordPress stack of Elementor, Slider Revolution and GiveWP (NMCF, Gift of the Givers), auto-rotating hero sliders, Open Sans, Poppins or Roboto, and stock icon grids.
- **Programme naming as identity:** Afrika Tikkun (Bambanani, Arekopaneng), NMCF (#KhulumaMntwanaSikuzwe) and Imbumba (Caring4Girls) show that local-language programme names are the accepted way to carry language. Nobomi already has strong names (#AsambeSiyofunda, iziMbali Bloom Packs) and can make them typographic heroes.
- **GBV content:** neither Sonke nor POWA's listing showed a quick-exit control. A quick-exit button and a visible helpline on the anti-GBV mentoring page would be a sensible addition. This is common practice on GBV-support sites internationally, but no South African source confirming it was found here.

### Gaps
- SOS Children's Villages South Africa could not be inspected: www.soschildrensvillages.org.za failed DNS resolution, and the correct current domain wasn't confirmed.
- Not inspected: Soul City, Shoes for Africa, Mpho Foundation, Siyakhula, Thuthuzela (a government-led care-centre model with no standalone NGO site found), Dignity Dreams' current site, and Project Dignity's live site.
- Fonts and photography on the live Higherlife Foundation and POWA sites were not checked because Firecrawl credits were exhausted. Only the Awwwards metadata is cited.
- Photography colour grading couldn't be assessed by text extraction. Visual review of the sites is still needed.

## 2. Which South African / African studios and brands make award-level web work, and what visual language do they use?

### Takeaway
The current South African Awwwards scene is led by Cape Town's **Malvah** (Awwwards Studio of the Year 2025), **DashDigital**, **SALT AND PEPPER**, **Estrela Studio** and **BEYOND AGENCY**. Their award-level look is mostly international-minimal: black or white, Neue Haas Grotesk, GSAP scroll motion. South African specificity comes from content, language and cultural storytelling (Thebe Magugu, Joy From Africa, POWA, Coca-Cola Wozzaah) rather than surface "African" decoration.

### Cited Findings
- **Malvah** (Cape Town) was named **Awwwards Studio of the Year 2025**, reported as the first South African studio to win it — [LBB Online](https://lbbonline.com/news/Malvah-Studio-of-the-Year-2025-Awwwards)
- Malvah's own site is black (**#000000**) with light grey text (**#E6E6E6**) and **#C4CED3** accents. Type is **Neue Haas Grotesk Text Pro**, buttons have 0 radius, and the logo is a hand-drawn script wordmark. Its philosophy: "connect brands to people through culture and craft". It lists Site of the Day awards for Fold7, Rupert & Rothschild, M&C Saatchi Abel, Lightship and others from 2019 to 2023 — [Malvah Studio](https://www.malvah.co/studio)
- The Awwwards South Africa listing, inspected 30 November 2026, shows recent Malvah Site of the Day winners: White Desert (11 September 2026), Odd Ritual (11 April 2026), Estrela (9 January 2026), Seventeen (10 December 2025), Up&Up (13 October 2025), Robot (16 July 2025) and dhk Architects (24 June 2025). DashDigital won Site of the Day for Preymaker (14 November 2026), Tengile Malamala Collection (3 October 2026), Gavin Schneider Productions (4 March 2026) and Freshman (15 December 2025), plus an Honorable Mention for Goodman Gallery (21 May 2026). Estrela Studio won Site of the Day for Yucca Packaging (31 January 2026) and an Honorable Mention for PayJustNow (18 February 2026) — [Awwwards South Africa websites](https://www.awwwards.com/websites/South%20Africa/)
- **THEBE MAGUGU** (South African luxury fashion house) by **BEYOND AGENCY**: Awwwards Nominee on 21 November 2026, built on Shopify. Described as "An editorial digital flagship… bringing together cultural storytelling, contemporary design and a refined shopping experience." Tags: Fullscreen, Scrolling, Video, Gallery, Storytelling — [Awwwards: Thebe Magugu](https://www.awwwards.com/sites/thebe-magugu)
- **Joy From Africa** (a festive-season movement by the V&A Waterfront, Cape Town) by **SALT AND PEPPER + MakeReign**: Site of the Day and Developer Award on 21 June 2025. Listed colours are navy **#003056** and off-white **#FBFBF7**. Tags: Art & Illustration, Colorful, Illustration, Animation — [Awwwards: Joy From Africa](https://www.awwwards.com/sites/joy-from-africa)
- **Coca-Cola: Wozzaah** by **Monks**: Honorable Mention on 30 October 2024 — [Awwwards South Africa websites](https://www.awwwards.com/websites/South%20Africa/). It was an immersive "virtual radio station" web experience and Coca-Cola's first Africa-exclusive campaign. It launched in South Africa with amapiano DJ Uncle Waffles — [ADCN/One Club](https://www.oneclub.org/awards/adcn/-award/58995/wozzaah/). The name comes from an isiZulu phrase meaning "come here" — [Coca-Cola ZA](https://coca-cola.com/za/en/offerings/creations/wozzaah/about-us)
- **Peet Pienaar's BLE$$ identity** (South African payment network, 2026) is bright and colourful and deliberately departs from minimalist South African bank branding. Pienaar wanted it to "belong to the community it serves", drawing on how South Africans decorate cars, shops and market stalls, and on patterns from Indian Ocean trade history — [Dezeen](https://www.dezeen.com/2026/02/27/peet-pienaar-bless-identity-western-centric-financial-branding/)

### Inferences
- High-end South African web work combines a calm, confident grid (Malvah, DashDigital) with one strongly local layer: language (Wozzaah), community vernacular (BLE$$), cultural storytelling (Thebe Magugu) or interaction tied to the cause (POWA's female-symbol donation). Nobomi could pair a minimal, well-spaced editorial layout with one signature interaction. One idea: a donation that "laces" a school shoe or "blooms" an iziMbali flower, modelled on POWA's mechanic.
- SALT AND PEPPER (POWA, Joy From Africa) and DashDigital (Higherlife) are the most relevant South African studios for NGO work at award level.

### Gaps
- Not inspected because credits ran out or the network blocked them: MaXhosa (maxhosa.africa), Design Indaba, Loeries digital-craft winners, Studio Muti, King James, Joe Public, Grid Worldwide, AfrikaBurn, Nando's SA and Zulu Mecca. Their specific fonts and colours are not recorded here.
- Tubik and Flume were not found among South African Awwwards studios in the listing inspected. Tubik is generally known as a non-South African studio, but this was not verified here.

## 3. What design vocabulary from contemporary South African culture (township, amapiano, sneaker culture, pattern, photography) gives a specific sense of place without cliché?

### Takeaway
The authentic contemporary vocabulary comes from **township vernacular**: hand-painted shop signage, taxi and car decoration, kasi slang in copy, and a "journey" narrative (Bathu). Add to that **amapiano's full visual ecosystem** (fashion, hair, club culture) and **insider documentary-portrait photography** (#Kasigrams, Trevor Stuurman, Lebohang Kganye). The sources point away from "tribal" pattern and safari imagery and toward people, streets and self-representation.

### Cited Findings
- **Bathu** (sponsor of Nobomi's school-shoe campaign): meta tagline "Walk your Journey with Bathu Sneakers. **Born in the Township. Built for your journey.** … Proudly South African Shoes". Product lines use kasi language: "NDOFAYA — CHOOSE YOUR **ISTAYELA**", "#Thalala", "JOURNEY 3.0 — CHOOSE YOUR JOURNEY", and the "Journey Club" newsletter. The site runs on Shopify in **Inter**, with near-black **#1D1D1F** pill buttons (50px radius) — [Bathu](https://bathu.co.za)
- Bathu sells school shoes for **R350**, with proceeds going to the **Bathu Care Foundation**, which donates shoes to disadvantaged children — [Bathu school shoes](https://www.bathu.co.za/products/school-shoes). Bathu ran a Mandela Day school-shoe campaign with the Adopt-a-School Foundation, with about 50 000 pairs donated and a goal of one million over ten years — [Bolander Lifestyle](https://bolanderlifestyle.co.za/news/2022-06-26-miss-sa-top-10-champion-shoe-campaign); [Bizcommunity](https://www.bizcommunity.com/Article/196/498/230237.html)
- Amapiano has become a full visual ecosystem spanning fashion, hairstyles and club culture — [Spotify Newsroom: A Decade of Amapiano](https://newsroom.spotify.com/2024-06-13/from-beats-to-the-streets-to-the-catwalks-how-amapiano-enabled-a-lifestyle). Amapiano "is evolving and taking its visuals seriously" — [IOL](https://www.iol.co.za/entertainment/music/the-sound-of-the-youth-how-amapiano-is-evolving-and-taking-its-visuals-seriously-20d8182d-5c21-486b-b013-06b26c7a6393). Its innovations come from Black South African township culture — [Mixmag](https://mixmag.net/feature/amapiano-second-wave-black-south-africa-culture-innovation-townships)
- **#Kasigrams**: "looking at township life through our own lens", an insider and self-representational approach to township photography — [Sowetan](https://www.sowetanlive.co.za/s-mag/2018-04-26-kasigrams-looking-at-township-life-through-our-own-lens/)
- **Trevor Stuurman**'s work challenges global perceptions of African cultures through portraiture and visual storytelling. His exhibition "A Place Called Home" drew on his hometown, Kimberley — [CNN](https://amp.cnn.com/cnn/2024/03/27/style/trevor-stuurman-south-africa-photography-fashion-spc-intl). He cites Kwame Brathwaite and African vernacular photography as influences — [TimesLIVE](https://timeslive.co.za/lifestyle/2024-05-31-beauty-is-always-needed-in-the-world-trevor-stuurmans-new-african-archive)
- **Lebohang Kganye**, a Market Photo Workshop alumna, works with family-album and archival portraiture around identity and representation — [Mail & Guardian](https://mg.co.za/friday/2014-07-10-a-new-generation-of-image-shapers/). Young photographers such as Neo Sefatsa and Mlungisi Mlungwana combine documentary and portraiture to give "intimate" views of township life — [OkayAfrica](https://www.okayafrica.com/black-social-photography-south-africa)
- Andile Bhala's photo series **"Sunday People"** documents faith and church life. It is a direct reference for Nobomi's faith theme — [OkayAfrica](https://www.okayafrica.com/black-social-photography-south-africa)
- Peet Pienaar's BLE$$ draws on community decoration of cars, shops and market stalls rather than imported minimalism — [Dezeen](https://www.dezeen.com/2026/02/27/peet-pienaar-bless-identity-western-centric-financial-branding/)

### Inferences
- **Sense of place for Tsakane and Ekurhuleni:** hand-painted township shop signage (spaza, salon and tavern lettering), kombi-taxi lettering and route boards, sneaker-box and shoelace motifs (#AsambeSiyofunda × Bathu), and Rockville garden produce make a vocabulary rooted in the East Rand rather than "Africa" in general. An academic thesis on hand-painted promotional signage in **Katlehong**, also in Ekurhuleni, appeared among the search results (likely https://core.ac.uk/download/340493818.pdf, attribution not verified). It may be a useful primary reference.
- **Journey metaphor:** Bathu's "Born in the Township. Built for your journey." and Nobomi's "beginnings need not determine their destinations" both use the journey idea. A walking or path motif (footprints, a road line, shoelace curves) could tie the sponsor and the brand together naturally.
- **Photography direction:** use named portraits shot from inside the community, in the #Kasigrams and Stuurman mode, with dignity, colour and agency. Avoid deficit imagery. Caption with first names and roles, as Ubuntu Pathways does. A "Sunday People"-style frame can carry faith without heavy religious iconography.
- **Language (general knowledge, verify with the client):** "Asambe siyofunda" is isiZulu, roughly "let's go and learn", and "iziMbali" means "flowers". Using these as large typographic moments with small English glosses follows Wozzaah's isiZulu-first naming.
- **Amapiano energy:** this suits motion and colour accents (log-drum-like rhythmic stagger animations, saturated accent colours on dark grounds) more than the main identity, since the audience includes donors and the founder's parliamentary profile.

### Gaps
- No sources directly catalogue amapiano record-cover or poster designers. The identity details of amapiano labels and flyer designers were not found.
- No source on Andile Buka's style was found.
- MaXhosa's site (isiXhosa beadwork-derived knit patterns) was not inspected, so no fonts or colours are recorded. It would be the key reference for using heritage pattern without cliché.

## 4. Which typefaces by African and South African type designers suit the brand and are available as web fonts? (licensing and where to load them)

### Takeaway
The strongest options are on **Google Fonts**, the result of its Africa type project (started 2023). They are **Ojuju** (Nigeria, afro-grotesque variable sans), **Madimi One** (Zimbabwe, rounded sans inspired by Southern African symbols), **Sankofa Display** (Batsirai Madzonga, which references Zulu beadwork), **Danfo** and **Tac One** (Afrotype, Lagos), **Agbalumo**, and **Ga Maamli**. No confirmed open-source web font by a South African designer with verified isiZulu coverage was found.

### Cited Findings
- **Ojuju** by Chisaokwu Joboson (Nigeria) was published on Google Fonts in February 2024. It is an "afro-grotesque" **variable** sans inspired by African masquerades and 1970s African movie-poster lettering. Press coverage calls it the second "African-essence" typeface on Google Fonts, after **Agbalumo** — [Google Fonts: Ojuju](https://fonts.google.com/specimen/Ojuju/about); [The Creatives Note](https://thecreativesnote.substack.com/p/google-fonts-adds-ojuju-and-madimi-typefaces)
- **Madimi One** by Taurai Valerie Mtake (Zimbabwe) is a rounded sans that mixes geometric and organic forms. It is inspired by "the gentle curved geometry of certain Southern Afrikan graphic symbols", and a third-party listing gives its licence as SIL OFL — [Madimi One site](https://tavatake.github.io/madimi-website); [Fontsource](https://fontsource.org/fonts/madimi-one/about); [Serbyte](https://www.serbyte.net/fonts/madimi-one)
- **Sankofa Display** by Batsirai Madzonga was commissioned under Google's initiative for African designers. It draws on African clay pots, the Zimbabwe bird, and **Zulu beadwork and art** in straight-line geometric forms. One directory places the designer in Cape Town, and the licence is listed as OFL — [Fontsource](https://fontsource.org/fonts/sankofa-display/about); [Serbyte: Batsirai Madzonga](https://www.serbyte.net/fonts/designers/batsiraimadzonga)
- **Danfo** by Afrotype (Seyi Olusanya, Lagos) was added to Google Fonts in May 2024. It is a Tuscan-style display based on Lagos danfo-bus vinyl lettering, with a variable **ELSH axis**. It covers the Google sub-Saharan African character set and supports more than 900 languages. Source is on GitHub. Afrotype also made **Tac One**, a bold sans based on the Festac '77 wordmark — [GitHub Afrotype/danfo](https://github.com/Afrotype/danfo); [The Creatives Note](https://thecreativesnote.substack.com/p/google-fonts-adds-danfo-a-font-by-lagos-afrotype); [BellaNaija](https://www.bellanaija.com/2024/05/seyi-olusanya-danfo-typeface/)
- **Agbalumo** by Raphael Alẹ́gbẹ́lẹ́yẹ̀ and Eben Sorkin is a single-weight face "designed to represent and capture the beauty of African languages" — [Google Fonts: Agbalumo](https://fonts.google.com/specimen/Agbalumo/about)
- **Ga Maamli** on Google Fonts is inspired by handwritten posters in Accra — [The Creatives Note](https://thecreativesnote.substack.com/p/google-fonts-adds-ga-maamli-accra-inspired-font?open=false)
- **Questrial** was expanded by Google with an "African Latin" glyph set, with Denis Moyogo Jacquerye consulting on African orthographies — [Google Design](https://design.google/library/meet-questrial-African-languages-font)
- Google's Africa type project began in 2023 to support African designers — [The Creatives Note](https://thecreativesnote.substack.com/p/google-fonts-adds-danfo-a-font-by-lagos-afrotype). **TypeAfrik** is a Nigerian-founded community for African type designers — [The Creatives Note](https://thecreativesnote.substack.com/p/nigerian-type-designer-launches-typeafrik)
- Type in use on the reference sites: Pathfinder with Work Sans (Ubuntu Pathways), Barlow with Barlow Semi Condensed (Grassroot Soccer), Gibson (Lunchbox Fund), Optima with Open Sans (Nelson Mandela Foundation), Oswald with Public Sans (Sonke), Neue Haas Grotesk (Malvah) — see the Section 1 and 2 citations.

### Inferences
- **Suggested pairings (all free on Google Fonts and self-hostable):**
  - *Ojuju* for display headlines. It is African-designed, variable and confident, which suits "township pride". Pair it with a neutral humanist sans such as Work Sans or Questrial (which has African Latin) for body text.
  - *Madimi One* as a warm secondary face for the iziMbali Bloom Packs and children's programme moments. Its Southern African symbol geometry is relevant to the region without being a pattern cliché.
  - *Sankofa Display* only in small doses, such as numerals or one campaign wordmark. Its Zulu-beadwork references are locally relevant, but used heavily it could slide toward the "tribal pattern" look the brief wants to avoid.
  - *Danfo* is a beautiful transit-signage face, but it is distinctly Lagos. For a Tsakane brand, a taxi or kombi-signage feel is better drawn from local reference or custom lettering than taken from Danfo.
- **Language coverage (general knowledge, verify):** isiZulu and isiXhosa use the basic Latin alphabet, so most fonts render them. Tshivenda, Sepedi and some Setswana and Sesotho spellings need extra diacritics, so check glyph coverage if multilingual copy is planned.
- **Licensing:** Google Fonts distributes its catalogue under open licences, mostly SIL OFL, which allows self-hosting with `font-display: swap`. Confirm each font's licence on its specimen "About/License" tab. The OFL claims above come partly from third-party listings.

### Gaps
- No confirmed open-source web font by a South African designer was found. A Cape Town designer, Sipesihle Bobani, reportedly drew a display sans called "Nizinga" (2017), but this could not be verified because luc.devroye.org was blocked.
- Fontshare was not checked for African designers.
- Saki Mafundikwa's Afrikan Alphabets is a book and research project, not a web font, and was not researched further. "Mutoto" and "Kaha" typefaces were not found.

## 5. What payment and donation conventions should a South African NPO site follow? (PayFast, Yoco, SnapScan, EFT, Section 18A, POPIA, NPO number)

### Takeaway
The South African norm is a mixed payment menu. It combines PayFast (card, Instant EFT, and SnapScan or Zapper through the gateway), visible EFT banking details, optional SMS or crowdfunding (BackaBuddy, GivenGain), and an inline Once-off/Monthly form with rand presets. Legally, the **NPO number must appear on all documents** (NPO Act s16(3)). **Section 18A** receipts may be offered only if SARS has approved the organisation, and they must contain prescribed fields. A **POPIA section 18 privacy notice** is expected wherever forms collect personal information.

### Cited Findings
- **NPO number display:** "a registered non-profit organisation must reflect its registered status and registration number on all of its documents" (Non-Profit Organisations Act 71 of 1997, s16(3)) — [Acts Online s16](https://www.acts.co.za/non_profit_org/16_effect_of_registration). Gift of the Givers shows "NPO 032-031, PBO 930018993" sitewide — [Gift of the Givers](https://giftofthegivers.org)
- **Section 18A eligibility:** only organisations approved by the SARS Commissioner can issue s18A receipts, and only for approved public benefit activities — [SARS: Application for Section 18A](https://www.sars.gov.za/businesses-and-employers/tax-exempt-institutions/application-for-section-18a/); [SARS IT17 guide](https://www.sars.gov.za/legal-pub-guide-it17-basic-guide-to-section-18a-approval)
- **Section 18A receipt content:** the PBO's s18A reference number, the date received, the organisation's name and address, the donor's name and address, the amount or nature of the donation, and a certification that it is issued for s18A purposes and that the donation will be used exclusively for the PBO's objects. SARS does not supply templates, and a deduction is disallowed if fields are missing — [SARS s18A education presentation](https://www.sars.gov.za/s18a-education-presentation-final-003-002); [BDO](https://bdo.co.za/en-za/insights/2023/tax/more-information-to-be-included-on-section-18a-receipts)
- Additional fields were added by a SARS public notice in February 2023. A **19 June 2026 SARS draft notice** proposes further fields, including the entity's income tax reference number — [SARS 2026 draft notice](https://www.sars.gov.za/legal-lprep-draft-2026-27-draft-notice-ito-informaton-to-be-contained-in-certificate-purpose-of-ss-18a2b-and-2c-of-income-tax-act-19-june-2026/); [Cliffe Dekker Hofmeyr](https://www.cliffedekkerhofmeyr.com/en/news/publications/2022/Practice/Tax/tax-and-exchange-control-alert-1-december-2022-public-benefit-organisations-proposed-new-requirements-for-section-18A-receipts.html). Organisations with mixed activities need an **audit certificate** (SARS Interpretation Note 112) — [SARS IN112](https://www.sars.gov.za/legal-intr-in-112-section-18a-audit-certificate)
- **PayFast** offers online and card-machine donation tools, and Section 18A-approved PBOs can let qualifying donors receive tax certificates — [PayFast blog](https://payfast.io/blog/6-fundraising-ideas-for-south-african-charities-and-how-to-make-donating-easier/). **SnapScan** is available as a method through PayFast and in WordPress donation-plugin integrations — [WP Charitable PayFast](https://www.wpcharitable.com/hi/integrations/payfast/)
- **Scan-to-pay** options (SnapScan, Zapper, Capitec) are recommended on NPO donation pages, with QR codes taking donors to the payment portal — [Netcash](https://netcash.co.za/blog/december-january-donations-how-npos-can-boost-giving-with-the-right-payment-mix/)
- **BackaBuddy** is South African donation crowdfunding. It claims only gateway fees for non-profits (PayPal, SnapScan, Instant EFT, card). This is vendor-sourced, so treat it with caution — [#NonProfit](https://hashtagnonprofit.org/features-and-resources/fundraising-advice/backabuddy-redefines-online-giving-introduces-0-platform-fees-for-non-profits-in-south-africa). Gift of the Givers runs a BackaBuddy "Team Gift" page — [Gift of the Givers](https://giftofthegivers.org)
- **Observed patterns:**
  - Inline Monthly/Once-off form with R50, R100, R500 and R1 000 presets — [Nelson Mandela Foundation](https://www.nelsonmandela.org)
  - Full FNB banking details on the homepage, plus a GivenGain link and an SMS shortcode (R30) — [Imbumba](https://www.imbumbafoundation.org)
  - Payfast, Visa, PayGate and SiD Secure EFT trust logos — [Gift of the Givers](https://giftofthegivers.org)
  - "Section 18A tax certificates are issued for South African donations" — [Afrika Tikkun](https://afrikatikkun.org)
  - A 100% pass-through transparency statement — [Lunchbox Fund](https://www.thelunchboxfund.org)
- **POPIA s18:** if a site collects personal information through forms, accounts or identifying analytics, it must notify data subjects of the s18(1) items. Practical guidance is to put a clearly labelled **"Privacy Notice"** link in the footer and relevant information on the forms themselves — [Juta POPIA training](https://cms.juta.co.za/documents/114/Issue_no_57_POPIA_Awareness_Training_Level_5_1.pdf); [CMS](https://cms.law/en/zaf/publication/how-disclosure-requirements-empower-south-african-data-subjects). The Information Regulator's own s18(1) privacy notice is a model — [Information Regulator Privacy Notice](https://inforegulator.org.za/privacy-notice/)

### Inferences
- **Recommended donate module for Nobomi:**
  1. A Once-off/Monthly toggle with rand presets tied to tangible items. For example, **R350 = one pair of Bathu school shoes**, since that is Bathu's retail school-shoe price, plus Bloom Pack and winter-drive equivalents.
  2. A PayFast checkout, which covers card, Instant EFT and SnapScan.
  3. A SnapScan or Zapper QR for in-person events.
  4. A "Bank details (EFT)" card with copy-to-clipboard and a reference format.
  5. An optional BackaBuddy peer-fundraising link.
  6. A Section 18A line ("Request a Section 18A certificate") **only if** Nobomi holds SARS s18A approval.
  7. A request form that captures the donor name and address, which s18A receipts require.
- **Footer essentials:** "NPO 311-590" (and PBO and s18A numbers if issued), a "Privacy Notice" link, physical and contact details, and a short POPIA consent line on every form. The NMF, Ubuntu Pathways and NMCF homepages all lack visible NPO numbers and privacy notices, so Nobomi meeting these basics would add trust.

### Gaps
- Whether Nobomi (NPO 311-590) holds PBO status or Section 18A approval is unknown, and must be confirmed with the client before any tax-certificate language is used.
- Yoco's donation or payment-link product was not researched.
- GivenGain's current fee structure and s18A handling were not found.
- The full current s18(1) POPIA checklist and the final (not draft) 2026 SARS receipt-field notice were not confirmed. Check the SARS and Information Regulator primary documents before launch.
- No source confirmed the hashtag #AsambeSiyofunda. Coverage found only Bathu's school-shoe work with Adopt-a-School and the Bathu Care Foundation.
