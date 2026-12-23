'use strict';
/* Dec 14, 2026 free-guide pass, TEAS and HESI A2 equally.
   Free guides and channels checked for topics, styles, difficulty
   and traps only where their terms reserve reuse: Union Test Prep,
   FreeExamPath HESI A2, All Healthcare Careers HESI A2, Nurse
   Cheung, Brandon Craft, Tyler DeWitt, Science with Susanna,
   CrashCourse. No question, passage, choice set, script, slide,
   handout or explanation from any of them is copied or closely
   paraphrased here; every item below is freshly written. Openly
   licensed LibreTexts physiology subject matter (CC BY 4.0,
   credited in Study sources and DATA-PLAN.md) supplied standard
   facts, changed and restated here in original practice. HESI counts and
   timing stay program-set and are never invented here. */
(function (g) {
  var Q = [], n = 0;
  function add(m, q, correct, d, why, w) {
    var pos = n % 4; n++;
    var choices = d.slice(); choices.splice(pos, 0, correct);
    var wrong = w.slice(); wrong.splice(pos, 0, null);
    Q.push({ id: m.id, level: m.level || 'intermediate', q: q, choices: choices,
      answer: pos, why: why, wrong: wrong, category: m.c, subcategory: m.s,
      topic: m.t, exam: m.e || ['TEAS','HESI'], visual: m.v, teasSection: m.ts,
      hesiSection: m.hs, hesiTopic: m.t, formulaId: m.f });
  }
  var R=function(id,s,t,v){return{id:'y-'+id,c:'reading',s:s,t:t,v:v||'passage',ts:'Reading',hs:'Reading Comprehension'};};
  var M=function(id,s,t,v,f){return{id:'y-'+id,c:'math',s:s,t:t,v:v,ts:'Math',hs:'Mathematics',f:f};};
  var S=function(id,c,s,t,v,hs,f){return{id:'y-'+id,c:c,s:s,t:t,v:v,ts:'Science',hs:hs,f:f,e:hs?['TEAS','HESI']:['TEAS']};};
  var E=function(id,c,s,t,v,hs){return{id:'y-'+id,c:c,s:s,t:t,v:v||'grammar',ts:'English & Language Usage',hs:hs};};
  var KI='Key Ideas and Details', CS='Craft & Structure', IK='Integration of Knowledge & Ideas',
      NA='Number & Algebra', MD='Measurement & Data', AP='Human Anatomy & Physiology',
      CO='Conventions of Standard English', KL='Knowledge of Language', VA='Vocabulary Acquisition';

  /* READING: text features, misleading graphics, sources, rhetoric */
  add(R('r01',KI,'Text features'),
   "A student wants to locate discussions of the kidneys scattered across several chapters. Which feature offers the best starting point?",
   "Subject index",
   ["Chapter outline", "Glossary entry", "List of illustrations"],
   "An index directs readers to selected pages by topic. A glossary mainly defines terms, and an index may omit passing mentions.",
   ["A chapter outline only shows how one chapter is organized, so it cannot locate kidney discussions scattered across several chapters.", "A glossary entry defines the term for the kidneys but does not point to the pages where they are discussed throughout the book.", "A list of illustrations locates pictures, not the written discussions of the kidneys spread across chapters."]);
  add(R('r02',KI,'Footnotes'),
   "A clinic network reports 18% more visits in 2025 than in 2024. A mobile unit joined in 2025. What comparison would best isolate growth at continuing sites?",
   "Visits at the same locations in both years",
   ["Combined visits per employee in the network", "Total network visits in each calendar year", "Mobile visits as a fraction of 2025 visits"],
   "Holding locations fixed removes the new unit from both totals. Network totals mix expansion with changes at existing sites.",
   ["Visits per employee mixes in staffing changes and still counts the new mobile unit, so it does not isolate growth at continuing sites.", "Total network visits include the mobile unit that joined in 2025, so the comparison mixes expansion with growth at existing sites.", "The mobile unit's share of 2025 visits only describes that one year and never compares the same continuing sites across both years."]);
  add(R('r03',IK,'Misleading graphics','bar-graph'),
   "A bar graph compares scores of 92 and 95, but its vertical axis starts at 90. The second bar looks several times taller than the first.\n\nWhat is the best criticism?",
   "The cut axis exaggerates a small gap",
   ["Bar graphs cannot compare test scores","The higher score must be the shorter bar","A three-point gap is always impossible"],
   "Starting at 90 hides most of each bar. Trap check: read the axis before the bar heights.",
   ["Bars can compare scores when the scale is honest.","95 is still higher than 92.","Three points is a real, modest difference."]);
  add(R('r04',IK,'Primary sources'),
   "Decades later, which source gives a firsthand account of a hospital opening?",
   "An interview with the nurse who admitted the first patient",
   ["A historian’s analysis of the opening-day photographs", "An anniversary article summarizing that nurse’s interview", "A reference entry compiled from the first year’s papers"],
   "A participant can give firsthand evidence decades later. The article interprets the interview for readers.",
   ["A historian analyzing photographs is giving a secondhand interpretation, not a firsthand account from someone who was there.", "An anniversary article summarizing the nurse's interview is a secondhand retelling, not the nurse's own firsthand account.", "A reference entry compiled from old papers is a secondary summary, not an account by a participant in the opening."]);
  add(R('r05',IK,'Research types'),
   "Researchers interview 24 patients about what made discharge instructions confusing, then group the answers into themes. They report no scores.\n\nThis study is mainly which type?",
   "Qualitative",["Quantitative","Experimental","Longitudinal"],
   "Interviews and themes are qualitative. Hook: quality of experience, not quantity.",
   ["Quantitative work centers on numerical measurement.","Nothing was manipulated against a control.","No group was followed across time."]);
  add(R('r06',CS,'Rhetorical appeals'),
   "A presenter opens by mentioning twenty years of respiratory care and hundreds of students taught. What is the main purpose of that opening?",
   "Establish the speaker’s relevant experience",
   ["Compare the quality of two training methods", "Estimate the size of the current audience", "Demonstrate the success of a technique"],
   "The experience lends credibility. Training many people does not by itself show how effective a particular technique was.",
   ["The opening never compares two training methods, so comparing their quality cannot be its purpose.", "Twenty years of experience and hundreds of students say nothing about how many people are in the current audience.", "Teaching hundreds of students shows experience, but it does not by itself demonstrate that a particular technique succeeded."]);
  add(R('r07',CS,'Figurative language'),
   "After the storm, the clinic's generator was a heartbeat in the dark building.\n\nThe phrase 'a heartbeat' is an example of which device?",
   "Metaphor",["Simile","Alliteration","Hyperbole"],
   "The generator is called a heartbeat directly, without like or as.",
   ["A simile would use like or as.","No repeated opening sound drives the phrase.","It is a comparison, not an extreme exaggeration."]);
  add(R('r08',CS,'Tone'),
   "I still keep my first stethoscope, though the tubing has stiffened. It reminds me how much I did not know, and how patient my first instructor was.\n\nThe tone is best described as which of the following?",
   "Reflective",["Sarcastic","Urgent","Clinical"],
   "The writer looks back thoughtfully on early training.",
   ["No mockery or bitter irony appears.","Nothing demands immediate action.","The memory is personal, not detached and technical."]);
  add(R('r09',KI,'Directions and exceptions'),
   "DIRECTIONS: Rinse the filter weekly. Replace it every three months, or sooner if airflow drops. Never run the unit with the filter removed.\n\nAirflow drops after six weeks. What should the user do?",
   "Replace the filter now",
   ["Wait the full three months","Remove the filter and run it","Rinse it only once a year"],
   "The exception controls: sooner if airflow drops. Circle words like unless, except and sooner.",
   ["Three months is the normal limit, not a reason to ignore the exception.","The label expressly forbids running it unfiltered.","Rinsing is weekly."]);
  add(R('r10',IK,'Claim and counterclaim'),
   "A writer argues that evening classes help working students. She then admits evening sections cost more to staff, but shows enrollment covered the cost. What role does the cost information play in the argument?",
   "It acknowledges a concern the writer then addresses",
   ["It establishes the main reason enrollment increased", "It supplies evidence about students’ working hours", "It limits the recommendation to a specific budget"],
   "The writer grants that staffing costs rise before showing how enrollment revenue covered them. Cost alone cannot explain enrollment.",
   ["The cost information does not explain why enrollment increased; it is the enrollment itself that is then shown to have covered the cost.", "Higher staffing costs for evening sections provide no evidence about the hours students spend working.", "The writer does not restrict the recommendation to a specific budget; she answers the cost concern by showing enrollment covered it."]);
  add(R('r11',KI,'Summary scope'),
   "A passage explains three causes of medication errors: look-alike labels, interruptions, and unclear abbreviations. It ends with safeguards for each cause.\n\nWhich summary has the right scope?",
   "Three causes of errors and safeguards for each",
   ["Why look-alike labels are printed in color","Everything known about modern hospital care","How abbreviations entered medical writing"],
   "A summary covers the whole passage without widening it. Reject choices that are one detail or the whole field.",
   ["That is one detail from one section.","Modern hospital care is far broader than the passage.","History of abbreviations is not the passage's subject."]);
  add(R('r12',KI,'Sequence words'),
   "Prior to sealing the sample, Ana checked the label. Subsequently, she logged the time and placed the tube in the rack.\n\nWhat did Ana do first?",
   "Checked the label",
   ["Logged the sample time","Placed the tube in the rack","Sealed the sample tube"],
   "Prior to sealing means the label check came before sealing; subsequently marks what followed.",
   ["Logging happened after sealing.","Racking was the last step named.","Sealing came after the label check."]);

  /* MATH: reverse percents, dimensional analysis, graph choice, traps */
  add(M('m01',NA,'Reverse percent','percent-grid','percent-whole'),
   "A box has 27 blue pens, representing 18% of its contents. How many pens are there?",
   "150",
   ["123", "180", "135"],
   "Divide 27 by 0.18 to get 150. The other 123 pens are only the nonblue group.",
   ["This is the count of non-blue pens, 150 − 27, not the total number of pens in the box.", "If there were 180 pens, 27 blue pens would be 15 percent of them, not 18 percent.", "If there were 135 pens, 27 blue pens would be 20 percent of them, not 18 percent."]);
  add(M('m02',NA,'Original price','percent-grid','percent-whole'),
   "After a 20 percent discount, a monitor costs $64. What was the original price?",
   "$80",["$76.80","$84","$51.20"],
   "$64 is 80 percent of the original, and 64 divided by 0.80 is 80.",
   ["That adds 20 percent of the sale price, the classic trap.","That adds $20 instead of 20 percent.","That discounts the sale price again."]);
  add(M('m03',NA,'Tip and total','percent-grid','percent-of'),
   "A meal costs $46. A 15 percent tip is added. What is the total?",
   "$52.90",["$6.90","$61.00","$39.10"],
   "Tip is $6.90, so the total is $46 + $6.90 = $52.90.",
   ["That is only the tip, not the total.","That adds $15 instead of 15 percent.","That subtracts the tip."]);
  add(M('m04',MD,'Miles to feet','conversions','miles-feet'),
   "How many feet are in 2.5 miles?",
   "13,200 feet",["7,920 feet","10,560 feet","15,840 feet"],
   "2.5 x 5,280 = 13,200 feet.",
   ["That is 1.5 miles.","That is 2 miles.","That is 3 miles."]);
  add(M('m05',NA,'Like terms','equation-balance','like-terms'),
   "Simplify: 5x + 3 - 2x + 7",
   "3x + 10",["3x + 4","7x + 10","13x"],
   "5x - 2x = 3x and 3 + 7 = 10.",
   ["That subtracts the constants.","That adds 5x and 2x despite the minus.","Constants cannot merge into x terms."]);
  add(M('m06',NA,'Variables on both sides','equation-balance','variables-both-sides'),
   "Solve for x: 5x - 4 = 2x + 14",
   "6",["3","10","18"],
   "Subtract 2x and add 4: 3x = 18, so x = 6.",
   ["That divides 18 by 6 instead of 3.","That mishandles the -4.","That stops at 3x = 18."]);
  add(M('m07',NA,'Fraction to decimal','fraction-bar','fraction-decimal'),
   "Write 7/8 as a decimal.",
   "0.875",["0.78","1.14","0.125"],
   "7 divided by 8 is 0.875.",
   ["That reads the digits as a decimal.","That divides 8 by 7.","That is 1/8, the missing piece."]);
  add(M('m08',NA,'Decimal to fraction','fraction-bar','decimal-fraction'),
   "Write 0.45 as a fraction in simplest form.",
   "9/20",["45/10","4/5","9/25"],
   "0.45 = 45/100, and dividing both parts by 5 gives 9/20.",
   ["Hundredths belong over 100, not 10.","That treats the digits separately.","9/25 is 0.36."]);
  add(M('m09',MD,'Perimeter','triangle','perimeter'),
   "A rectangle is 13 centimeters long and 7 centimeters wide. What is its perimeter?",
   "40 cm",["20 cm","91 cm","47 cm"],
   "2(13) + 2(7) = 26 + 14 = 40 centimeters.",
   ["That counts only one length and one width.","91 is the area, in square centimeters.","That adds an extra width."]);
  add(M('m10',MD,'Diameter trap','circle','circumference'),
   "A circle has a diameter of 10 centimeters. Using 3.14 for pi, what is its circumference?",
   "31.4 cm",["62.8 cm","78.5 cm","15.7 cm"],
   "Radius is 5, so 2 x 3.14 x 5 = 31.4. Diameter times pi gives the same result.",
   ["That uses the diameter as the radius.","That is the area.","That halves the circumference."]);
  add(M('m11',MD,'Missing mean value','bar-graph','mean-missing'),
   "Five quiz scores must average 84. The first four are 78, 84, 82, and 87. What fifth score is needed?",
   "89",["84","82.75","93"],
   "Needed total is 420; the first four sum to 331, leaving 89.",
   ["The target mean is not automatically the missing score.","That is the mean of the first four.","That makes the total 424."]);
  add(M('m12',MD,'Choosing a graph','bar-graph','graph-choice'),
   "A teacher wants to show how many scores fall in each range: 60-69, 70-79, 80-89, and 90-100.\n\nWhich graph fits best?",
   "Histogram",["Line graph","Circle graph","Scatterplot"],
   "Histograms show counts across touching number ranges.",
   ["Line graphs show change over time.","Circle graphs show parts of one whole.","Scatterplots pair two variables per point."]);
  add(M('m13',NA,'Unit rate','conversions','unit-rate'),
   "Which is the better buy per ounce?",
   "20 ounces for $5.00",
   ["12 ounces for $3.60","8 ounces for $2.80","16 ounces for $4.80"],
   "20 ounces for $5 is $0.25 per ounce, lower than the others.",
   ["That is $0.30 per ounce.","That is $0.35 per ounce.","That is $0.30 per ounce."]);
  add(M('m14',NA,'Fraction of a remainder','fraction-bar','remainder-fraction'),
   "A pantry uses one quarter of 320 cans and then half the remainder. How many are left?",
   "120",
   ["160", "240", "80"],
   "After 80 are used, 240 remain. Half of 240 is 120. Taking both fractions of 320 would leave 80.",
   ["This takes half of the original 320 cans, ignoring that a quarter was already used before the halving.", "This is the amount left after using one quarter of 320, before half of that remainder is used.", "This applies both fractions to the original 320, instead of taking the second half from the 240 that remained."]);
  add(M('m15',MD,'Dimensional analysis','conversions','gallons-cups'),
   "How many US cups make 2.5 US gallons?",
   "40 cups",
   ["10 cups", "20 cups", "32 cups"],
   "Each gallon contains 16 cups, giving 40. The value 20 counts pints.",
   ["This counts quarts, since 2.5 gallons is 10 quarts, but each quart still holds 4 cups.", "This counts pints, since 2.5 gallons is 20 pints, and each pint is 2 cups.", "This is the number of cups in exactly 2 gallons, leaving out the 8 cups in the extra half gallon."]);
  add(M('m16',NA,'At least','equation-balance','at-least'),
   "A clinic needs at least 150 masks. It has 42. Masks come in packs of 12. What is the fewest packs to buy?",
   "9",["8","12.5","13"],
   "108 more are needed, and 108 divided by 12 is exactly 9 packs.",
   ["8 packs gives only 138 total.","Packs must be whole, and 42 masks are already on hand.","That ignores the masks already in stock and rounds up."]);
  add(M('m17',NA,'Average speed','line-graph','speed'),
   "A runner travels 6 miles in one hour and 6 miles in two hours. What is the average speed over the trip?",
   "4 mph",
   ["6 mph", "4.5 mph", "3 mph"],
   "Twelve miles in three hours gives 4 mph. The simple mean of the two speeds, 4.5, gives the legs equal time weights when their durations differ.",
   ["This is only the speed of the first leg, 6 miles in one hour, and ignores the slower second leg.", "This is the simple mean of the two leg speeds, 6 and 3, which wrongly gives both legs equal time weight even though they lasted one and two hours.", "This is only the speed of the second leg, 6 miles in two hours, and ignores the faster first leg."]);
  add(M('m18',NA,'Exponent quotient','equation-balance','exponent-quotient'),
   "Evaluate 2⁶ ÷ 2³.",
   "8",
   ["64", "16", "4"],
   "Cancel three factors of two to leave 2³ = 8. Dividing exponents instead gives 2² = 4.",
   ["This is just 2⁶, the numerator on its own, without dividing by 2³.", "This leaves four factors of two, but dividing by 2³ cancels three of the six factors, leaving only three.", "This divides the exponents, 6 ÷ 3 = 2, giving 2², instead of subtracting them to get 2³."]);
  add(M('m19',NA,'Absolute value','number-line','absolute-value'),
   "What is |-8| + |3 - 10|?",
   "15",["-15","1","21"],
   "|-8| is 8 and |3 - 10| is 7, for 15.",
   ["Absolute values are distances, never negative here.","That subtracts 7 from 8.","That adds 8 and 13."]);
  add(M('m20',MD,'Circle graph remainder','bar-graph','percent-of'),
   "A circle graph of 300 students shows 35 percent morning, 25 percent afternoon, and 18 percent weekend. The rest chose evening. How many chose evening?",
   "66",["78","22","54"],
   "Named parts total 78 percent, so evening is 22 percent of 300, or 66.",
   ["78 is the percent already named.","22 is the percent, not the student count.","That is 18 percent of 300."]);

  /* ANATOMY AND PHYSIOLOGY: tissues, senses, feedback, systems */
  var ap=function(id,t,v){return S(id,'ap',AP,t,v,'Anatomy and Physiology');};
  add(ap('a01','Tissues','cell'),"Which tissue covers body surfaces and lines hollow organs?",
   "Epithelial",["Connective","Muscular","Nervous"],
   "Epithelial tissue forms coverings and linings. Hook: epithelium is the body's wrapping and wallpaper.",
   ["Connective tissue supports and binds.","Muscle contracts.","Nervous tissue signals."]);
  add(ap('a02','Body cavities','lungs'),"Which muscle separates the thoracic cavity from the abdominal cavity?",
   "Diaphragm",["Intercostal muscle","Rectus abdominis","Pleura"],
   "The diaphragm is both the breathing muscle and the floor of the chest.",
   ["Intercostals sit between ribs.","Rectus abdominis is in the front abdominal wall.","Pleura is a membrane, not a muscle."]);
  add(ap('a03','Positive feedback','endocrine'),"During childbirth, contractions trigger more oxytocin, which strengthens contractions until delivery.\n\nThis is which kind of feedback?",
   "Positive",["Negative","Neutral","Voluntary"],
   "The response amplifies the original change, so it is positive feedback.",
   ["Negative feedback reverses a change, like cooling a hot body.","Feedback is not classified as neutral here.","Oxytocin release is not a voluntary act."]);
  add(ap('a04','Autonomic nervous','brain-neuron'),"After a meal, heart rate settles and digestion increases. Which division is dominant?",
   "Parasympathetic",["Sympathetic","Somatic sensory","Cerebellar"],
   "Parasympathetic activity favors rest and digestion.",
   ["Sympathetic activity prepares for stress and slows digestion.","Somatic sensory pathways carry incoming signals.","The cerebellum is a brain region, not an autonomic division."]);
  add(ap('a05','Vision','brain-neuron'),"Which eye structure changes shape to focus light on the retina?",
   "Lens",["Iris","Cornea only","Optic disc"],
   "The lens thickens or thins for near and far focus.",
   ["The iris controls pupil size.","The cornea bends light but does not change shape to focus.","The optic disc is where the nerve leaves."]);
  add(ap('a06','Hearing','brain-neuron'),"Sound vibrations are converted to nerve signals mainly in which structure?",
   "Cochlea",["Eardrum","Ear canal","Semicircular canals"],
   "Hair cells in the cochlea transduce vibration into signals.",
   ["The eardrum vibrates but does not create the nerve signal.","The canal only conducts sound.","Semicircular canals sense head movement."]);
  add(ap('a07','Blood pressure','heart'),"In a blood pressure of 118/76, the 118 represents pressure when the ventricles do which of the following?",
   "Contract",["Relax and fill","Close their valves only","Receive atrial blood"],
   "The top number is systolic pressure during ventricular contraction.",
   ["Relaxation gives the lower diastolic number.","Valve closure alone is not the pressure peak.","Filling occurs during diastole."]);
  add(ap('a08','Breathing control','lungs'),
   "In a healthy person at rest, what change usually increases ventilatory drive through central chemoreceptors?",
   "Rising arterial carbon dioxide",
   ["Rising cerebrospinal fluid pH", "Falling arterial carbon dioxide", "Rising arterial oxygen content"],
   "Rising CO₂ lowers pH near the receptors and increases respiratory drive. A rise in pH usually has the opposite effect.",
   ["A rise in cerebrospinal fluid pH is the opposite signal, since central chemoreceptors increase drive when pH falls.", "Falling arterial carbon dioxide raises pH near the receptors and lowers ventilatory drive instead of increasing it.", "Central chemoreceptors respond mainly to carbon dioxide and the resulting pH change, not to a rise in arterial oxygen content."]);
  add(ap('a09','Digestive enzymes','digestive'),"Which enzyme begins starch digestion in the mouth?",
   "Amylase",["Lipase","Pepsin","Lactase"],
   "Salivary amylase starts breaking starch into smaller sugars.",
   ["Lipase digests fats.","Pepsin begins protein digestion in the stomach.","Lactase splits milk sugar in the intestine."]);
  add(ap('a10','Endocrine','endocrine'),"Which glands raise blood calcium when it falls too low?",
   "Parathyroid glands",["Pineal gland","Thymus","Adrenal medulla"],
   "Parathyroid hormone raises blood calcium from bone, kidney and gut effects.",
   ["The pineal secretes melatonin.","The thymus matures T cells.","The adrenal medulla releases stress catecholamines."]);
  add(ap('a11','Skeletal','skeleton'),"Which cells break down bone matrix during remodeling?",
   "Osteoclasts",["Osteoblasts","Chondrocytes","Fibroblasts"],
   "Osteoclasts resorb bone. Hook: clasts crumble, blasts build.",
   ["Osteoblasts build new matrix.","Chondrocytes maintain cartilage.","Fibroblasts make connective tissue fibers."]);
  add(ap('a12','Immune','blood'),"Redness and warmth during inflammation come mainly from which change?",
   "Widened local blood vessels",
   ["Closed local capillaries","Fewer white blood cells","Thicker skin at the site"],
   "Vasodilation brings more warm blood and immune cells to the area.",
   ["Closing vessels would reduce blood flow.","White cells are recruited, not reduced.","Skin does not thicken as the first response."]);
  add(ap('a13','Urinary','kidney'),"In a healthy kidney, nearly all filtered glucose is normally handled in which way?",
   "Reabsorbed into the blood",
   ["Left in the final urine","Converted into urea","Stored in the bladder"],
   "The proximal tubule reclaims filtered glucose.",
   ["Glucose in urine suggests the load or tubule is abnormal.","Urea comes from protein breakdown in the liver.","The bladder stores urine, not glucose."]);
  add(ap('a14','Reproductive','endocrine'),"Which hormone surge directly triggers ovulation?",
   "Luteinizing hormone",
   ["Progesterone","Prolactin","Oxytocin"],
   "A mid-cycle luteinizing hormone surge releases the oocyte.",
   ["Progesterone dominates after ovulation.","Prolactin supports milk production.","Oxytocin drives contractions and milk letdown."]);

  /* BIOLOGY */
  var bi=function(id,t,v,f){return S(id,'biology','Biology',t,v,'Biology',f);};
  add(bi('b01','Cell transport','cell'),
   "Which mechanism can move one solute against its electrochemical gradient without directly hydrolyzing ATP at that carrier?",
   "Coupling to downhill ion flow",
   ["Facilitated diffusion by a carrier", "Passage through an open channel", "Simple diffusion through lipid"],
   "Secondary active transport uses energy stored in another gradient. Facilitated diffusion alone remains downhill.",
   ["Facilitated diffusion through a carrier still moves a solute downhill only, so it cannot push one against its gradient.", "Passage through an open channel is passive and downhill, so it cannot move a solute against its gradient.", "Simple diffusion through lipid is also downhill only and supplies no energy to move a solute against its gradient."]);
  add(bi('b02','Cells','cell'),
   "After a secretory signal sequence directs a translating ribosome to a membrane, where does the growing protein typically enter?",
   "Rough ER lumen",
   ["Mitochondrial matrix", "Golgi cisterna", "Lysosome lumen"],
   "Translation begins on a cytosolic ribosome, then the emerging chain enters the ER. Golgi processing usually comes later.",
   ["The mitochondrial matrix receives proteins targeted to mitochondria, not chains carrying a secretory signal sequence.", "The Golgi processes proteins later, after they have first entered the rough ER, so it is not the entry point.", "The lysosome is a later destination for some proteins, not the compartment a translating secretory chain first enters."]);
  add(bi('b03','Genetic material','dna'),"Which pairing correctly contrasts RNA with DNA?",
   "RNA uses uracil; DNA uses thymine",
   ["RNA is double; DNA is single","RNA has deoxyribose; DNA has ribose","RNA stores genes; DNA carries messages"],
   "Uracil replaces thymine in RNA.",
   ["DNA is usually double-stranded.","The sugars are reversed in that choice.","DNA stores genes; messenger RNA carries copies."]);
  add(bi('b04','Enzymes','cell'),
   "Why might a protein enzyme lose activity when heated well above its optimum?",
   "The active site loses its shape",
   ["The protein gains more binding sites", "The activation barrier falls further", "The substrate concentration rises"],
   "Heat can disrupt the folded protein. Lowering the barrier would generally speed the reaction.",
   ["Heating past the optimum disrupts the folded protein rather than giving it extra binding sites.", "Lowering the activation barrier would generally speed a reaction up, not cause the loss of activity described.", "Heating the enzyme does not raise the substrate concentration, so that cannot explain the lost activity."]);
  add(bi('b05','Inheritance','genetics'),"A red flower crossed with a white flower gives all pink offspring. This pattern is which of the following?",
   "Incomplete dominance",
   ["Complete dominance","Sex linkage","Polyploidy"],
   "The heterozygote is intermediate, so neither allele fully dominates.",
   ["Complete dominance would show one parent's color.","Nothing ties the trait to a sex chromosome.","Chromosome sets are not multiplied here."]);
  add(bi('b06','Macromolecules','cell'),"Which molecule has a water-loving head and water-fearing tails?",
   "Phospholipid",["Glucose","Amino acid","Nucleotide"],
   "Phospholipids form membranes because their ends behave oppositely in water.",
   ["Glucose is a small sugar.","Amino acids build proteins.","Nucleotides build nucleic acids."]);
  add(bi('b07','Microorganisms','microscope'),"Why can an antibiotic that blocks bacterial cell-wall building spare human cells?",
   "Human cells have no cell wall",
   ["Human cells have no membrane","Bacteria have no DNA","Antibiotics only work in water"],
   "The drug target exists in bacteria but not human cells.",
   ["Human cells do have membranes.","Bacteria carry DNA.","Water is not the reason for selectivity."]);
  add(bi('b08','Cell cycle','mitosis'),"DNA is copied during which part of the cell cycle?",
   "S phase",["G1 phase","Cytokinesis","Telophase"],
   "S is for synthesis: the genome is replicated before division.",
   ["G1 is growth before copying.","Cytokinesis splits the cytoplasm.","Telophase reforms nuclei after separation."]);

  /* CHEMISTRY */
  var ch=function(id,t,v,f){return S(id,'chemistry','Chemistry',t,v,'Chemistry',f);};
  add(ch('c01','Atomic structure','atom','atomic-mass'),"Sodium-23 has atomic number 11. How many neutrons does it have?",
   "12",["11","23","34"],
   "Mass number minus protons: 23 - 11 = 12 neutrons.",
   ["11 is the proton count.","23 is protons plus neutrons.","That adds instead of subtracting."]);
  add(ch('c02','Ions','atom'),"An atom that gains electrons becomes which of the following?",
   "An anion",["A cation","An isotope","A neutron"],
   "Extra electrons make a negative anion. Hook: a cation is pawsitive; an anion is negative.",
   ["Cations lose electrons and are positive.","Isotopes differ in neutrons.","A neutron is a particle, not an ion."]);
  add(ch('c03','Periodic table','periodic'),
   "What do neutral lithium, sodium and potassium atoms have in common?",
   "One valence electron",
   ["Two occupied shells", "Seven valence electrons", "A complete valence shell"],
   "Each alkali metal has a single outer electron. The number of occupied shells increases down this group.",
   ["The occupied shell count grows down the group, from two for lithium to three for sodium and four for potassium.", "These alkali metals each have one valence electron, not seven, which is the count for halogens.", "A single outer electron means the valence shell is far from complete, not complete."]);
  add(ch('c04','Periodic table','periodic'),"Noble gases are unreactive mainly because they have which feature?",
   "A full outer electron shell",
   ["No electrons at all","Only one proton each","The largest nuclei known"],
   "A full valence shell gives little reason to gain, lose or share electrons.",
   ["They have electrons.","Proton counts vary across the group.","Reactivity here is about electrons, not record size."]);
  add(ch('c05','Mixtures','ph-scale'),"Which is a homogeneous mixture?",
   "Salt dissolved in water",
   ["Sand stirred into water","Oil floating on vinegar","A bowl of mixed nuts"],
   "Dissolved salt water is uniform throughout.",
   ["Sand settles into separate parts.","Oil and vinegar separate into layers.","Nuts remain visibly different pieces."]);
  add(ch('c06','Reaction types','bonds'),"2H2O -> 2H2 + O2 is which reaction type?",
   "Decomposition",["Synthesis","Combustion","Neutralization"],
   "One substance breaks into two, so it decomposes.",
   ["Synthesis joins substances into one.","No fuel burns in oxygen here.","No acid and base react."]);
  add(ch('c07','Energy in reactions','bonds'),"A cold pack feels cold because its reaction does which of the following?",
   "Absorbs heat from surroundings",
   ["Releases heat to surroundings","Creates cold as a substance","Stops all particle motion"],
   "An endothermic reaction takes in heat.",
   ["Releasing heat is exothermic and feels warm.","Cold is not a substance produced.","Particles still move."]);
  add(ch('c08','States of matter','atom'),"A gas is far more compressible than a liquid because gas particles have which feature?",
   "Large spaces between them",
   ["No motion at all","Fixed crystal positions","Stronger bonds to a container"],
   "Compression mainly removes empty space between gas particles.",
   ["Gas particles move rapidly.","Fixed positions describe many solids.","Container bonds do not explain compressibility."]);
  add(ch('c09','Balancing','bonds','coefficient'),
   "Choose the smallest whole-number coefficients for N₂ + H₂ → NH₃.",
   "1, 3, 2",
   ["1, 2, 2", "2, 3, 2", "2, 6, 4"],
   "Two ammonia molecules require two nitrogen and six hydrogen atoms. The 2, 6, 4 set balances but is twice the minimum.",
   ["These coefficients give only 4 hydrogen atoms on the left but 6 in the two ammonia molecules on the right.", "These coefficients give 4 nitrogen atoms on the left but only 2 on the right, so nitrogen is unbalanced.", "These coefficients do balance the atoms, but every one is twice the smallest possible value."]);
  add(ch('c10','Acids and bases','ph-scale'),"Blue litmus paper turns red in a sample. The sample is most likely which of the following?",
   "Acidic",["Basic","Neutral","Saturated"],
   "Acids turn blue litmus red.",
   ["Bases turn red litmus blue.","Neutral samples leave the color.","Saturation is about dissolved amount, not litmus color."]);

  /* SCIENTIFIC REASONING, TEAS only */
  var sr=function(id,t,v){return S(id,'reasoning','Scientific Reasoning',t,v,null);};
  add(sr('s01','Accuracy and precision','experiment'),"A scale reads 10.2, 10.2, and 10.2 grams for a mass known to be 12.0 grams.\n\nThe readings are which of the following?",
   "Precise but not accurate",
   ["Accurate but not precise","Both accurate and precise","Neither accurate nor precise"],
   "They agree with each other but miss the true value.",
   ["Accuracy would center on 12.0.","The true value is missed every time.","Repeated identical readings are precise."]);
  add(sr('s02','Replication','experiment'),"Why repeat an experiment with more trials?",
   "To see if the result is reliable",
   ["To guarantee the hypothesis","To remove the control group","To change every variable"],
   "Replication shows whether a result was a fluke.",
   ["Repetition can disprove a hypothesis too.","Controls stay necessary.","Changing everything destroys the comparison."]);
  add(sr('s03','Logic','experiment'),"If a sample contains starch, iodine turns dark. A sample did not contain starch.\n\nWhat must be true?",
   "Nothing certain about its color",
   ["It must turn dark anyway","It must contain protein","Iodine cannot be used again"],
   "The rule says what starch does; other substances might also darken iodine. Do not flip an if-then rule.",
   ["No starch gives no guarantee of darkening.","Protein was never mentioned.","Reusing iodine is not addressed."]);
  add(sr('s04','Extrapolation','line-graph'),"Enzyme activity rises from 10 to 40 degrees, then the graph stops. A student predicts it will keep rising to 90 degrees.\n\nThe chief problem is which of the following?",
   "Extrapolating far beyond the data",
   ["Using a line graph at all","Measuring temperature in degrees","Having a dependent variable"],
   "Enzymes denature at high heat; trends can break outside measured ranges.",
   ["A line graph fits continuous temperature.","Degrees are a proper unit.","Activity is rightly the measured outcome."]);
  add(sr('s05','Graph axes','coordinate'),"In a graph of light hours given to plants against height measured, height belongs on which axis?",
   "Vertical y-axis",["Horizontal x-axis","Title line only","Legend only"],
   "The measured outcome, the dependent variable, goes on y.",
   ["Light hours, the changed factor, goes on x.","A title cannot plot values.","A legend explains symbols, not data position."]);
  add(sr('s06','Controls','experiment'),"Two plant groups get different fertilizer, but one also gets more sunlight. Heights differ.\n\nWhy is the conclusion weak?",
   "Two variables changed at once",
   ["Plants cannot be measured","Fertilizer has no units","Sunlight is always a control"],
   "Either fertilizer or sunlight could explain the difference.",
   ["Height is measurable.","Fertilizer can be measured by mass or volume.","Sunlight was not held constant here."]);

  /* ENGLISH, GRAMMAR, VOCABULARY */
  add(E('e01','english',CO,'Comma splices','punctuation','Grammar'),
   "Which sentence fixes the comma splice 'The lab called, we charted the result'?",
   "The lab called; we charted the result.",
   ["The lab called, we charted it quickly.","The lab called we charted the result.","The lab, called we charted the result."],
   "A semicolon can join two complete sentences; a comma alone cannot.",
   ["That keeps the comma splice.","That creates a run-on with no punctuation.","That comma splits the subject from its verb."]);
  add(E('e02','english',KL,'Pronoun agreement','grammar','Grammar'),
   "Which sentence has correct pronoun agreement?",
   "The team submitted its schedule.",
   ["The nurses submitted its schedule.","Both samples lost its label.","The clinic changed it's hours today."],
   "Team acts as one unit here, so its fits. Exam trap: find the true antecedent first.",
   ["Nurses is plural, so the pronoun should be their.","Both samples is plural, so its does not agree.","It's means it is; the possessive is its."]);
  add(E('e03','grammar',CO,'Fewer and less','grammar','Grammar'),
   "Choose the correct word: The unit had ___ interruptions and less noise today.",
   "fewer",["less","fewest noise","more less"],
   "Interruptions can be counted, so fewer; noise is an amount, so less.",
   ["Less fits uncountable amounts.","That phrase does not fit the blank.","More less is not standard English."]);
  add(E('e04','grammar',CO,'Lay and lie','grammar','Grammar'),
   "Choose the correct verb: Please ___ the chart on the desk.",
   "lay",["lie","lain","lying"],
   "Lay takes an object: you lay something down.",
   ["Lie means recline and takes no object.","Lain needs a helping verb.","Lying does not fit the command."]);
  add(E('e05','grammar',CO,'Accept and except','grammar','Grammar'),
   "Choose the correct word: Everyone ___ the night nurse attended.",
   "except",["accept","accepted","expect"],
   "Except means leaving out; accept means receive.",
   ["Accept would mean everyone received the nurse.","Accepted is the wrong verb form and meaning.","Expect means anticipate."]);
  add(E('e06','grammar',CO,'Then and than','grammar','Grammar'),
   "Choose the correct word: This route is shorter ___ the highway.",
   "than",["then","that then","then than"],
   "Comparisons use than; then marks time.",
   ["Then would signal sequence, not comparison.","That phrase is ungrammatical here.","Only one comparison word is needed."]);
  add(E('e07','english',KL,'Parallel structure','grammar','Grammar'),
   "Which sentence is parallel?",
   "She checked, labeled, and stored samples.",
   ["She checked, labeling, and stored samples.","She checked, labels, and storing samples.","She checking, labeled, and stores samples."],
   "Checked, labeled and stored share one verb form.",
   ["Labeling breaks the past-tense list.","Labels and storing mix forms.","Checking and stores do not match labeled."]);
  add(E('e08','english',KL,'Active voice','grammar','Grammar'),
   "Which revision is in active voice?",
   "The pharmacist verified the order.",
   ["The order was verified by pharmacy.","Verification of the order was done.","The order had been verified already."],
   "The actor, the pharmacist, performs the verb directly.",
   ["Was verified is passive.","Was done hides the actor.","Had been verified is passive."]);
  add(E('e09','english',KL,'Redundancy','grammar','Grammar'),
   "Which sentence removes redundancy without losing meaning?",
   "The two samples matched.",
   ["Both of the two samples matched each other.","The pair of two samples both matched.","Each of the two samples matched together."],
   "Two already says pair and both; matched needs no helper.",
   ["Both, two and each other repeat one idea.","Pair, two and both stack up.","Together adds nothing to matched."]);
  add(E('e10','english',CO,'Spelling','grammar','Grammar'),
   "Which word is spelled correctly?",
   "Accessible",["Accessable","Accesible","Accessibel"],
   "Accessible keeps double c, double s, and ends -ible.",
   ["This word takes -ible, not -able.","That drops an s.","That reverses the final letters."]);
  add(E('v01','vocab',VA,'Medical vocabulary','vocab-cards','Vocabulary'),
   "A patient lying supine is in which position?",
   "On the back, face up",
   ["On the stomach, face down","Sitting upright in a chair","Lying on the left side"],
   "Supine is face up. Hook: supine shows the spine to the bed; prone is face down.",
   ["Face down is prone.","Upright sitting is not supine.","Side-lying is lateral."]);
  add(E('v02','vocab',VA,'Medical vocabulary','vocab-cards','Vocabulary'),
   "A patent airway is one that is which of the following?",
   "Open and unobstructed",
   ["Closed by swelling","Covered with a dressing","Measured every hour"],
   "In health care, patent means open, not a legal patent.",
   ["Closed is obstructed or occluded.","A dressing does not define patency.","Monitoring frequency is unrelated."]);
  add(E('v03','vocab',VA,'Vocabulary','vocab-cards','Vocabulary'),
   "To exacerbate symptoms is to do which of the following?",
   "Make them worse",
   ["Make them milder","Measure them twice","Explain them clearly"],
   "Exacerbate means worsen; alleviate is the opposite direction.",
   ["Making milder is alleviating.","Measuring is assessing.","Explaining does not change severity."]);
  add(E('v04','vocab',VA,'Medical vocabulary','vocab-cards','Vocabulary'),
   "Unilateral weakness affects which of the following?",
   "One side of the body",
   ["Both sides equally","Only the lower legs","The whole body at once"],
   "Uni- means one and lateral means side.",
   ["Both sides is bilateral.","Unilateral names a side, not only legs.","Whole-body weakness is generalized."]);

  var cards = [
    ['y-card-index','reading','Text features','Contents, index, glossary: which job each?','Contents lists chapters in order. An index finds a topic on every page. A glossary defines terms.','passage'],
    ['y-card-axis','reading','Misleading graphics','First check on any bar graph?','Read the axis start and scale before comparing bar heights. A cut axis can make a small gap look huge.','bar-graph'],
    ['y-card-reverse-percent','math','Percents','Sale price after a discount: how do you get the original?','Divide by the percent still being paid. After 20 percent off, divide by 0.80. Never add 20 percent of the sale price.','percent-grid'],
    ['y-card-average-speed','math','Rates','Average speed for a round trip?','Total distance divided by total time. Averaging the two speeds is the trap.','line-graph'],
    ['y-card-tissues','ap','Tissues','Four tissue types in one line?','Epithelial covers, connective supports, muscular contracts, nervous signals.','cell'],
    ['y-card-feedback','ap','Homeostasis','Positive versus negative feedback?','Negative reverses a change. Positive amplifies it until an endpoint, like oxytocin in childbirth.','endocrine'],
    ['y-card-breathing','ap','Respiratory','What chiefly drives faster breathing?','Rising carbon dioxide and the acidity it creates, sensed in the medulla.','lungs'],
    ['y-card-ions','chemistry','Ions','Cation or anion?','A cation is pawsitive after losing electrons. An anion gained electrons and is negative.','atom'],
    ['y-card-active','biology','Cell transport','Active transport in one line?','ATP plus a membrane protein moves substances against their gradient.','cell'],
    ['y-card-precision','reasoning','Measurement','Precise but not accurate?','Readings agree with each other but miss the true value, like a miscalibrated scale.','experiment'],
    ['y-card-comma-splice','grammar','Sentence boundaries','Two complete sentences need what?','A period, a semicolon, or a comma plus a coordinating conjunction. A comma alone is a splice.','punctuation'],
    ['y-card-supine','vocab','Medical vocabulary','Supine versus prone?','Supine is on the back, face up. Prone is on the stomach, face down.','vocab-cards']
  ].map(function(r){return{id:r[0],category:r[1],subcategory:r[2],tag:r[2],level:'intermediate',
    front:r[3],back:r[4],visual:r[5],exam:r[1]==='reasoning'?['TEAS']:['TEAS','HESI']};});

  var glossary = [
    ['index','An alphabetical list at the back of a book giving every page where a topic appears.'],
    ['qualitative','Describing research based on experiences, interviews and themes rather than numerical measurement.'],
    ['epithelial tissue','Tissue that covers body surfaces and lines hollow organs and cavities.'],
    ['positive feedback','A loop in which a response amplifies the original change until an endpoint is reached.'],
    ['parasympathetic','The autonomic division that favors rest, digestion and energy conservation.'],
    ['cochlea','The spiral inner-ear structure whose hair cells convert vibration into nerve signals.'],
    ['active transport','Movement across a membrane against a gradient, using ATP and a membrane protein.'],
    ['anion','A negatively charged ion formed when an atom gains electrons.'],
    ['cation','A positively charged ion formed when an atom loses electrons.'],
    ['supine','Lying on the back with the face up.'],
    ['patent','Open and unobstructed, as in a patent airway.'],
    ['exacerbate','To make a condition or symptom worse.']
  ].map(function(r){return{term:r[0],def:r[1],aliases:[]};});

  /* New formula and method cards, shown beside the problems. */
  var F = [
    ['exponent-quotient','Fractions and numbers','Dividing powers, same base','aᵐ / aⁿ = aᵐ⁻ⁿ for a ≠ 0','Same base, so exponents subtract.'],
    ['gallons-cups','Conversions','Gallons, quarts and cups','cups = US gallons × 4 quarts/gallon × 4 cups/quart','Chain the conversions so units cancel.'],
    ['remainder-fraction','Fractions and numbers','Fraction of a remainder','remainder = starting count × (1 − first fraction) × (1 − second fraction)','Remainder means the second fraction has a smaller whole.'],
    ['percent-whole','Percents','Finding the whole','whole = part/(percent/100)','Use when the percent and part are known. After a discount, p is the percent still paid.'],
    ['miles-feet','Conversions','Miles and feet','1 mile = 5,280 feet','Miles to feet: multiply. Feet to miles: divide.'],
    ['like-terms','Algebra','Combining like terms','Add coefficients only when the variable parts match exactly.','Constants combine with constants, never with x terms.'],
    ['variables-both-sides','Algebra','Variables on both sides','Move variable terms to one side and constants to the other, then divide.','Undo each move on both sides so the equation stays balanced.'],
    ['fraction-decimal','Fractions and numbers','Fraction to decimal','Decimal = numerator ÷ denominator','The fraction bar means division.'],
    ['decimal-fraction','Fractions and numbers','Decimal to fraction','Write the decimal over its place value, then simplify.','Tenths over 10, hundredths over 100, thousandths over 1,000.'],
    ['perimeter','Geometry','Perimeter of a rectangle','P = 2l + 2w','P is distance around. Area, length times width, is a different question.'],
    ['mean-missing','Data and graphs','Missing mean value','Needed total = target mean × count; missing = needed total − known sum','Build the whole total first.'],
    ['graph-choice','Data and graphs','Choosing a graph','Touching bars count number intervals. Joined points show change over time. Slices show parts of a whole. Paired dots compare two variables.','Match the graph to the kind of data, not the topic.'],
    ['unit-rate','Ratios, rates and proportions','Unit price','Unit price = total price ÷ number of units','Lower price for one unit is the better buy.'],
    ['at-least','Algebra','At least problems','Find what is still needed, divide by pack size, and round up if any remainder remains.','Rounding down leaves you short.'],
    ['absolute-value','Fractions and numbers','Absolute value','|x| is the distance of x from zero.','Work inside the bars first, then take the distance.'],
    ['atomic-mass','Science calculations','Neutrons from mass number','Neutrons = mass number − atomic number','Atomic number is protons. Mass number is protons plus neutrons.']
  ];
  if (g.QUIZ_FORMULAS) F.forEach(function(r){
    if (!g.QUIZ_FORMULAS.formulas.some(function(f){return f.id===r[0];}))
      g.QUIZ_FORMULAS.formulas.push({id:r[0],group:r[1],name:r[2],formula:r[3],vars:r[4]});
  });

  /* Worked solutions for the earlier expansion math and every new
     math item, so no math question is left without a method. */
  function sol(ask,setup,steps,check,remember){return{ask:ask,setup:setup,steps:steps,check:check,remember:remember,verify:[]};}
  var SOL = {
    'x-m01': sol('Percent increase from 80 to 92.','(92 - 80) / 80 x 100',['Change is 12.','12 / 80 = 0.15.','0.15 x 100 = 15 percent.'],'80 x 1.15 = 92.','Divide by the original.'),
    'x-m02': sol("Solve 4x − 9 = 23.","x = (c + b)/a for ax − b = c",["Add 9 and divide 32 by 4. Ignoring the subtraction gives 23/4 = 5.75."],'',''),
    'x-m03': sol('Scale 3 grams in 250 mL to 1,000 mL.','3/250 = x/1000',['1,000 is 4 times 250.','Multiply salt by 4.','x = 12 grams.'],'12/1000 simplifies to 3/250.','Same strength, same ratio.'),
    'x-m04': sol("Compute 4/5 − 1/3.","a/b − c/d = (ad − bc)/(bd)",["Use 12/15 − 5/15 = 7/15. The 11/15 error leaves the numerator of the second term unscaled."],'',''),
    'x-m05': sol('Split 35 in a 3 to 2 ratio.','35 / (3 + 2) = 7 per part',['Five parts total.','Each part is 7.','Laptops are 3 x 7 = 21.'],'21 + 14 = 35.','Add ratio parts first.'),
    'x-m06': sol('Solve -3x > 12.','x < 12 / -3',['Divide by -3.','Dividing by a negative flips the sign.','x < -4.'],'Try -5: 15 > 12.','Negative division flips inequalities.'),
    'x-m07': sol("Evaluate 8 + 3 × 4² − 6.","a + b × c² − d = a + b × c × c − d",["Square first to get 16, then compute 8 + 48 − 6. The value 26 uses 4 × 2 in place of 4²."],'',''),
    'x-m08': sol('35 percent of 240.','0.35 x 240',['35 percent is 0.35.','0.35 x 240 = 84.'],'84 / 240 = 0.35.','Percent of means multiply.'),
    'x-m09': sol('Order negatives, 1/3 and 0.8.','-1.5, -0.25, 0.33, 0.8',['Convert 1/3 to about 0.33.','Negatives come first, farther from zero first.','Then positives in size order.'],'Read left to right on a number line.','More negative means smaller.'),
    'x-m10': sol('Discount then tax on $60.','60 x 0.75 x 1.08',['Sale price is $45.','Tax is 8 percent of 45, or $3.60.','Total is $48.60.'],'48.60 / 1.08 = 45.','Tax the sale price.'),
    'x-m11': sol('Estimate 49.7 x 6.1.','50 x 6',['Round 49.7 to 50.','Round 6.1 to 6.','Estimate 300.'],'Exact value is near 303.','Friendly numbers, not wild ones.'),
    'x-m12': sol('Speed for 54 km in 2.25 hours.','54 / 2.25',['Distance divided by time.','54 / 2.25 = 24 km/h.'],'24 x 2.25 = 54.','Speed is distance over time.'),
    'x-m13': sol('Mean of five scores.','430 / 5',['Sum is 430.','Divide by 5 scores.','Mean is 86.'],'86 x 5 = 430.','Mean uses every value.'),
    'x-m14': sol("Find the median of 5, 8, 12, 4, 19 and 24.","even median = sum of middle two sorted values / 2",["The sorted middle pair is 8 and 12. Its average is 10. The sum 72 divided by 6 gives the mean, 12."],'',''),
    'x-m15': sol('2.75 liters to milliliters.','2.75 x 1,000',['One liter is 1,000 mL.','2.75 x 1,000 = 2,750 mL.'],'2,750 / 1,000 = 2.75.','Smaller unit, larger number.'),
    'x-m16': sol('Circle area, radius 5.','3.14 x 5^2',['Square the radius: 25.','3.14 x 25 = 78.5 square cm.'],'78.5 / 3.14 = 25.','Area squares the radius.'),
    'x-m17': sol('Hypotenuse with legs 9 and 12.','9^2 + 12^2 = c^2',['81 + 144 = 225.','Square root of 225 is 15.'],'15^2 = 225.','Right triangles only.'),
    'x-m18': sol("Morning traffic was 38 visitors, afternoon 51 and evening 27. How many more arrived in the afternoon than evening?","difference = larger count − smaller count",["Subtract 27 from 51. Comparing afternoon with morning instead gives 13."],'',''),
    'x-m19': sol("A line fitting a scatterplot passes through (2,66) and (6,78). What is the predicted change per extra hour studied?","slope = change in score / change in hours",["The expected rise of 12 spans four hours, so the gain per hour is 3. Twelve is the full rise."],'',''),
    'x-m20': sol('0.4 grams to milligrams.','0.4 x 1,000',['One gram is 1,000 mg.','0.4 x 1,000 = 400 mg.'],'400 / 1,000 = 0.4.','Move the decimal three places.'),
    'x-m21': sol('Box volume 8 by 5 by 4.','8 x 5 x 4',['Base is 40.','Times height 4 is 160 cubic cm.'],'160 / 4 = 40.','Volume uses three dimensions.'),
    'x-m22': sol('30 Celsius to Fahrenheit.','30 x 9/5 + 32',['30 x 1.8 = 54.','Add 32.','86 degrees Fahrenheit.'],'(86 - 32) x 5/9 = 30.','Multiply first, add 32 last.'),
    'x-m23': sol("Find the range of 43, 57, 48, 61 and 51.","range = maximum − minimum",["Subtract 43 from 61. The value 13 uses 48 in place of the minimum."],'',''),
    'x-m24': sol('Evaluate 3x - 2 at x = 6.','3(6) - 2',['Multiply first: 18.','Subtract 2.','y = 16.'],'16 + 2 = 18 = 3(6).','Substitute, then order of operations.'),
    'y-m01': sol("A box has 27 blue pens, representing 18% of its contents. How many pens are there?","whole = part/(percent/100)",["Divide 27 by 0.18 to get 150. The other 123 pens are only the nonblue group."],'',''),
    'y-m02': sol('Original price when $64 remains after 20 percent off.','64 / 0.80',['You pay 80 percent.','64 / 0.80 = 80.'],'20 percent of 80 is 16; 80 - 16 = 64.','Divide by the percent still paid.'),
    'y-m03': sol('Meal plus 15 percent tip.','46 + 0.15(46)',['Tip is $6.90.','Add the meal.','Total $52.90.'],'52.90 / 1.15 = 46.','Total means add the tip back.'),
    'y-m04': sol('2.5 miles in feet.','2.5 x 5,280',['2 miles is 10,560 feet.','Half a mile is 2,640.','Total 13,200 feet.'],'13,200 / 5,280 = 2.5.','One mile is 5,280 feet.'),
    'y-m05': sol('Combine like terms.','(5x - 2x) + (3 + 7)',['x terms give 3x.','Constants give 10.','3x + 10.'],'At x = 1, both forms give 13.','Only matching terms merge.'),
    'y-m06': sol('Variables on both sides.','5x - 2x = 14 + 4',['Subtract 2x from both sides.','Add 4: 3x = 18.','x = 6.'],'30 - 4 = 12 + 14.','Gather variables, then constants.'),
    'y-m07': sol('7/8 as a decimal.','7 / 8',['Fraction bar means division.','7 / 8 = 0.875.'],'0.875 x 8 = 7.','Top divided by bottom.'),
    'y-m08': sol('0.45 as a simplified fraction.','45/100 = 9/20',['Hundredths go over 100.','Divide top and bottom by 5.','9/20.'],'9 / 20 = 0.45.','Place value names the denominator.'),
    'y-m09': sol('Perimeter of 13 by 7.','2(13) + 2(7)',['Two lengths make 26.','Two widths make 14.','Perimeter 40 cm.'],'13 + 7 + 13 + 7 = 40.','Perimeter goes all the way around.'),
    'y-m10': sol('Circumference from diameter 10.','3.14 x 10',['Diameter times pi, or radius 5 in 2 pi r.','31.4 cm.'],'31.4 / 3.14 = 10.','Do not use diameter as radius.'),
    'y-m11': sol('Fifth score for a mean of 84.','84 x 5 - 331',['Needed total is 420.','Known sum is 331.','Missing score is 89.'],'331 + 89 = 420.','Build the total first.'),
    'y-m12': sol('Graph for score ranges.','Counts across touching ranges',['Data are grouped in number intervals.','Intervals touch each other.','That is a histogram.'],'Time would call for a line instead.','Match graph to data type.'),
    'y-m13': sol('Compare unit prices.','5.00 / 20 = 0.25',['20 ounces costs $0.25 each.','The others cost $0.30 or $0.35 each.','The 20-ounce pack wins.'],'0.25 x 20 = 5.00.','Price divided by units.'),
    'y-m14': sol("A pantry uses one quarter of 320 cans and then half the remainder. How many are left?","remainder = starting count × (1 − first fraction) × (1 − second fraction)",["After 80 are used, 240 remain. Half of 240 is 120. Taking both fractions of 320 would leave 80."],'',''),
    'y-m15': sol("How many US cups make 2.5 US gallons?","cups = US gallons × 4 quarts/gallon × 4 cups/quart",["Each gallon contains 16 cups, giving 40. The value 20 counts pints."],'',''),
    'y-m16': sol('Packs needed to reach at least 150.','(150 - 42) / 12',['Need 108 more.','108 / 12 = 9 packs.'],'42 + 108 = 150.','Subtract stock first; round up if needed.'),
    'y-m17': sol("A runner travels 6 miles in one hour and 6 miles in two hours. What is the average speed over the trip?","average speed = total distance / total elapsed time",["Twelve miles in three hours gives 4 mph. The simple mean of the two speeds, 4.5, gives the legs equal time weights when their durations differ."],'',''),
    'y-m18': sol("Evaluate 2⁶ ÷ 2³.","aᵐ / aⁿ = aᵐ⁻ⁿ for a ≠ 0",["Cancel three factors of two to leave 2³ = 8. Dividing exponents instead gives 2² = 4."],'',''),
    'y-m19': sol('Absolute values.','8 + 7',['|-8| = 8.','3 - 10 = -7, whose distance is 7.','Total 15.'],'Both distances are positive.','Inside the bars first.'),
    'y-m20': sol('Evening students in a circle graph.','0.22 x 300',['Named parts total 78 percent.','Evening is 22 percent.','22 percent of 300 is 66.'],'66 / 300 = 0.22.','Percent left, then people.')
  };
  g.QUIZ_SOLUTIONS = Object.assign({}, g.QUIZ_SOLUTIONS || {}, SOL);

  /* Eight fresh alternate-format drills, appended so existing
     drill order and progress stay put. */
  var drills = [
    { type:'multi', label:'Multiple select · Reading', q:'Select all that apply. Which features help a reader locate information in a textbook?',
      options:['Index','Table of contents','Headings','Author photograph','Page color'],
      correct:[0,1,2], why:'An index, contents and headings all point to locations. A photograph and page color do not.' },
    { type:'multi', label:'Multiple select · Science', q:'Select all that apply. Which are tissue types?',
      options:['Epithelial','Connective','Muscular','Skeletal fluid','Nervous'],
      correct:[0,1,2,4], why:'Epithelial, connective, muscular and nervous are the four tissue types.' },
    { type:'numeric', label:'Fill in the blank · Math', q:'Formula: whole = part divided by percent as a decimal. 18 is 15 percent of what number? Type the number.',
      answer:120, unit:'', why:'18 divided by 0.15 is 120.' },
    { type:'numeric', label:'Fill in the blank · Math', q:'Formula: 1 mile = 5,280 feet. Type the feet in 2.5 miles.',
      answer:13200, unit:'feet', why:'2.5 x 5,280 = 13,200 feet.' },
    { type:'ordered', label:'Ordered response · Reading', q:'Tap in order: check the label, seal the sample, log the time, rack the tube. The directions say the label check is prior to sealing, and logging is subsequent.',
      options:['Rack the tube','Seal the sample','Check the label','Log the time'],
      correct:[2,1,3,0], why:'Prior to means before; subsequent means after.' },
    { type:'ordered', label:'Ordered response · Science', q:'Tap in order: air traveling to gas exchange.',
      options:['Alveoli','Trachea','Bronchi','Nasal cavity'],
      correct:[3,1,2,0], why:'Nasal cavity, trachea, bronchi, then alveoli where exchange happens.' },
    { type:'hotspot', label:'Hot spot · Lungs', scene:'lungs', q:'Click the marker on the branching airways that carry air into the lungs.',
      markers:[[50,12],[50,34],[24,58],[50,90]], names:['Trachea','Bronchi','Lung tissue','Diaphragm'], correct:1, why:'Marker 2 is the branching bronchi. Marker 1 is the trachea, 3 is lung tissue, and 4 is the diaphragm.' },
    { type:'hotspot', label:'Hot spot · Cell', scene:'cell', q:'Click the marker on the cell boundary that controls what enters and leaves.',
      markers:[[50,50],[82,24],[18,78],[50,8]], names:['Nucleus','Mitochondrion','Cytoplasm','Cell membrane'], correct:3, why:'Marker 4 sits on the cell membrane. Marker 1 is the nucleus; the others are internal structures.' }
  ];
  g.TEAS_TYPE_DRILLS = (g.TEAS_TYPE_DRILLS || []).concat(drills);

  g.TEAS_CONTENT_FREE_GUIDES = { questions: Q, flashcards: cards, glossary: glossary };
})(typeof window !== 'undefined' ? window : globalThis);
