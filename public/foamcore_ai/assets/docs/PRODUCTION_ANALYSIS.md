# CYGNE-DRAFT (V3.1) — Full Production Analysis & DFM Report

**Program:** KUMIKO-TRUSS Student Induction Desk Lamp (`v3.1-PROD` — Positively-Located Mortise-and-Tenon Revision)  
**Hybrid Architecture:** Concept F (`CYGNE`) Kerf-Bent Monolith Support + Concept E (`KUMIKO-FOLD`) Clean Origami Drafting Hood + Positive Through-Tenon & Split-Pin Locators  
**Authoritative Verification Data:** [verification_report.json](file:///Users/setanta/Documents/Projects/OpenVis/KumikoTruss/05_induction_foamcore_lamp/v3_cygne_draft/verification_report.json)  
**1:1 Printable Cutting Plan:** [CYGNE_DRAFT_Cutting_Plan_A4_1to1.pdf](file:///Users/setanta/Documents/Projects/OpenVis/KumikoTruss/05_induction_foamcore_lamp/v3_cygne_draft/templates/CYGNE_DRAFT_Cutting_Plan_A4_1to1.pdf)  
**Illustrated Assembly Plan:** [CYGNE_DRAFT_Assembly_Plan.pdf](file:///Users/setanta/Documents/Projects/OpenVis/KumikoTruss/05_induction_foamcore_lamp/v3_cygne_draft/assembly/CYGNE_DRAFT_Assembly_Plan.pdf)

---

## 1. Executive Summary & Design Synthesis (V3.1 DFM Upgrade)

`CYGNE-DRAFT (V3.1)` fuses the sculptural kerf-bent support of **Concept F (`CYGNE`)** with the clean rabbeted drafting hood of **Concept E (`KUMIKO-FOLD`)**, upgraded with **100% positive mechanical mortise-and-tenon locators and brass split-pin locks** so zero critical joints rely on freehand eyeballing or glue-only peel strength:

1. **Positively-Located Arch-to-Base Anchor (`K1 → F1 → B1`):**
   - **Twin Flush Spine Tenons (`K1 → F1`):** Two integral `8.0 × 3.0 mm` tenons on `K1`'s straight rising spine plug into matching centerline mortise slots in `F1` (`282.7 × 32 mm`), locking the keel dead-center along the ribbon while bonding.
   - **Twin Base Through-Tenons (`K1 → F1 → B1`):** Two integral `6.0 × 12.0 mm` downward through-tenons on `K1`'s foot pierce straight through matching slots in `F1`'s `20 mm` flat base anchor AND Base Top Plate `B1`, protruding `6.0 mm` beneath `B1` into the `15 mm` pill cavity.
   - **4-Pin Base Mechanical Lock:** Two hidden `19 mm` brass split pins (`J_TAB1`, `J_TAB2`) cross-pin `K1`'s protruding tenons horizontally beneath `B1` (traditional Japanese pinned through-tenon), while two visible satin brass split pins (`J_FOOT_L`, `J_FOOT_R`) clamp `F1`'s `32 mm` anchor wings down through `B1` before sealing `B2` + `B_WRAP1/2`.
2. **Positively-Located Clevis Ears into Rabbeted Crown (`E1/E2 → H1 → H2`):**
   - **Exact `60 × 30 mm` Rabbeted U-Wrap (`H1`):** `9 mm` rear wall + `3 mm` peeled rabbet + `36 mm` roof + `3 mm` peeled rabbet + `9 mm` front wall folds into zero-exposed-foam 90° corners (`36 × 30 × 12 mm` outer crown).
   - **Mortise-and-Tenon Clevis Ears (`E1`, `E2`):** Each ear carries an integral `6.5 × 6.0 mm` forward locator tenon that passes through two precision `6.0 × 3.0 mm` vertical mortise slots in `H1`'s rear wall (spaced exactly `3.0 mm` apart!) and **stops flush against the rear edge of `H2` (`23 × 23 mm`, `45°` LED grip plate)** inside the crown — self-spacing, self-squaring, and zero scrap spacer required.
   - **Single-Pin Central Wrist (`J_WRIST`):** `1×` `19 mm` brass split pin + `2×` paper washers (`W1`, `W2`) clamp `E1 + K1 + E2` (`9.0 mm` double-shear clevis) with **`6.78×`** holding safety factor.
   - **Open-Sky Tactile Switch Access & Exact Origami Canopy (`SH1`):** Knurled `Ø11.0 × 15.0 mm` micro LED cap rises `4.5 mm` proud (`36.2 mm` clear of arch tip), encircled by the `0.000 mm`-seam-error 11-panel drafting hood.

---

## 2. Verified Engineering & Kinematic Metrics

All 8 automated geometry, fit, stability, and ergonomics checks pass in [build_cygne_draft.py](file:///Users/setanta/Documents/Projects/OpenVis/KumikoTruss/05_induction_foamcore_lamp/v3_cygne_draft/build_cygne_draft.py):

| Parameter | Verified Value | Requirement / Spec | Status |
| :--- | :---: | :---: | :---: |
| **Overall Lamp Height** | `201.9 mm` | `180–220 mm` desk scale | PASS |
| **Desk Clearance Under Visor Lip** | `151.4 mm` | `≥ 135 mm` task cone clearance | PASS |
| **Open-Sky LED Clearance to Arch Tip** | `36.2 mm` | `≥ 20 mm` pinch-twist finger clearance | PASS |
| **Arch Ribbon Unfolded Length (`F1`)** | `282.71 mm` | `≤ 284 mm` (fits A4 `297 mm` width) | PASS |
| **Canopy Flat Net Bounding Box (`SH1`)** | `127.88 × 145.59 mm` | Fits A4 landscape (`297 × 210 mm`) | PASS |
| **Canopy Seam Development Error** | `0.000 mm` | `≤ 0.25 mm` exact developability | PASS |
| **Lamp Mass (Unweighted / Weighted)** | `29.48 g` / `54.48 g` | Includes `5` brass pins + `25.0 g` hidden ballast | PASS |
| **Front Tipping Factor of Safety (Weighted)** | **`126.61×`** | `≥ 4.0×` (unweighted: `54.91×`) | PASS |
| **Rear Tipping Factor of Safety (Weighted)** | **`99.0×`** | `≥ 4.0×` | PASS |
| **Wrist Holding Factor of Safety (`J_WRIST`)** | **`6.78×`** | `2.66 N·mm` static torque vs `18.0 N·mm` capacity | PASS |
| **A4 Material Utilization (Foam / Paper)** | **`63.3%`** / **`17.2%`** | All 10 slotted foam parts fit `1× A4` | PASS |

---

## 3. Material Utilization, Sheet Nesting & Stock Yield

### 3.1 Per-Student Sheet Nesting
| Sheet | Stock Material | Dimensions | Parts Nested | Net Area Used | Utilization | Cut Method |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **Sheet 1** | `3.0 mm` Acid-Free White Foam Core | `297 × 210 mm` (`A4`) | **10 parts** (`F1, K1, B1, B2, B_WRAP1, B_WRAP2, H1, H2, E1, E2`) | `39,297 mm²` | **`63.0%`** | `100%` 90° straight knife cuts + `30` arch kerfs + `58` base-wrap kerfs + `2` peeled rabbets |
| **Sheet 2** | `160 gsm` Warm-Cream / Ivory Card | `297 × 210 mm` (`A4`) | **5 parts** (`SH1` canopy + `W1–W4` washers, incl. `2` spares) | `10,749 mm²` | **`17.2%`** | Scissors/knife perimeter + blunt-back scoring |

### 3.2 Bulk Raw Stock Yield (A1 Board & Paper Optimization)
- **Foam Core Guillotine Yield (Zero-Waste Conversion):** Standard studio `A1` foam-core board measures **`594 × 841 mm`** — which guillotines cleanly into **exactly `8× A4` blanks (`297 × 210 mm`) with `< 0.2%` trim loss** (just `1 mm` trim on the `841 mm` edge).
  - *Alternative US / Imperial Stock (`20 × 30 in` / `508 × 762 mm`):* Yields `6×` full `297 × 210 mm` blanks per board (`81.8%` gross board yield).
- **160 gsm Cream Paper Bulk Option (`1-up` vs `2-up`):**
  - **Recommended Induction Default (`1-up` per A4):** Keeps `SH1`, `W1–W4`, the Fold Order card, and the `100 mm` calibration bar on one standalone student handout sheet (cost is negligible at `~$0.05/sheet`, and the spare right-hand cream offcut serves for test-scoring practice and LED paper shims).
  - **Eco / High-Volume Option (`2-up` per A4):** Because `SH1` measures `127.9 × 145.6 mm`, two canopies can be nested head-to-tail on one `A4` sheet (`~34.4%` yield), cutting paper consumption by `50%` for cohorts `> 100` students.

---

## 4. Bill of Materials (BOM) & Cohort Procurement Plan

### 4.1 Per-Student Kit BOM
| Item | Specification | Qty / Student | Spare Allowance | Unit Est. Cost (USD / GBP) |
| :--- | :--- | :---: | :---: | :---: |
| **Foam Core Blank** | `A4` (`297 × 210 mm`), `3.0 mm` white paper-faced polystyrene core | `1` sheet | `+10%` cohort buffer | `$0.55` / `£0.45` |
| **Canopy Card Stock** | `A4`, `160 gsm` matte warm-cream/ivory card (pre-printed Sheet 2) | `1` sheet | `+10%` cohort buffer | `$0.06` / `£0.05` |
| **Template & Handout Prints** | `1× A4` plain bond (Sheet 1) + `1× A4` double-sided Assembly Plan | `2` sheets | `+5%` | `$0.06` / `£0.05` |
| **Brass Split Pin (Brad)** | `19 mm` leg length, `Ø4.6 mm` dome head (`1` wrist + `2` arch-foot + `2` hidden `K1` tenon cross-locks) | `5` pins | `+1` spare/student (`6` total) | `$0.12` / `£0.09` |
| **Ultra-Mini Micro LED** | `Ø11.0 × 15.0 mm` cylindrical twist-on aluminum micro LED (2700–3000K, incl. 3× LR41 cells) | `1` unit | `+10%` cohort buffer | `$0.75` / `£0.60` |
| **Low-Temp Hot Glue Stick** | `7 mm × 100 mm` EVA low-melt glue stick (`115–125 °C`) | `~0.4` stick | `+25%` | `$0.05` / `£0.04` |
| **Hidden Base Ballast** | `25 g` total (`3×` steel `M20` mudguard washers @ `8.5 g` each, OR `3–4` local coins) | `~25 g` | `+5%` | `$0.18` / `£0.15` *(washers)* |
| **TOTAL CONSUMABLE COST** | **Complete ready-to-build V3.1 student kit** | — | *Incl. spares* | **`~$1.77` / `£1.43`** |

> **Procurement Tip on Ballast:** While students can use `3–4` pocket coins (`~25 g`), stocking **`M20` zinc-plated steel penny/repair washers** (`Ø30–35 mm`, `~8–9 g` each; `3` stacked = `25–27 g`, height `4.5 mm`) gives uniform thickness inside the `15 mm` base cavity, bonds aggressively to EVA hot glue, and removes any need for students to bring cash.

### 4.2 Cohort Scaling Table (Ready-to-Order Quantities)
| Consumable | 1 Student | 30 Students | 60 Students | 100 Students |
| :--- | :---: | :---: | :---: | :---: |
| **`A1` (`594×841 mm`) 3 mm Foam Core Boards** (`8× A4`/board, `+10%`) | `1` A4 blank | `5` A1 boards (`40` A4) | `9` A1 boards (`72` A4) | `14` A1 boards (`112` A4) |
| **`A4` 160 gsm Warm-Cream Card** (`+10%`) | `1` sheet | `33` sheets | `66` sheets | `110` sheets |
| **`19 mm` Brass Split Pins** (`6` per student = `5` used + `1` spare) | `6` pins | `180` pins (`2` boxes/100) | `360` pins (`4` boxes) | `600` pins (`6` boxes) |
| **`Ø11 × 15 mm` Twist-On Micro LEDs** (`+10%` spare) | `1` unit | `33` units | `66` units | `110` units |
| **`7 mm × 100 mm` Low-Temp Glue Sticks** (`0.5` stick/student) | `1` stick | `15` sticks | `30` sticks | `50` sticks |
| **Steel `M20` Ballast Washers** (`3`/student, `~25 g`) | `3` washers | `95` washers | `190` washers | `315` washers |
| **Estimated Cohort Consumables Budget (USD / GBP)** | `$1.77` / `£1.43` | **`$57` / `£47`** | **`$113` / `£92`** | **`$186` / `£151`** |

---

## 5. Dimensional Tolerance Stack-Up & DFM Fit Analysis

| Interface | Nominal Geometry | Design Intent | Allowable Student Tolerance | Built-In Forgiveness / Tuning |
| :--- | :--- | :--- | :---: | :--- |
| **LED Socket (`H1` + `H2`)** | Two `10.8 × 10.8 mm` squares rotated `0°` / `45°` (`6.0 mm` total depth) | `0.2 mm` interference crush on `Ø11.0 mm` aluminum barrel across 8 contact flats | `±0.4 mm` hand-cut error | Undersized cut compresses foam elastically; oversized cut rescued in 5 sec with 1 wrap of `160 gsm` paper shim from Sheet 2 offcut |
| **Double-Shear Wrist (`E1 + K1 + E2`)** | `3.0 + 3.0 + 3.0 = 9.0 mm` foam + `2× 0.2 mm` washers = `9.4 mm` stack | `19 mm` brass pin protrudes `9.6 mm` past `W2` -> `~9 mm` splayed wings | `±0.5 mm` ear spacing | Students use a `3.0 mm` foam offcut as a temporary spacer while gluing `E1`/`E2` to `H1`; tension tuned by pressing pin legs flatter or adding spare `W3` |
| **Kerf-Bent Arch (`F1`)** | `8` heel kerfs @ `4.5 mm` (`R=30 mm`), `22` grand kerfs @ `5.0 mm` (`R=54 mm`) | Max gap closure per kerf: `Δ = 3.0 × (4.5/30) = 0.45 mm` (heel) and `0.28 mm` (grand) — well within blade kerf + foam compression | `±1.0 mm` kerf pitch | `K1` acts as the **exact 1:1 physical bending form** — pressing `F1` onto `K1` while glue sets automatically corrects minor kerf spacing variation |
| **Rabbeted Crown (`H1`)** | Two `3.0 mm` peeled core channels along `56 × 28 mm` blank | Outer paper skin hinges 90° unbroken; `11 mm` front/rear walls butt flush against underside of `34 mm` roof | `±0.5 mm` peel width | Low-temp hot glue fills micro-gaps inside the rabbet fillet completely invisibly |
| **Pill Base (`B1 + B2 + B_WRAP1/2`)** | `B2` (`114 × 80 mm`, `R40`) inset `3.0 mm` inside `B_WRAP` (`15 mm` tall), capped flush by `B1` (`120 × 86 mm`, `R43`) | `3.0 mm` radial wall thickness matches `3.0 mm` foam stock (`40 + 3 = 43 mm`) | `±1.0 mm` wrap length | Two symmetric half-wraps meet at the straight side midpoints where trimming `1–2 mm` with a knife takes 3 seconds |
| **Origami Canopy (`SH1`)** | 11 planar panels, `7.0 mm` crown tabs, `8.0 mm` rear seam tab | Zero-gap `0.000 mm` mathematical net; folds upward toward printed side | `±0.5 mm` fold crease | `7 mm` deep crown tabs glue inside `H1`'s `11 mm` skirt wall with `4 mm` vertical tolerance margin |

---

## 6. Process FMEA (Failure Modes, Prevention & 10-Second Rescues)

| # | Process Step | Likely Student Failure Mode | Impact | Prevention in Template / Briefing | 10-Second Studio Rescue |
| :-: | :--- | :--- | :---: | :--- | :--- |
| **1** | **Half-Cut Kerfs (`F1`, `B_WRAP`)** | Blade cuts completely through outer paper skin, snapping ribbon in two | High | Demo "whisper-light 1st pass, feel the bottom card stop"; blue dashed line clearly labeled `HALF-CUT ONLY` | Bridge the split across the **outer** face with a `10 mm` strip of white masking tape or cream card + thin glue film before bending |
| **2** | **Hot-Glue Bonding** | Accidental use of a **high-temp (`190 °C`)** glue gun melts polystyrene foam core into craters | Critical | **Hard pre-session gate:** lock away all high-temp guns; issue ONLY `120 °C` low-temp guns + test on scrap first | Fill localized melt pocket with a `3 mm` scrap foam gusset and re-bond with low-temp glue |
| **3** | **Clevis Ear Bonding (`E1`, `E2`)** | Ears glued too close (`< 3 mm`) or crooked, pinching `K1` wrist tongue | Medium | Assembly Step 4c mandates clamping a loose `3 mm` foam offcut between `E1` and `E2` during cure | Warm joint gently with clean glue-gun tip to soften EVA, shift ear `1 mm`, re-seat with spacer |
| **4** | **LED Square Cutout (`H1`, `H2`)** | Over-cutting corners yields loose LED barrel that slips downward | Medium | `10.8 mm` nominal undersize (`0.2 mm` interference) + dual `0°/45°` offset squares (`8` points of contact) | Wrap one `6 × 38 mm` strip of `160 gsm` Sheet 2 offcut around LED body as an instant friction shim |
| **5** | **Origami Canopy (`SH1`)** | Folding without pre-scoring tears paper fibers along acute wing pleats | Low–Med | Sheet 2 Fold Order explicitly mandates: **"1. Score FIRST"** with ruler + blunt back of knife | Run a fingertip + ruler crease along the inside and reinforce tear with a `5 mm` internal paper patch |
| **6** | **Pill Base Closure (`B2` + `B_WRAP`)** | Glue beads protrude below `B2`, causing lamp to rock on desk | Low | Assembly Step 2d QC check: test flat on cutting mat before mounting arch | Pare stray EVA glue drops dead flush with a fresh flat craft blade |

---

## 7. Workshop Floor Logistics, Tooling & Pacing Plan

### 7.1 Shared Studio Tooling (per 30-Student Cohort)
| Equipment | Recommended Ratio | Qty (30 Students) | Notes |
| :--- | :---: | :---: | :--- |
| **Self-Healing Cutting Mat (`A3` or `A4`)** | `1 : 1` | `30` | Protects tables; grids assist squaring `H1`/`E1`/`E2` |
| **Craft Knife (`9 mm` snap-off or `#11` X-Acto)** | `1 : 1` | `30` | **Fresh blade mandatory** — dull blades tear foam core during half-cuts |
| **300 mm Steel Safety Ruler (cork-backed)** | `1 : 1` | `30` | Non-slip backing prevents ruler drift during `276.7 mm` `F1` cut |
| **Awl / Large Pushpin (`Ø2 mm` shaft)** | `1 : 2` | `15` | Clean pinholes at `J_WRIST` + corner prick-transfer from Sheet 1 |
| **Low-Temp Hot Glue Gun (`115–125 °C`, `7 mm`)** | `1 : 3` to `1 : 4` | `8–10` | **Strictly low-temp only**; place on silicone drip pads at shared pods |
| **Scissors & Masking Tape** | `1 : 2` | `15` | Tape holds Sheet 1 paper template flush onto foam blank during prick-transfer |

### 7.2 Pre-Session Technician Prep (~20 min for 30 Kits)
1. **Guillotine Foam Core:** Slice `5× A1` (`594 × 841 mm`) sheets into `40× A4` (`297 × 210 mm`) blanks.
2. **Print Verification (Critical):** Print `1` proof of [CYGNE_DRAFT_Cutting_Plan_A4_1to1.pdf](file:///Users/setanta/Documents/Projects/OpenVis/KumikoTruss/05_induction_foamcore_lamp/v3_cygne_draft/templates/CYGNE_DRAFT_Cutting_Plan_A4_1to1.pdf) at **`100% / Actual Size` (Fit-to-Page OFF)**. Verify the `100 mm` calibration bar measures **`100.0 ± 0.5 mm`** with a steel ruler before running the cohort batch!
3. **Batch Print:**
   - Page 1 (`Sheet 1`) onto plain `80 gsm` white A4 paper (`33` copies).
   - Page 2 (`Sheet 2`) directly onto `160 gsm` warm-cream A4 card (`33` copies).
   - [CYGNE_DRAFT_Assembly_Plan.pdf](file:///Users/setanta/Documents/Projects/OpenVis/KumikoTruss/05_induction_foamcore_lamp/v3_cygne_draft/assembly/CYGNE_DRAFT_Assembly_Plan.pdf) double-sided (`flip on long edge`) onto `A4` (`33` copies).
4. **Pre-Bag Hardware:** Drop `2×` `19 mm` brass split pins + `1×` micro LED + `3×` `M20` washers into small coin envelopes (`1` per student).
5. **Pre-Heat Glue Pods:** Plug in low-temp glue guns `5 minutes` before students arrive; verify zero high-temp guns are in the room.

### 7.3 45–50 Minute Studio Pacing Breakdown
| Time Window | Duration | Activity | Facilitator Gate |
| :--- | :---: | :--- | :--- |
| **`00:00 – 05:00`** | `5 min` | Safety brief + live 90-second demo of **half-cut kerfing** and **rabbet peeling** on scrap | Every student tests 1 practice kerf + 1 rabbet peel |
| **`05:00 – 15:00`** | `10 min` | **Stage 1:** Scale check, prick-transfer Sheet 1, straight-cut all 10 parts, kerf `F1`/`B_WRAP`, peel `H1` rabbets | Visual check: outer paper unbroken on `F1` & `B_WRAP` |
| **`15:00 – 23:00`** | `8 min` | **Stage 2:** Bond `25 g` ballast onto `B2`, wrap `B_WRAP1/2`, cap seamlessly with `B1` | Desk flatness check (`0 mm` rock) |
| **`23:00 – 31:00`** | `8 min` | **Stage 3:** Pre-curl `F1`, glue curved keel `K1` to lock T-beam rigid, bond arch onto `B1` | Arch stands rigid & upright; `J_WRIST` hole poked |
| **`31:00 – 38:00`** | `7 min` | **Stage 4:** Fold rabbeted crown `H1`, bond `45°` `H2` LED core, space-glue `E1/E2` clevis ears | Dry-fit check: `E1/E2` slide cleanly over `K1` tongue |
| **`38:00 – 45:00`** | `7 min` | **Stage 5:** Score, upward-fold, close `SH1` origami canopy & bond 4 crown tabs inside `H1` | Clean exterior ivory planes, guidelines hidden inside |
| **`45:00 – 50:00`** | `5 min` | **Stage 6:** Pin `J_WRIST` (`W1-E1-K1-E2-W2`), press-fit micro LED, **lights-off drafting critique!** | All lamps illuminated & holding `-8°` drafting pitch |
