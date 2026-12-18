// Organic Chemistry Reagents Database – Class 11 & 12
// Har reagent ka naam, formula, function aur example diya gaya hai.

const REAGENTS = [
  // ===== OXIDISING AGENTS =====
  {
    name: "Tollens' Reagent",
    formula: "[Ag(NH₃)₂]⁺ OH⁻",
    function: "Aldehyde ko carboxylic acid mein oxidise karta hai. Silver mirror test deta hai (aldehyde ka test).",
    class: "12",
    example: "R-CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → R-COO⁻ + 2Ag↓ + 4NH₃ + 2H₂O"
  },
  {
    name: "Fehling's Solution",
    formula: "CuSO₄ + Rochelle salt + NaOH",
    function: "Aldehyde ko oxidise karke red ppt (Cu₂O) deta hai. Ketone ke saath reaction nahi karta.",
    class: "12",
    example: "R-CHO + 2Cu²⁺ + 5OH⁻ → R-COO⁻ + Cu₂O↓ (red) + 3H₂O"
  },
  {
    name: "Benedict's Solution",
    formula: "CuSO₄ + sodium citrate + Na₂CO₃",
    function: "Reducing sugars aur aldehydes ka test. Red ppt of Cu₂O.",
    class: "12",
    example: "R-CHO + 2Cu²⁺ + 5OH⁻ → R-COO⁻ + Cu₂O↓ + 3H₂O"
  },
  {
    name: "Acidified KMnO₄",
    formula: "KMnO₄ / H⁺",
    function: "Strong oxidising agent. Alkenes, alkynes, alcohols, aldehydes ko oxidise karta hai. Baeyer's test mein alkaline KMnO₄ use hota hai.",
    class: "11, 12",
    example: "5R-CH₂OH + 2MnO₄⁻ + 6H⁺ → 5R-COOH + 2Mn²⁺ + 8H₂O"
  },
  {
    name: "Acidified K₂Cr₂O₇",
    formula: "K₂Cr₂O₇ / H⁺",
    function: "Primary alcohol ko aldehyde/ketone/carboxylic acid mein oxidise karta hai. Orange se green colour change.",
    class: "12",
    example: "3R-CH₂OH + Cr₂O₇²⁻ + 8H⁺ → 3R-CHO + 2Cr³⁺ + 7H₂O"
  },
  {
    name: "PCC (Pyridinium Chlorochromate)",
    formula: "C₅H₅NH⁺[CrO₃Cl]⁻",
    function: "Mild oxidising agent. Primary alcohol ko aldehyde par rok deta hai (over-oxidation nahi).",
    class: "12",
    example: "R-CH₂OH + PCC → R-CHO + PCC-H₂ (mild conditions)"
  },

  // ===== REDUCING AGENTS =====
  {
    name: "LiAlH₄ (Lithium Aluminium Hydride)",
    formula: "LiAlH₄",
    function: "Strong reducing agent. Aldehydes, ketones, carboxylic acids, esters ko alcohols mein reduce karta hai.",
    class: "12",
    example: "R-COOH → R-CH₂OH (LiAlH₄, ether)"
  },
  {
    name: "NaBH₄ (Sodium Borohydride)",
    formula: "NaBH₄",
    function: "Mild reducing agent. Sirf aldehydes aur ketones ko alcohols mein reduce karta hai; acids/esters ko nahi.",
    class: "12",
    example: "R-CHO + NaBH₄ → R-CH₂OH"
  },
  {
    name: "H₂ / Pd or Ni",
    formula: "H₂, Pd/C or Ni",
    function: "Catalytic hydrogenation. Alkenes, alkynes ko alkanes mein reduce karta hai; carbonyls ko bhi reduce kar sakta hai.",
    class: "11, 12",
    example: "CH₂=CH₂ + H₂ → CH₃-CH₃ (Ni, Δ)"
  },
  {
    name: "Sn / HCl or Zn / HCl",
    formula: "Sn + HCl",
    function: "Nitro compounds ko amines mein reduce karta hai.",
    class: "12",
    example: "R-NO₂ + 3Sn + 6HCl → R-NH₂ + 3SnCl₂ + 2H₂O"
  },

  // ===== HALOGENATING AGENTS =====
  {
    name: "SOCl₂ (Thionyl Chloride)",
    formula: "SOCl₂",
    function: "Alcohol ko alkyl chloride mein convert karta hai. By-products gaseous hote hain (SO₂, HCl), isliye purification easy.",
    class: "12",
    example: "R-OH + SOCl₂ → R-Cl + SO₂↑ + HCl↑"
  },
  {
    name: "PCl₅ (Phosphorus Pentachloride)",
    formula: "PCl₅",
    function: "Alcohol ko alkyl chloride mein badalta hai. Carboxylic acid ko acid chloride mein bhi convert karta hai.",
    class: "12",
    example: "R-OH + PCl₅ → R-Cl + POCl₃ + HCl"
  },
  {
    name: "PCl₃ (Phosphorus Trichloride)",
    formula: "PCl₃",
    function: "Alcohol se alkyl chloride banata hai (especially primary/secondary).",
    class: "12",
    example: "3R-OH + PCl₃ → 3R-Cl + H₃PO₃"
  },
  {
    name: "NBS (N-Bromosuccinimide)",
    formula: "C₄H₄BrNO₂",
    function: "Allylic/benzylic position par selective bromination karta hai (Wohl-Ziegler reaction).",
    class: "12",
    example: "R-CH₂-CH=CH₂ + NBS → R-CHBr-CH=CH₂ (allylic bromination)"
  },
  {
    name: "Br₂ / CCl₄",
    formula: "Br₂ in CCl₄",
    function: "Alkene/alkyne ka unsaturation test. Reddish-brown colour decolourise ho jata hai.",
    class: "11",
    example: "CH₂=CH₂ + Br₂ → CH₂Br-CH₂Br (colourless)"
  },

  // ===== DEHYDRATING AGENTS =====
  {
    name: "Conc. H₂SO₄",
    formula: "H₂SO₄ (conc.)",
    function: "Dehydrating agent. Alcohol se water nikal kar alkene banata hai; carboxylic acid + alcohol se ester banata hai.",
    class: "11, 12",
    example: "CH₃CH₂OH → CH₂=CH₂ + H₂O (170°C, conc. H₂SO₄)"
  },
  {
    name: "P₂O₅ (Phosphorus Pentoxide)",
    formula: "P₂O₅",
    function: "Strong dehydrating agent. Alcohols, amides se water nikalta hai.",
    class: "12",
    example: "2R-OH → R-O-R + H₂O (P₂O₅, Δ)"
  },
  {
    name: "Al₂O₃ (Alumina)",
    formula: "Al₂O₃",
    function: "Dehydration of alcohol to alkene at high temperature (vapour phase).",
    class: "12",
    example: "C₂H₅OH → C₂H₄ + H₂O (Al₂O₃, 350°C)"
  },

  // ===== GRIGNARD & ORGANOMETALLIC =====
  {
    name: "Grignard Reagent",
    formula: "R-Mg-X (X = Cl, Br, I)",
    function: "Nucleophilic addition to carbonyl compounds. Aldehyde → alcohol, ketone → tertiary alcohol, CO₂ → carboxylic acid.",
    class: "12",
    example: "R-MgBr + HCHO → R-CH₂OH (after hydrolysis)"
  },

  // ===== TESTS & IDENTIFICATION =====
  {
    name: "Lucas Reagent",
    formula: "Conc. HCl + anhyd. ZnCl₂",
    function: "Primary, secondary, tertiary alcohols mein differentiate karta hai. Tertiary → immediate turbidity; secondary → 5 min; primary → no turbidity (room temp).",
    class: "12",
    example: "R-OH + HCl/ZnCl₂ → R-Cl (turbidity)"
  },
  {
    name: "Baeyer's Reagent",
    formula: "Alkaline KMnO₄ (dilute)",
    function: "Unsaturation test. Pink colour decolourise hota hai; syn-dihydroxylation hoti hai.",
    class: "11",
    example: "CH₂=CH₂ + KMnO₄/OH⁻ → HO-CH₂-CH₂-OH (colourless)"
  },
  {
    name: "2,4-DNP (2,4-Dinitrophenylhydrazine)",
    formula: "C₆H₃(NO₂)₂NHNH₂",
    function: "Aldehyde aur ketone ka test. Yellow/orange ppt (2,4-dinitrophenylhydrazone) banta hai.",
    class: "12",
    example: "R₂C=O + 2,4-DNP → R₂C=N-NH-C₆H₃(NO₂)₂↓ (yellow)"
  },
  {
    name: "I₂ / NaOH (Iodoform Test)",
    formula: "I₂ + NaOH",
    function: "Methyl ketone (CH₃-CO-) aur acetaldehyde ka test. Yellow ppt of CHI₃ (iodoform).",
    class: "12",
    example: "CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃↓ + CH₃COONa + 3NaI + 3H₂O"
  },
  {
    name: "Schiff's Reagent",
    formula: "Rosaniline decolourised by SO₂",
    function: "Aldehyde ka test. Pink colour reappear hota hai.",
    class: "12",
    example: "R-CHO + Schiff's reagent → Pink colour"
  },

  // ===== ADDITION REAGENTS =====
  {
    name: "HCN (Hydrogen Cyanide)",
    formula: "HCN",
    function: "Aldehyde/ketone ke saath cyanohydrin banata hai (nucleophilic addition).",
    class: "12",
    example: "R-CHO + HCN → R-CH(OH)-CN (cyanohydrin)"
  },
  {
    name: "NaHSO₃ (Sodium Bisulphite)",
    formula: "NaHSO₃",
    function: "Aldehyde/ketone ke saath bisulphite addition product banata hai. Purification mein use hota hai.",
    class: "12",
    example: "R-CHO + NaHSO₃ → R-CH(OH)-SO₃Na↓"
  },
  {
    name: "NH₃ (Ammonia)",
    formula: "NH₃",
    function: "Aldehyde/ketone ke saath imine (Schiff's base) banata hai.",
    class: "12",
    example: "R₂C=O + NH₃ → R₂C=NH + H₂O"
  },

  // ===== BASE / HYDROLYSIS =====
  {
    name: "NaOH (Aqueous)",
    formula: "NaOH / H₂O",
    function: "Ester hydrolysis (saponification), halogenoalkane hydrolysis, aldol condensation.",
    class: "11, 12",
    example: "R-COOR' + NaOH → R-COONa + R'-OH"
  },
  {
    name: "Alcoholic KOH",
    formula: "KOH / alcohol",
    function: "Dehydrohalogenation. Alkyl halide se alkene banata hai (β-elimination).",
    class: "12",
    example: "CH₃CH₂Br + KOH(alc.) → CH₂=CH₂ + KBr + H₂O"
  },

  // ===== MISCELLANEOUS =====
  {
    name: "Dil. HNO₂ (Nitrous Acid)",
    formula: "NaNO₂ + HCl (0–5°C)",
    function: "Primary amines ko diazonium salt mein convert karta hai; secondary/tertiary amines ke saath alag reactions.",
    class: "12",
    example: "R-NH₂ + HNO₂ → R-N₂⁺Cl⁻ (diazonium salt)"
  },
  {
    name: "Cu / Δ (Copper at high temperature)",
    formula: "Cu, 300°C",
    function: "Decarboxylation of carboxylic acid (sodium salt) to alkane.",
    class: "12",
    example: "CH₃COONa + NaOH → CH₄ + Na₂CO₃ (Cu, Δ)"
  }
];

// Export for use in app.js
window.REAGENTS = REAGENTS;
