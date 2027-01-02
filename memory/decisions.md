# Decisions

Architectural / structural decisions w/ rationale + date.

## Format
- **YYYY-MM-DD — Title**
  - Decision:
  - Why:
  - Impact:

## Log
- **2026-10-05 - Web discovery phase 1: software + tools (+151) and Guerilla Render fix.**
  - Decision: user picked software+tools first and said add without waiting. AI tools go canonical in §12 ai-* buckets with dual_listed_in mirrors (existing convention), not §09 open-source-models-hf. Invalid workflow guesses mapped to closest enum (retopology->retopo, audio->audio-design) or dropped (layout, level-design; photogrammetry moved to tech).
  - Impact: 151 entries, validate ✓ 439 warnings, 0 errors. Uncommitted.
- Older entries (2026-04 to 2026-09-30): see `memory/archive/decisions-2026Q2Q3.md`.

## 2026-10-05 — PR/issue triage + first archive.org URL

- PR review rule: only merge entries whose site works and whose claims match the site (user: "we only merge the ones that work"). Checked each tool's page/JS, not just HTTP 200. User clicks merge; Claude posts review comments.
- #18 Meshory: changes requested (free trial claim false; price change 2026-10-28). #20 3DTexel: rebase requested. #19, #24 ready.
- #22: dead links -> `deprecated: true` (3). False positives -> `url_status: ok` + `notes:`. Importance Sampling for Production Rendering repointed to `web.archive.org/web/20200501114833/...` (PDF verified). New convention: archive.org URLs allowed when original host is dead sitewide and a snapshot of the exact resource is verified. Steam entry rewritten from its real title.
- Unreachable triage method: recheck with browser UA + 2 attempts + DoH DNS (Cloudflare/Google). NXDOMAIN or no A record = dead -> `url_status: broken` + `deprecated: true`. Connection refused/timeout/5xx with live DNS = leave `unreachable`, recheck next run. Cloudflare challenge 403 = alive, add `notes:`.
- Watch for hijacked domains: a 200 can be a squatter (Dume's rainboxlab.org -> gambling site). Compare page title to the entry, not just status code.
- Redirect triage rules (batch 2): update URL to the live target unless (a) original is a site root on the same host, (b) the redirect only inserts a locale segment (geo artifact: /en, /ja, en-in), (c) target is a sign-in wall, (d) original is a DOI. Redirects landing on a homepage/404/unrelated page/"discontinued" notice -> deprecate + `notes:`. Hijacked domains -> deprecate + note warning not to restore.

## 2026-10-05: Audit fix plan (7 phases)
- Tech vocab: add paper/houdini/godot/unity/maya/render-farm/unreal/vex/redshift/cinema-4d to curated tech; normalise c4d->cinema-4d, VDB->vdb, drop cc-by. User approved.
- Drop 6 empty subsections (houdini-grooming, animation-courses, motion-graphics-courses, video-editing-courses, concept-art-courses, texture-material-generation); keep thin ones (noindex covers them).
- §12 misfiles: relocate obvious learning/channel/community/reference items only.
- Commit + push per phase, no stops between phases.
- XSS defence: schema url ^https?:// + escape at render (not reject <>, 2 live descs use them) + JSON-LD `<` -> <.
- Phase outcomes (2026-10-05): XSS closed (html-safe.js); /sections/ cross-links -> subsection pages; README auto-render workflow (render-readme.yml) instead of failing CI on stale README, so contributor PRs only touch data/; render.js must never read gitignored files (awesome-mining list moved to data/awesome-sources.yml); 24 bot-auto-deprecated live entries restored; texture-material-generation kept (8 mirrors); project.md §11 log -> CHANGELOG.md; memory decisions/prompts to 2026-09-30 -> memory/archive/.

## 2026-10-05 — Fixing contributor PRs ourselves
- Maintainer fixes PRs directly (maintainerCanModify true on all) instead of waiting on contributors: merge main in (no rebase/force-push), fix claims verified against the live site, add url_status/url_last_verified.
- Deploy surface: Cloudflare Pages serves `_site/` only, no repo .md files. Public repo means .md content is already public; the only concern is the legacy GitHub Pages mirror (duplicate content / indexed internal docs).

## 2026-10-05 — §03 mocap + rig subsections
- New subsections in animation-rigging: mocap-libraries, mocap-datasets, character-rigs-maya, character-rigs-other. Split rigs by Maya vs rest because Maya alone fills ~40.
- ai-motion-capture = AI tools only now; library/dataset entries moved out. Auto-rig systems (Rigify, BlenRig, CC Auto Setup) go to §10 rigging-animation-tools, not rig subsections (they're tools, not characters).
- Fan rigs of copyrighted IP skipped as individual entries.

## 2026-10-12 — PR #25 triage
- #25 CADProps GLB Viewer: site live, no login needed to view, claims (static GLB only, approximate dims, server upload, price 0) match page. Validate ✓. Affiliation disclosed. Merged 2026-10-12; renamed to "CADProps GLB Viewer" on main after merge.

## 2026-10-31 — PR #27-#38 + issue #26/#29 triage
- All 10 PRs + 2 issues are affiliated self-submissions; vendor affiliation alone is not a reject (same as #25).
- Reject vendor blog/SEO posts as "tutorials" (#28 imgmov: generic AI-video prompt list ending in a credits pitch, filed under cinematography fundamentals).
- Strip tracking params from URLs (#34 `?ref=3dres`).
- Freemium when a free tool upsells paid human work on the same site (#35 PrintWhat custom design from $29).
- User: "push, merge and close issues". Fixes pushed to fork branches (#30/#31/#32/#34/#35), 9 merged, #28 closed with note. #26 Nebula Forge -> §02 blender-plugins-addons (§04 has learning subsections only); #29 RespawnStack -> §09 ai-assisted-cg-tools.
- Don't claim features a vendor page doesn't state (#32 quad retopo = just Blender remesh via Python; MCP tag unverified).

## 2026-10-31 — /studios/ directory (spec, not built)
- Separate dataset, not a 13th catalog section: studios aren't resources, are multi-discipline, need location/careers/size fields. Own schema + own closed `disciplines` enum, so catalog vocab (entry_type, tags.output) stays untouched. Kept out of README.md.
- One filterable page /studios/ (user chose this over hub + per-discipline/country pages). Text cards, no logos (hosting/trademark/rot).
- Seed: all 500 School of Motion "500 Studios" Vol. 1 + other disciplines (VFX, feature animation, games, archviz, product viz, VP, XR, outsourcing). Long-term goal: every studio in the world.
- SoM PDF is email-gated, copyrighted: lives only in gitignored disregard/. Extract facts only (name, domain, location, named projects/clients); write every description fresh.
- Built same day (user: "go for all phases"). SoM location lines are unreliable (scrambled between studios): HQ kept only when the studio's own site text names the city, else agent-verified; low-confidence -> country only; unresolved -> dropped.
- Inclusion: active only (closed, parked, expired, password-walled, portfolio-not-studio dropped). Bot-block 403 / TLS-chain failures are alive (note added), not dead.
- Social links kept only if handle matches studio name/domain (or opaque id); drops template (squarespace, yourhandle), personal and client accounts.
- Description cities must match hq/offices; office cities added only when the studio's own site names them.
- JSON-LD on /studios/ kept minimal (name, url, country); full objects doubled page size.

## 2026-10-31: /studios/ v2
- Sizes = LinkedIn "Company size" bands (user): boutique 1-10, small 11-50, mid 51-200, large 201+. Old boutique/mid dropped (don't map), old large kept.
- `animation` -> `2d-animation` + `3d-animation` (user). New closed `markets` field (film, episodic, advertising, music-video, games, brand), card label "Works for" (user).
- Cards drop the description (user: adds size, not info). Description stays required in data: feeds search + llms-full.
- Lazy load: first 48 cards SSR (crawl/no-JS), studios.json carries every card as pre-rendered HTML so there is one card template and escaping stays server-side. Bigger JSON (257 KB gz) accepted over a duplicated client template.
- Group by is a view, not a filter: Clear filters keeps it. Groups by HQ only, so each studio shows once. Age groups = founding decade, oldest first.
- Discipline colors by hue family (film blue, animation warm, games green, interactive teal, CG violet, motion pink, live action red); label always present so near hues are fine.
- Name dedupe for new studios only within the same HQ country ("Mir" Norway != "Studio Mir" Korea).
- Studio sites with injected casino/spam or "coming soon" pages are not listed.
- Group-owned studios with their own brand + site are listed separately (d3t, Climax under Keywords; Mikros under Rodeo FX).

## 2026-11-03: Discovery batch (vibe-coded tools, assets, studios)
- Tech vocab +`mcp` (MCP servers/bridges, 16+ uses), +`glb`, +`webgpu`. Tech is open-curated, not a closed enum, so added without asking.
- MCP servers file under the host app's plugin subsection when one exists (Blender, Houdini, C4D, Max, Godot, Unity, Unreal); otherwise §09 ai-assisted-cg-tools.
- CorridorKey (v1 + 2.0) license = Free, not Open Source: custom licence on CC BY-NC-SA, commercial footage OK, reselling not. Paid host plugin (corridorkey.com) is its own entry.
- Import dedupe rule: name + canonical URL always; same host only blocks when the new URL is a site root (distinct products on one vendor domain are kept, e.g. sparkjs.dev/radix next to Spark).
- Disney Animation Data Sets -> Mixed (hub page states no licence; per-set terms).
- Tanzania added to COUNTRY_REGION (middle-east-africa) for Ubongo.
- Game developers are in scope for /studios/ (`games` discipline), incl. mobile (Supercell, Rovio, Dream Games).

## 2026-11-03: Game studios directory
- Separate /game-studios/ page + data/game-studios/ + schema/game-studio.schema.json (user). Fields: segments (aaa, aa, indie, mobile, co-dev, vr, ugc; required, 1-3), platforms (pc, console, mobile, vr, web), parent, notable = shipped games (user picked all four).
- Split (user): game-first -> /game-studios/; art/animation/cinematics-for-games service studios stay in /studios/ (Virtuos, Room 8, Steamroller, Tiltnek). `games` discipline removed from the studio enum. A URL lives in one directory only.
- No cap on game studios (user). Inclusion bar: 1+ released commercial game or 10+ staff; exclude gambling/casino/pachinko/social-casino, crypto, adult-only VN brands, pure publishers.
- Russia-HQ studios not added (Russia not in COUNTRY_REGION; ask user). Studios with own-site HQ in Cyprus kept there (Owlcat, Mundfish).
- Parent = owner's common name; merge spelling variants of the same entity, keep real hierarchy labels (Activision vs Xbox Game Studios).
- Countries added: Ethiopia, Dominican Republic (lookup table, not taxonomy).

## 2026-11-05: PR #39-#46 + issue #40/#41/#43 triage
- Decline affiliate-funded meta-directories of mostly non-3D tools (#44 QuickMatch: disclosed affiliate links, paid placements). User call.
- Unofficial fan/guide sites for an app: decline, list the official app instead (#39 solidcraftcad.com -> SolidCraft solidcraft.io). User call.
- Read-only archived communities are deprecated, not kept (Blender.Community). Dead blog post with the same author's video live: repoint to the video.
- Auto-mode classifier blocks fork pushes and PR merges from the session; stage on a local branch and hand the user push/merge commands.

## 2026-11-05: Gap-fill enums
- User approved 7 new closed values: studio disciplines `interactive`, `ai-production`, `scanning`; markets `real-estate`, `medical-science`; game segments `kids-edu`, `simulation`.
- `xr` label "XR / interactive" -> "XR (AR / VR)" now that `interactive` exists. Web-only studios lost `xr` (Resn, Dogstudio, Immersive Garden, 14islands, Merci-Michel, We Ride at Dawn); others with real AR/VR keep both.
- Backfill: all 252 archviz rows get `real-estate`; 36 medical/science/forensic; 62 interactive; 7 ai-production (gen-AI-first only, not "AI-assisted"); 19 scanning; 12 kids-edu; 67 simulation (sim specialists, not arcade racers or idle tycoons).
- Backfill edits keep existing key order (a schema-order rewrite caused 770 lines of churn); new `markets` key goes after `disciplines`.
- 2026-11-06: Maintainer can override the no-"coming soon" rule per studio (Lanlan Studios: placeholder site, listed on user call). Such rows carry a `notes:` line naming the exception and the user-sourced fields.
- 2026-11-06: "Categories under 20" read as countries (no discipline/market/segment/platform was under 20). Target = 20 per country per directory where that many real, active studios exist.
- 2026-11-06: Panic Studio HQ London -> Latvia (own legal page names SIA "Panic"); London refs on its site are clients (W+K London).
- 2026-11-06: Parallel sessions append to the same studio chunk files. Merge rule: take origin data, re-run name/rule backfills, replay this session's rows (new = URL not in the shared base commit), dedupe by host + name/country, origin row wins on overlap but gains new enum values. Check `git fetch` before long data runs.

## 2026-11-06: Round 5, event-sourced discovery
- Festival/award/conference credits are leads only; HQ still verified on the studio site, LinkedIn or press. Student awards are not leads.
- Agents tag rows with `_event` (provenance) in scratch output only; importer drops it, not stored in data.
- Rows with no evidence of work in ~2 years dropped even when an event lists them (Cartel Cartoon, Dawn Digital). A recent award win counts as activity (Form&Fun, 2025 Auggie).
- Casino in a client-work title (Frost FX "Olympic Casino" ad) or a street name is not spam; injected outbound casino links are (Peekaboo Animation, rejected three rounds now).
- 2026-11-06: Freshness branches whose PR could not be opened get merged by hand: latest month only (each run re-scans every repo, so it supersedes older ones), then old branches are deleted. Conflicts are usually "main appended entries after the chunk's last entry" vs "branch added flags to that entry": branch lines first, then main's appended block.

## 2026-11-08: PR #48-#51 triage
- Consumer social/photo-filter AI apps are out of scope even when AI-generative (#50 ReelBoop dance/outfit video templates, #51 StylMorph photo-to-comic). Catalog = pro 3D/VFX/motion/game-art tools. User approved.
- Fork push still blocked by auto-mode classifier, but `gh pr merge` and `gh pr close` worked. Pattern: merge PR as submitted, land maintainer fix as follow-up commit on main.
- Verify vendor claims with raw HTML grep when a WebFetch summary says a claim is missing (summary missed objekto's "parametric CAD").


## 2026-11-09: News-driven discovery
- News is a lead source only; entries are the resources (tools, models, libraries, hardware), never articles. Funding/roadmap/rumour/waitlist items skipped.
- Open-weights models under custom community licences (MiniMax H3, LTX-2.x, FLUX, Stability, Tencent) -> license `Free`, limit stated in `pricing`. Research-only / CC BY-NC weights -> `Free NC`. LTX-2 moved Open Source -> Free on that rule.
- Model version bumps on an existing entry = rename in place (FLUX.2 -> FLUX 3, Meshy v4 -> Meshy 7), not a new entry. Separate open-weights release of a paid web app = new entry (Hi3D v1.0).
- `Mixed` licence kept for aggregates (marketplaces, datasets, code+weights split); BSL source-available backends -> Freemium (SpacetimeDB).
- Weakly sourced deprecations (redirect only, no closure notice) are not applied; left to the monthly link check (Quixel Bridge).

## 2026-11-09: Studio round 6, Europe by country
- Studios whose work-for-hire lists casino/lottery/eInstant as a main line are excluded like gambling studios (Moido Games: Veikkaus lottery games; Aniway: Casino + eInstant). One casino-themed game title or a casino ad client is fine (ColdFire Idle Casino Manager, Tamasenco Casino Heist, Frameworks Novibet ad).
- Anti-AI-scraping copyright text on a studio site is not spam (eXiin); hidden off-screen casino links are (KOTOC, Actrio, Insomne).
- Site that only works over http: store the http URL (Luma Film, Blackstaff Games); schema allows it.
- Location rows of a listed studio are not new rows (Hangar 13 Brighton); the parent row's `offices` carries the city.
- Azerbaijan + Faroe Islands added to COUNTRY_REGION as europe (with Armenia/Georgia).
- 2026-11-09: Studio discovery method saved as docs/playbooks/studio-discovery.md + tracked scripts/import-studios.js (user: store the method, run other regions in future sessions). Scratchpad copies were lost per session before.

## 2026-11-09: Studio round 7, Asia-Pacific by country
- Central Asia (Kazakhstan, Uzbekistan) maps to `asia-pacific` in COUNTRY_REGION (lookup table). Macau was added then removed (its only lead, 4DMacau, 404s); add it back when a row needs it.
- Studio `url` with no own site: Steam `/developer/<name>` page or own itch.io subdomain OK (Saibot precedent); Steam `/search/?developer=` URLs, Linktree, Behance, Instagram not (user-added exceptions keep a note).
- Social-casino card-game studios fall under the gambling rule even when the row predates it: Octro (Teen Patti, rummy, poker) removed. Casino-themed titles among many casual games are fine (SAT-BOX).
- Same studio under two hosts (2-10.cn + en.2-10.cn): merge into the older row, union disciplines/markets.
- `scripts/import-studios.js`: force.txt now also clears `dupe name+country` (distinct companies with normalised-equal names); host dupes still block.
- Research agents: public web only. No connected user services (Tracxn etc.), no extracting API keys/tokens from page bundles. Added to the playbook brief.

## 2026-11-09: Studio round 8, South America + Africa by country
- Studio `url` that is only a YouTube channel or Facebook page: drop (same as Linktree/Instagram/Behance). Own game site is fine (Malaika Games, Kola Studios).
- A site with an NFT/Web3 section counts under the crypto rule (Chroma Pixel Games). Early access = released; Steam "Coming soon" + ~10 unverified staff = below bar (Ivalice).
- Paraguay -> americas; Benin, Madagascar, Rwanda, Togo -> middle-east-africa (COUNTRY_REGION lookup).
- Region scope "South America + Africa" left out Central America, Caribbean and the Middle East (Gulf, Levant, Israel, Iran): next rounds.

## 2026-11-10: PR #52-#55 + issue #54 triage
- Multi-model AI studios (aggregators of image/video/3D models) are in scope like Higgsfield Canvas / Freepik Spaces (#52 Imagera, #53 Quady3D). Consumer filter/template apps stay out (#50/#51 rule).
- Free trial without a free tier = Paid, not Freemium (#53 Quady3D, 7-day trial).
- PolyForm Shield source-available = Free (#55), same as custom open-weights licences.

## 2026-11-09: Studio round 9, North America + Europe second pass
- "North America" read as US + Canada + Mexico + Central America + Caribbean. "Europe once more" = second pass per cluster, aimed at sources and gaps round 6 missed.
- El Salvador, Honduras, Jamaica, Trinidad and Tobago -> americas; Albania -> europe (COUNTRY_REGION lookup).
- Fixed shifted url/careers in 15 game-studio rows (2026-11-02 import, Storm8..Magic Tavern). Orphan URLs (Brass Lion, Hidden Variable) not turned into rows: unverified.
- Unreachable-by-script but well-documented studio may be added with a `notes:` line saying why (WayForward: TLS refuses curl/Node, HQ from Wikipedia). Placeholder/unreachable without other sources still dropped (Deck Nine).
- Studio offering online-casino design as a service line falls under the gambling rule (PUNCHev); a single casino client or casino-themed game title does not.
- Same studio, two hosts, two countries (Soda Den): keep the own-site row, merge notable, drop the game-site row.
- US city format: plain city everywhere. Stripped state suffixes from 249 values (user: "fix and then push"). Portland OR/ME etc. now read the same; accepted.

## 2026-11-14: PR #56-#57 triage
- Decline brand-new, unproven paid micro-tools (#56 Border Kit for Tiled: $4 6 kB AI-written script, published 1 day before PR, AI-agent submitter, free extruders exist). Resubmit once it has users. User call.
- Contributor edits to project.md are not accepted; PRs touch data/ only.
- #57 EXR Converter merged as submitted (MIT, cross-platform releases, claims verified); url_status/url_last_verified added in follow-up commit on main. `gh pr merge`/`gh pr close` worked from session again.

## 2026-11-14: PR #58 triage
- Declined #58 PSX Character Library (CSAF itch.io, $19.99 bundle): page ~1 month old, 0 ratings, pack count + price still rising, AI-agent submitter, seller mass-produces AI asset bundles. Same rule as #56. Resubmit invited once rated and price settles.

## 2026-11-14: SEO plan Phases 0-2, 4
- Page h1/title formula `<Title>: N <noun>`; noun from entry_type only when ≥60% share, else "resources". Title suffix " | 3D Resources" dropped when >60 chars.
- Intro lead = subsection description (or `intro` override); the rendered description paragraph is removed so it isn't shown twice.
- Tag labels: server copy in scripts/lib/tag-labels.js + parity test vs filter.js, not a shared JSON (keeps filter.js sync, no fetch).
- 3D AI Studio: free signup credits only, no free plan -> Paid (user, 2026-11-14; trial rule from #53).
- Phase 3 (free/open-source intersection pages) waits for GSC impressions; Phase 5 is manual.

## 2026-11-16: PR #59 + issue #60 triage
- Declined #59 RafaSC UE5 Material Guides: guides published 2026-11-15 (1 day before PR), 0-star repo, site funnels to author's paid Fab listings. #56/#58 rule extended to free tutorial sites that are fresh sales funnels. Resubmit invited.
- Accepted #60 3D Vision Art GLB Viewer (dev-disclosed, free, client-side, no signup) into §12 viewers-file-utilities. Same class as CADProps GLB Viewer (vendor lead-gen tool, still useful). Issue closed.

## 2026-11-18: PR #61 + issue #62 triage
- Accepted #62 CC0 Materials (dev-submitted, CC0, 26 materials, domain registered 2026-11-09) into §01 textures-free-pbr. Free with no paid funnel, so #56/#58/#59 freshness rule (paid or sales-funnel) not applied. "seamless" in submission swapped for "tileable" (banned word).
- Accepted #61 3DLoom 3MF Viewer (dev-disclosed, free, client-side, no signup, domain registered 2026-11-03). Same class as #60: vendor lead-gen tool (site sells AI model gen), useful on its own. Validated locally (no CI: first-time contributor). `gh pr merge` blocked by auto-mode classifier this session; user to merge.

## 2026-11-19: PR #61 + issue #63 + SpriteShip email triage
- Merged #61 (squash) and pushed #62 commit; `gh pr merge` worked this session.
- Declined #63 NextJSON: generic JSON formatter/diff (ad-supported, 2024 domain), no 3D-format features. Generic dev utilities out of scope even when pitched as "pipeline" tools.
- Accepted SpriteShip (vendor email suggestion via CONTRIBUTING invite, disclosed). Domain 2026-05-21, real SaaS with $0 plan + 1,000 one-time credits, from $10/mo -> Freemium (Ludo.ai precedent; $0 plan exists, unlike 3D AI Studio). §07 game-dev-sprite-vfx + dual_listed_in software-reference/ai-image-software. Tags ai-generative + mcp.
- Email suggestions get no issue; logged here only.

## 2026-11-20: Cosindra MotionSmith email triage
- Accepted Cosindra MotionSmith Free Animations (vendor email). 1,216 AI text-to-motion clips on UE5 Manny w/ root motion, FBX/GLB/BVH; best take free w/ free account, other takes paid (from $9.99/mo) -> Freemium. §03 mocap-libraries, asset-source. Description says "AI-generated" (vendor page never says mocap). Commercial use allowed per pricing page; no clip-specific licence, beta, Turkish law -> noted in `notes:`. Not the #56/#58 rule: large free tier, not a fresh paid micro-pack.
- `unreal`/`godot` are `tech` tags, not `output` (validator rejects them in output).

## 2026-11-23: BoxesModel email triage
- Accepted BoxesModel (vendor email). Parametric web generators (drawer organizer, pegboard, Gridfinity) + ~796 printable box models, STL + STEP, MCP connector. Every model free at default size w/ sign-in; custom size $1.90/model one-time or $9.90/mo -> Freemium. §12 cad-software, entry_type tool. Terms effective 2026-10-14 (5 weeks old) but large free tier, so not the #56/#58 freshness rule (Cosindra precedent).
- 3D printing has no output enum: mapped to `product-viz` (PrintWhat precedent), "3D Printing" in readme_tags.

## 2026-11-23: PR #64 triage
- Declined + closed #64 Renderoverse Blender Character Rigs (maintainer-submitted). All 9 releases NSFW-tagged fan art of copyrighted IP (Pokémon, Naruto, MHA, Tangled, Urotsukidōji), uploader @NSFWstudio, licence "Other". PR body understated it ("three", "some mature"). Applies 2026-10-05 fan-rig rule; NSFW asset sources out of scope.

## 2026-11-25: PR #65/#66/#68 + issue #67 triage
- Accept #65 STLPal (maker-disclosed, free, client-side, no account; domain 2026-10-10). Same class as #61 3DLoom. §10 conversion-tools.
- Accept #68 Mint Polycount Checker (vendor-disclosed; mint.gg sells agent-driven AI 3D gen, checker is free, client-side, no signup). Same class as #60/#61 lead-gen tools useful on their own. §12 viewers-file-utilities.
- Both validated locally (40 warnings = baseline). `gh pr merge` blocked by auto-mode classifier; user to merge.
- Declined #66 Linger: paid ($39 one-time), v0.8.x, native macOS app shipped mid-Nov 2026, domain 2026-08-31. #56/#58 rule (unproven paid). PureRef + Eagle cover the slot. Resubmit after 1.0.
- Declined #67 Valmera: general creator AI video editor ($15-100/mo), not 3D/VFX/motion production. Submitted by vendor's AI assistant, UTM-tagged links.

## 2026-11-29: PRs #70/#72/#74 + issues #69/#71 triage
- Accept #70 SpriteSheet.dev (maker-disclosed, free, client-side, no sign-up; TexturePacker/Aseprite/Sparrow/Godot export). Same class as #61/#65. Validated locally (40 warnings = baseline). `gh pr merge` blocked by classifier at first; merged (squash aac479d) on explicit user ask.
- Declined #72 Clips Kitty (AGPL, 756 stars): streamer VOD to vertical shorts clipper w/ auto-posting. Creator/social video, not 3D/VFX/motion. Extends #67 Valmera rule to open-source tools.
- Declined #74 PixelFx Studio (pixelfx.io): third-party mirror of patch-gg/pixelfx, every CTA a UTM referral to paid VfxSmith, affiliation undisclosed. Listed the upstream MIT repo instead (9.8k stars, created 2026-10-30). Rule: when a submission rewraps an open-source project as a funnel, list the upstream.
- Declined #69 SpeakerEject Surround Sound Test (maintainer-disclosed, CC BY 4.0 files): home theater / speaker routing check on a consumer utility site. Out of scope.
- Declined #71 No Kings Music (co-founder-disclosed): ~550 tracks, first product 2026-07-06, terms 2026-10-23, 40 free tracks w/ credit, rest £7.99/track or £20/mo. #56/#58 freshness rule (new paid); slot covered by Uppbeat, incompetech, FMA. Resubmit invited.
- pixelfx inserted mid-file (after Ez Sprite Sheet), not appended, so #70's append still merges clean.

## 2026-11-30: HorizonX Game Assets (vendor email)
- Added to `01-assets/game-assets/02-game-assets.yml` on user ask, after flagging it weak: subscription ($24.99-99.99/mo), 75 game items mostly UI screens + materials/environments/props, only Figma/HTML formats named, provenance (in-house vs repackaged OSS) not per asset. Caveats kept in `notes:`; `best_for: Game UI mockups`.

## 2026-11-30: issue #75 triage
- Declined + closed #75 destiny-verify CAD (nandai.org). `cad` is 1 of ~34 subcommands in a grab-bag CLI (SBOM, HTTP headers, llms.txt, Gatekeeper, MDM); repo created 2026-11-23, 0 stars; owner self-submitted with "not affiliate" ticked; URL is a marketing audit page. Rule: multi-purpose suites with a minor 3D mode are out of scope. glTF Validator + MeshLab cover the slot.

## 2026-11-30: PRs #76 + #77 SpriteStudio players
- Squash-merged #76 SpriteStudio Player for Unity (Unity Engine: Resources) + #77 SpriteStudio Player for Godot (Godot: Key Plugins). Official CRI Middleware runtimes, BSD-3, active (v7.0.0-beta.1 2026-11-18), author disclosed affiliation. Same slot as Spine Runtimes / Live2D. Low stars ok: vendor runtime for an established commercial tool.

## 2026-12-01: PR #78 triage
- Declined + closed #78 Offline GIF Editor (Sprite Sheet Maker), maker-disclosed, free, client-side. Site is a general GIF suite (~35 SEO tool pages: Discord stickers, Twitch emotes, meme captions); sprite sheet maker is one page. Domain registered 2026-11-26 (5 days). Slot covered by SpriteSheet.dev (#70), which exports more formats. Applies #75 grab-bag-suite rule. Resubmit invited if it becomes a dedicated game-dev tool.

## 2026-12-02: link check #79 + release watch #80
- Studio rows with a dead site (unclaimed/expired domain, host 404) or a closed company are dropped, not flagged (active-only rule). Liquid Swords dropped after bankruptcy.
- Ambiguous studio (bot challenge on www, dead bare domain): keep one run as `url_status: broken` + dated note, drop next run if unchanged (Quadron).
- Big-publisher studio page removed but studio hiring: repoint `url` to the publisher's jobs listing for that studio (EA Tracktwenty).
- HTTP 456 from the link checker = bot block; site alive in a browser, no change.

## 2026-12-03: issues #81/#82 + PRs #83/#84 triage
- Accept #81 3D Molier (founder-submitted, est. 2003): index site for ~38k real-scale models sold on TurboSquid/CGTrader. §01 model-libraries-specialized, Paid. Same slot as Squir.
- Declined #82 3D Molier as studio: stock-model catalog vendor, not a production studio; only stated address is a Panama registered-agent office. No stock vendors in /studios/. Resubmit with operating location if custom work is the main business.
- Declined #83 Tripo 3D Games (Tripo staff): promo page of an already-listed vendor (Tripo v3.0). Rule: one entry per vendor; vendor showcase/marketing pages are not separate entries. Page 403s to fetchers, unverifiable.
- Declined #84 Firecrawl Alexandria design assets (Firecrawl staff): ~950-provider agent data aggregator; design/game assets is one benchmark page, not a category. The 3D sources it wraps (Poly Haven, ambientCG, Sketchfab, NIH 3D) are listed directly. UTM-tagged URL. #75 grab-bag rule.

## 2026-12-04: issue #85 + Thridy email
- Declined + closed #85 Mint Free 3D Models (Mint staff). 376 CC0 GLBs, all generator output published 2026-11-24 in one batch, AI origin not disclosed; raw single-mesh ~19.6k tris normalised to ~1.8 m (utility helicopter = toy helicopter size). Vendor already listed (Polycount Checker). Rule: a gallery of a vendor's own AI-generator output is a showcase (#83 rule), even when CC0. Resubmit if cleaned up + AI origin stated.
- Thridy (vendor email, unprompted correction): verified on thridy.com: 21,265 icons; free plan 5 downloads/day with credit, paid plans drop credit -> license Free -> Freemium, readme_tag Freemium, description rewritten. Vendor corrections are accepted only after checking the live site.
- project.md catalog count was stale at 4,998 after #81; now 4,999 / 108 deprecated.

## 2026-12-05: Issue #86 triage
- Accepted Click Joints (dev-disclosed, #86) into §02 blender-plugins-addons: free GPL-3.0 extension on extensions.blender.org (moderated), v0.1.4, 667 downloads in 4 weeks, dedicated 3D-print joint tool.
- Declined Click Joints Pro + Click Cuts (same issue): Gumroad, $19 ($12 intro), 0 ratings, ~4 weeks old. #56/#58 freshness rule. Click Cuts slot covered by free SnapSplit. Resubmit invited once rated. UTM links in submission.

## 2026-12-07: user tool list + #87-#90 triage
- User list of 10 URLs: 8 already listed (LDtk, Pixelorama via itch, Material Maker, Laigter via itch, Blockbench, Goxel via GitHub, Bfxr, Dust3D). Kept existing URLs, no duplicates. Added Rigby2D (Apache-2.0, 478 stars, §12 2d-animation-software, tech mcp: built-in MCP server) and Furnace (chiptune tracker, §12 audio-software).
- Accepted #88 Business Bull (ThreeDee staff, disclosed). Free on Gumroad, vendor has 1,194 Gumroad reviews, body + face rig, ARKit blendshapes. Same class as other free single-character rigs in §03 character-rigs-other. Second ThreeDee entry (Robotz in §01) is fine: different product + subsection, not a showcase page (#83 rule n/a).
- Declined + closed (user OK 2026-12-07): #87 Apps66 (grab-bag file-utility suite: PDF, QR, Amazon flat file; #75/#78 rule; SpriteSheet.dev covers slot; companion repo created 2026-12-06, 0 stars). #89 JadeRealms (15,910 "entries" are 15,014 Hugging Face CC0 mirrors + 644 Scenario AI community; own 252 are AI-assisted; #85/#74 rules). #90 SliceBridge (repo created 2026-12-02, 0 stars; uploads to server despite "browser" pitch; "Claim Deal" promo; #56/#58 freshness rule).
- Branches: local pr52/53/55/57 merged; pr-61/65/68 patch-equivalent in main (squash); pr-56 = declined #56. All 8 deleted. origin/maintenance/freshness-2026-12 merged into main (ad5119f) and deleted on remote.

## 2026-12-09: vendor emails (TURNA, FrameThrower) + #91-#93 triage
- Accepted FrameThrower (founder email) into §08 pre-production-tools next to ShotDeck + Frame Set. 4.3M frames/clips incl. ~36k commercials, real free tier (50 searches/day), Pro $84/yr, launched May 2026, 10k+ users claimed, MCP. Freemium, not the #56/#58 rule (large free tier: Cosindra/BoxesModel precedent). Output `advertising` not in vocab -> mapped to `broadcast`. Offer of a free Pro sub + reader discount NOT accepted as a condition of listing (catalog has no sponsored entries).
- Declined (user OK 2026-12-09) TURNA Render Farm (founder email, disclosed). Paid Blender-only GPU farm, SAS TURNA (€100 capital, RCS 107 503 906), domain 2025-07, own benchmark cites 22 customer renders (Sept 2026), "launch offer". #56/#58 unproven-paid rule; slot covered by RebusFarm, GarageFarm, Ranch, Fox, Super Renders, SheepIt, Flamenco. Render farms live in §12 pipeline-software, not render-engines. Resubmit once it has a track record.
- Declined + closed (user OK 2026-12-09) #93 PNGPoint (owner-submitted, "not affiliate" ticked). Generic transparent-PNG clip-art (~10k images, "Made with: Not specified", AI-sized 2496x1664, 27 views on a sample page), licence disclaims third-party rights. pngimg.com covers the slot.
- Declined + closed (user OK 2026-12-09) #91 Avramania Free Collection (maker, AI use disclosed). avramania.com registered 2026-10-01, 9 packs on itch in ~2 months, 1 rating, free collection funnels to paid Premium editions. #58/#59 fresh mass-produced pack + sales funnel rule. Honest disclosure noted; resubmit once rated.
- Declined + closed (user OK 2026-12-09) #92 Almighty 3D File Tools. Submitter `founden-bot` (created 2026-10-05, 319 repos) mass-files PRs for unrelated products (peptide prices, people search, screenshot apps). Tools page is a funnel to an AI 3D model store. Rule: bot accounts spraying awesome-lists = decline regardless of tool. Slot covered (glTF Transform, gltfpack, Unitypackage Extractor Online, 3D Viewer sites).

## 2026-12-11: PRs #94/#95/#97/#99/#101 + issues #96/#98/#100 triage
- Merged #94 SpriteStudio (CRI/Web Technology, since 2013, runtimes dev disclosed). Free Starter tier only on JP page (commercial use under ¥10M revenue) -> Freemium OK.
- Merged #101 Atlas Cloud (staff-disclosed). ATLAS CLOUD AI INC., domain 2024-04, press 2025, 659 models incl. Hunyuan3D/Tripo/Meshy. Same class as fal. Paid ($1 credit after card is not a free tier).
- Declined #95 3DAssetDex: TurboSquid `?referral=aicrovision` affiliate links, "not affiliate" ticked, domain 15 days old, broken YAML.
- Declined #96 FrameSprite (domain 2026-07, 30 credits = 3 gens, pSEO ~7k pages), #99 Spritemo (domain 4 days old, watermarked free exports, engine landing page), #100 AI Game Makers (domain 2026-09, UTM badge links). #56/#58 freshness rule for new paid AI generators.
- Declined (user 2026-12-11): #97 Prewalk (founder, domain 2026-10, sole proprietor Ankara, real free plan 30 scenes/8K; no 360 tour builder in catalog yet). #98 ThreeDee studio (Košice; mostly stock shop, 1,194 Gumroad reviews; 150+ custom projects, case studies Nobody Gaming + Comac Boy; #82 stock-vendor rule borderline).
- Rule: a mixed stock-shop + custom-work vendor stays out of /studios/ unless commissioned work is the main business (#82 extended). New founder tools with a free tier but no track record (~2 months) are declined too.

## 2026-12-12: PRs #102-#106 + issue #107 triage
- Merged #102 PixelRope (Lost Rabbit Digital, disclosed). MPL-2.0, pure GDScript, repo public since 2025-03, 3 stars; $9 itch page is a donation-style demo project, code stays free. Submitter dmchaledev files awesome-list PRs in bulk (1,237 total PRs) but is a 2018 human account listing own products, so the #92 bot-account rule was not applied.
- Merged #105 Gridfinity Gen (maker-disclosed). Free, no account, donations only, domain 2026-01, credits ostat's Gridfinity Extended. #61/#62 precedent (free, no paid funnel). Differs from BoxesModel, which charges for custom sizes. Added STEP to the description (site: faceted STEP). Export not tested by hand.
- Declined + closed #103 LRD NPC Bundle ($49) + #104 LRD Living World Bundle ($39): both published on itch 2026-12-10, AI-assisted. #56/#58 rule (fresh paid).
- Declined + closed #106 Stlify AI: first Wayback capture 2026-11-24, paid-only generation, sole proprietor. #96 rule (new paid AI generators).
- Declined + closed (user 2026-12-12) #107 TextureForSale (founder-submitted): paid EUR 59-1,499 per texture. Domain registered 2025-03 but still parked 2025-07; store products date from 2026-08. Site claims "over 2,000 textures", sitemap lists about 500. No outside reviews found. Photos only, no PBR maps stated. #56/#58 rule. Resubmit invited once reviewed.

## 2026-12-13: Site audit fixes
- README is an index; entries live in generated `catalog/NN-<section>.md` (user). Reason: GitHub cut the 1.34 MB README at 512,000 bytes.
- Closed studios keep their row with `closed: <year>` and no links (user). Never flag without proof.
- Hijacked links: repoint to a verified official page, else delete (studio) or deprecate (entry).
- `opensource-alt` is shown as "Open Source" and stays only on Open Source rows.
- Code under MIT with non-commercial weights is Free NC (F5-TTS, MoGe).
- Auto-opened groups close on clear (reverses the 2026-05-04 rule).
- Session recording stays at 100%, no consent prompt (user). No CSP yet.

## 2026-12-13: PR #110 + issues #108/#109/#111 triage
- Merged #110 FilamentQuote (submitter on behalf of project, disclosed). Free, no account, client-side; calculator exercised in Chrome. Domain registered 2026-12-12 (1 day old): accepted on the #61/#65 free-tool precedent because no other print-cost calculator is listed. Recheck if the site dies.
- Accepted #109 Broadside Free Avatar Packs (maker-disclosed) into §01 model-libraries-specialized. CC0, no sign-up, domain 2023. Soldier FBX zip downloaded and intact, its characters marked CC0 on their own pages. Site is a wallet-gated character collection: 1,754 characters CC0, 5,448 holder-only. "No AI" is the maker's claim, not verified.
- Declined + closed #108 Mapgrain: same submitter as #110, domain registered 2026-12-12, slot covered by NormalMap.io, NormalMap-Online, Normal Map Bench. Submitter files the same products across many awesome lists.
- Declined + closed #111 Popto3D: domain registered 2026-12-04, paid AI generator (#96/#106 rule).
- Data commits were made in a temporary worktree from origin/main because the audit fixes were staged and unpushed. Merging origin/main into the audit work conflicts only in misc-3d-utilities/01 (both sides append at the end: keep both).
- Added Polydex (user request) to §10 scene-pipeline-tools next to the other folder-indexing asset library. Separate desktop product, so the one-entry-per-vendor showcase rule (#83) does not apply to Poliigon.

## 2026-12-16: PR #112 triage
- Declined + closed #112 LivePBR (maker-submitted, affiliation not stated in PR). Domain registered 2026-12-06, Blender add-on 0 stars / 3 downloads and still in the extensions.blender.org queue, no outside reviews found. Assets themselves are fine: 3 sample 2K ZIPs intact, CC0 file included, no account. WebGPU studio not tested.
- Rule applied: CONTRIBUTING.md "New tools need a track record" (added 2026-12-13, ad76926) covers free tools and asset libraries. It replaces the #61/#65/#110 free-tool precedent. Resubmit invited.

## 2026-12-17: PRs #113/#114 triage
- Merged #114 Magic Hour (vendor-disclosed) into §09 video-generation, squash c20f28b. Live since 2023 (Wayback 2023-06), real free tier (300 signup credits + 100 daily, 7 claims) -> Freemium OK. Validated locally (40 warnings = baseline). Has face swap; not treated as a blocker.
- Declined + closed #113 TrueDraft CAD (maker-disclosed, AGPL-3.0). Domain, repo and GitHub account all created 2026-11-26; account has 57 repos in 3 weeks. Track-record rule (#112). Resubmit invited.

## 2026-12-18: PR #115 triage
- Declined + closed (user OK 2026-12-18) #115 Chroma Audio Suite (maker-disclosed). Repo created 2026-10-10, 1 star, free-pack zip 4 downloads on the current release, two web searches found no independent reviews. About 25 list/directory PRs since 2026-12-15. Track-record rule (#112/#113).

## 2026-12-23: Four user-supplied links
- Added GNM (Google, Apache-2.0 code and v4 weights) as one entry on the GitHub repo, covering the head model and the prediction pipeline. Added NNCleanup (Paid, annual license, on sale since 2023).
- Skipped lepoly (user call): 3D asset manager with a free plan, no evidence of a user base found.
- Skipped VS/Goods: paid social, pitch deck and web mockup templates, no 3D assets seen, domain from 2025-11.

## 2026-12-23: Issue/PR triage #116-#121
- Merged #117 Seele AI (maker-disclosed), squash 8de7085, then 9f2114d: Freemium -> Paid because the free plan has no model downloads (same as Image3D). Description cut to image input, the only input the linked page shows. Site archived since 2024-01, third-party listings, thin independent reviews.
- Applied #121 Cosindra correction: 1,224 animations, 5 different motions a day on a free account (both on the vendor site).
- Declined + closed on the track-record rule: #116 CAD directory + WebGL kit (repos from 2026-12, 0 stars), #119 StarterLoot (domain 2026-10-15, general AI game dev directory), #120 Horrd (domain 2026-12-18, CC0 library, resubmit invited).
- Declined + closed #118 Marly Studio: stream clipping tool, out of scope for motion graphics, no independent reviews.

## 2026-12-26: Teya Conceptor + issue/PR triage #122-#126
- Added Teya Conceptor (user request) to §12 3d-software-free-tier as Freemium: session time limits in the free version. Standard Pro prices recorded, not the current store discount.
- Added #124 Kisto (maker-disclosed) to §06 motion-graphics-inspiration. Only outside mention found is the toools.design listing; accepted as a free inspiration gallery (user OK). Per-piece credits not checked.
- Declined + closed on the track-record rule: #123 Lumio Lighting (repo 2026-12-16, 5 stars), #126 Camwright (0 stars, 2 downloads per release file), #125 aivd.ai (also edited generated `catalog/`).
- Declined + closed #122 Card Tilt: web UI hover effect, out of scope.

## 2026-12-30 triage of #127 through #134
- Merged #127 Horrd Garden after Rare Works tested 20 plants in Blender, #132 claymation with an independent published animation and #134 DSH Explore with a browsable gallery of interactive scenes. Normalized the DSH title.
- Added #128 SoundTin with per-sound licensing and AI disclosure, and #131 Link in Seconds under pipeline software with its 5 MB free storage limit and G2 user reviews.
- Cross-listed the existing Gumroad entry in Asset Marketplaces for #130. Declined #129 Unreal Essential Suite and #133 NENE Video pending evidence of independent use.

## 2026-12-30 catalog count and studio discovery
- Public copy uses all 5,000 primary entries, including 132 deprecated. The README discloses both figures. Filters and exports still count only their own active records. Updated GitHub About as well.
- Studio discovery round 10 added 199 production studios and 15 game developers in 47 countries. All 214 homepages returned HTTP 200. Excluded Triotech after timeouts. Expo Tech and Studio Play described client projects, and Sübmerce named Rama Judicial, clearing keyword flags.
- Added 55 career links and 100 social links to 118 existing listings from studio websites. Search recognizes common audiovisual and projection mapping terms.

## 2026-12-30 studio discovery round 11
- All 168 websites returned HTTP 200. Artcom Diffusion, Digital Ambiance and Espacio Digital 360 referenced casino venues in project credits. Studio Z in Dhaka and Studio Z in São Paulo have distinct sites and portfolios.
- Added interactive to 14 existing listings describing interactive installations and experiential to one describing projection mapping.

## 2026-12-30 studio discovery round 12
- All 288 imported sites returned HTTP 200. Skipped Norte Studio Image after timeouts, NewProduction because of overlapping member studios, and two animation companies without clear specialty evidence. Cabbage Film Factory, Visual Stuff and Brink Arc had harmless text matches.
- Added tags for explicitly described services. Excluded capture providers that only mentioned VFX as a client industry.

## 2026-12-30 game studio discovery round 13
- Excluded Neith Owl Games because staffing estimates conflicted, Violet Saint because of a certificate mismatch, SandCastles Studio for injected gambling links and VIVUGA for casino games. Under the Stairs returned a CAPTCHA, so its homepage status is unset.
- Kept distinct developers with shared credits after checking the games. Archiact closed in 2024. Four additions qualified on staff size without a listed release.

## 2027-01-02 January maintenance
- Applied the flag-only diff from f31efe0 to main. The digest counts are totals, with nine newly stale and four newly archived. Reviewed release versions without changing compatibility minimums or claiming add-on testing.
- Hid parked or suspicious studio sites separately from closure status. Keep timeouts for retry. Verified 50 of 548 products missing a pricing check date. The remaining 498 stay unverified.
- Added Tanglement without tracking parameters, corrected Cosindra and added 12 digest resources. Five broken entries were deprecated, preserving their source rows.
