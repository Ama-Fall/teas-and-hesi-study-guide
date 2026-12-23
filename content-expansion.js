'use strict';
/* Dec 14, 2026 expansion. Closest lawful match to the real tests:
   every item maps to an official ATI TEAS 7 subcategory (ATI content
   outline / exam details) and/or an Elsevier HESI A2 section, at
   realistic difficulty, in entirely original words. No real exam,
   ATI, Elsevier, NurseHub or other paid question, passage, explanation
   or video content was copied or paraphrased. Facts checked against
   open references: OpenStax Anatomy and Physiology / Biology /
   Chemistry / Elementary Algebra, Khan Academy, LibreTexts,
   MedlinePlus, Purdue OWL grammar, PubChem periodic table.
   Alternate TEAS formats (select all that apply, ordered response,
   fill in the numeric answer, hot-spot style location) also get a dedicated
   graded drill mode (TEAS_TYPE_DRILLS) with the real interactions. */
(function (g) {
  var Q = [], n = 0;
  // add(meta, question, correct, [3 distractors], why, [3 why-wrong])
  // Answer position rotates 0..3 so stored positions are balanced;
  // the engine also shuffles display order.
  function add(m, q, correct, d, why, w) {
    var pos = n % 4; n++;
    var choices = d.slice(); choices.splice(pos, 0, correct);
    var wrong = w.slice(); wrong.splice(pos, 0, null);
    Q.push(Object.assign({ id: m.id, level: m.level || 'intermediate', q: q,
      choices: choices, answer: pos, why: why, wrong: wrong }, m.extra || {},
      { category: m.c, subcategory: m.s, topic: m.t, exam: m.e || ['TEAS','HESI'],
        visual: m.v, teasSection: m.ts, hesiSection: m.hs, hesiTopic: m.t,
        formulaId: m.f }));
  }
  var R = function(id,s,t,v){return{id:'x-'+id,c:'reading',s:s,t:t,v:v||'passage',ts:'Reading',hs:'Reading Comprehension'};};
  var M = function(id,s,t,v,f){return{id:'x-'+id,c:'math',s:s,t:t,v:v,ts:'Math',hs:'Mathematics',f:f};};
  var S = function(id,c,s,t,v,hs,f){return{id:'x-'+id,c:c,s:s,t:t,v:v,ts:'Science',hs:hs,f:f,e:hs?['TEAS','HESI']:['TEAS']};};
  var E = function(id,c,s,t,v,hs){return{id:'x-'+id,c:c,s:s,t:t,v:v||'grammar',ts:'English & Language Usage',hs:hs};};
  var KI='Key Ideas and Details', CS='Craft & Structure', IK='Integration of Knowledge & Ideas',
      NA='Number & Algebra', MD='Measurement & Data', AP='Human Anatomy & Physiology',
      CO='Conventions of Standard English', KL='Knowledge of Language', VA='Vocabulary Acquisition';

  /* ---- READING: passages, directions, charts, paired sources ---- */
  add(R('r01',KI,'Summary'),
   "A city library tested three ways to cut late returns. Reminder texts two days before the due date reduced late items by 31 percent. Larger fines reduced them by 6 percent but also reduced new card sign-ups. A grace period changed almost nothing. The library kept the texts and dropped the larger fines. Which summary accurately links the trial results to a decision?",
   "The library retained texts after the largest reduction",
   ["The library retained fines after a modest improvement", "The library dropped texts when sign-ups declined", "The library chose a grace period over a smaller fine"],
   "Texts produced the 31% drop and were kept. Fines produced only 6% and were dropped. The fate of the grace period is unspecified.",
   ["The larger fines were dropped, not retained, even though they gave a modest 6 percent improvement.", "The texts were kept, and it was the larger fines, not the texts, that coincided with declining new card sign-ups.", "The grace period changed almost nothing and was never chosen over a fine; the library kept the reminder texts."]);
  add(R('r02',KI,'Directions'),
   "DIRECTIONS: Shake the bottle for 10 seconds. Spray from 15 centimeters away. Wait 2 minutes, then wipe with a dry cloth. Do not use on unsealed wood. Repeat only if the surface is still sticky.\n\nAccording to the directions, when should the spray be applied a second time?",
   "Only if the surface remains sticky after wiping",
   ["Every two minutes until the bottle is empty","Before shaking the bottle for ten full seconds","Whenever the surface is made of unsealed wood"],
   "The last line allows a repeat only for a still-sticky surface.",
   ["Two minutes is the waiting time, not a respray schedule.","Shaking comes first, before any spraying.","Unsealed wood is the surface the label forbids."]);
  add(R('r03',KI,'Chart','bar-graph'),
   "CHART — Flu shots given at a clinic: September 240, October 410, November 365, December 190, January 120.\n\nIn which month did the clinic give the second-highest number of flu shots?",
   "November, with 365 shots given",
   ["September, with 240 shots given","October, with 410 shots given","December, with 190 shots given"],
   "October is highest at 410; November's 365 is next.",
   ["240 is below both October and November.","410 is the highest value, not the second-highest.","190 is the second-lowest value on the chart."]);
  add(R('r04',KI,'Sequence'),
   "To calibrate the scale, Priya first removed everything from the pan. Next she pressed zero until the display blinked. Then she placed the 500-gram weight in the center and waited for the reading to steady. Finally she recorded the reading in the log.\n\nWhat did Priya do immediately before recording the reading?",
   "Waited for the reading to steady with the weight centered",
   ["Pressed zero until the display on the scale blinked","Removed everything that was sitting in the pan","Wrote the 500-gram weight's number in the log book"],
   "Steadying the reading is the step right before the final log entry.",
   ["Zeroing happened earlier, before the weight went on.","Clearing the pan was the very first step.","Recording is the final step itself, not the one before it."]);
  add(R('r05',KI,'Inference'),
   "A bakery put the same amount of flour into its products in two quarters. Smaller bags cost more per kilogram but reduced spoilage. Total spending fell. What accounts for the savings if these were the only changes?",
   "The cost of waste avoided exceeded the price premium",
   ["The price premium exceeded the value of avoided waste", "The bakery used less flour in its finished products", "The supplier cut the unit price for smaller bags"],
   "Use stayed fixed and the unit cost rose. Spending can fall here only if the savings from buying less excess flour outweigh the premium.",
   ["If the price premium had exceeded the value of the avoided waste, total spending would have risen, not fallen.", "The stem says the bakery put the same amount of flour into its products, so using less flour cannot explain the savings.", "The supplier did not cut the price; the smaller bags actually cost more per kilogram."]);
  add(R('r06',KI,'Locating information'),
   "NOTICE: The pool opens at 6 a.m. Lap lanes are reserved for adults until 9 a.m. Swim lessons run 9 to 11 a.m. on Tuesdays and Thursdays. The diving board closes whenever only one lifeguard is on duty.\n\nAccording to the notice, when is the diving board closed?",
   "Whenever only one lifeguard is on duty",
   ["Every morning before nine o'clock sharp","During Tuesday and Thursday swim lessons","Whenever adults are using the lap lanes"],
   "The notice ties the board's closure to lifeguard staffing only.",
   ["Before 9 a.m. only the lap lanes are restricted.","Lessons are scheduled, but no board closure is stated.","Adult lap lanes say nothing about the diving board."]);
  add(R('r07',CS,'Fact and opinion'),
   "The new footbridge is 84 meters long and opened in March. It is easily the most beautiful structure in the county, and everyone who crosses it feels calmer. Cyclists must dismount on the bridge.\n\nWhich statement from the passage is an opinion?",
   "It is the most beautiful structure in the county",
   ["The new footbridge is 84 meters long in total","The footbridge first opened to the public in March","Cyclists are required to dismount on the bridge"],
   "Beauty rankings are judgments that cannot be verified.",
   ["Length can be measured, so it is a fact.","An opening date can be checked in records.","A posted rule can be verified, so it is factual."]);
  add(R('r08',CS,'Context meaning'),
   "The committee tabled the proposal after two members asked for cost figures that nobody had brought. They agreed to vote at the next meeting, once the numbers were ready.\n\nAs used in the passage, tabled most nearly means which of the following?",
   "Postponed for later discussion",
   ["Presented on a wooden surface","Approved without any changes","Rejected after a formal vote"],
   "They delay the vote until figures arrive, so the proposal was postponed.",
   ["No furniture is involved; this is the meeting sense.","Nothing was approved; the vote was moved.","No vote happened, so it was not rejected either."]);
  add(R('r09',CS,'Purpose'),
   "Wash your hands for 20 seconds before preparing food. Keep raw chicken on the lowest refrigerator shelf. Use a separate board for produce. When in doubt, throw it out.\n\nWhat is the author's main purpose?",
   "To instruct readers in safe food handling",
   ["To persuade readers to stop eating chicken","To entertain readers with a kitchen story","To describe the history of refrigeration"],
   "Every sentence is a direct safety instruction.",
   ["Chicken is handled safely here, not argued against.","There is no story or humor in the list.","No history appears anywhere in the passage."]);
  add(R('r10',CS,'Point of view'),
   "I had checked the trail map twice, but the fork in front of me was not on it. My water bottle was half empty, and the light was already going. I chose the downhill path and hoped.\n\nFrom which point of view is the passage told?",
   "First person, by the hiker on the trail",
   ["Third person, by an outside observer","Second person, addressing the reader","Third person, knowing every mind"],
   "The narrator says I and reports only their own experience.",
   ["An outside observer would not say I chose.","Second person would be built around you.","No other character's thoughts are known."]);
  add(R('r11',CS,'Bias'),
   "A flyer from a bottled-water company states that tap water is full of chemicals and that smart families protect themselves with its spring water. It lists no test results. Which change would most directly remove the appeal to a reader’s self-image?",
   "Delete the suggestion that smart families buy the brand",
   ["Provide a table of independent laboratory measurements", "Identify the substances found in the local tap water", "Give the name of the spring that supplies the company"],
   "Calling buyers smart ties the purchase to identity. Test results could add evidence while leaving that pressure intact.",
   ["Adding laboratory measurements could add evidence, but it would leave the 'smart families' appeal to self-image in place.", "Naming the substances in tap water adds information but does nothing to remove the suggestion that smart families buy the brand.", "Naming the spring gives a source detail but leaves the 'smart families' pressure on the reader's self-image untouched."]);
  add(R('r12',IK,'Paired sources'),
   "A transit agency reports bus ridership rose 12 percent after fares were cut. A rider survey the same year found most new riders cited the lower fare, while long-time riders complained buses were more crowded. Which conclusion uses the counts and survey without overstating them?",
   "Use rose, and many new riders credited the fare",
   ["The fare change accounts for the full increase", "Returning riders made 12% more trips each", "The survey measured a 12% rise in crowding"],
   "The agency measured total growth and the survey recorded reasons. Neither isolated the full effect of price.",
   ["This overstates the evidence, because neither the counts nor the survey isolated the fare cut as the cause of the full 12 percent increase.", "The 12 percent was the growth in total ridership, not a per-rider increase in trips by returning riders.", "The survey did not measure crowding at 12 percent; the 12 percent figure was the rise in ridership."]);
  add(R('r13',IK,'Evaluating an argument'),
   "Our tutoring center must be the best in town: three of our students earned perfect scores this year. Enroll today.\n\nWhich information would best help evaluate this claim?",
   "How many students the center tutored in total",
   ["What colors the center uses in its logo","Whether the center is open on weekends","How long the center's building has stood"],
   "Three perfect scores mean little without the total number of students.",
   ["Logo colors say nothing about results.","Hours matter for scheduling, not quality.","A building's age does not test the claim."]);
  add(R('r14',IK,'Prediction'),
   "Each spring, the marsh fills when the river rises, and frogs lay eggs in the shallow pools. This year a new levee keeps the river in its channel, and the marsh has stayed dry into May.\n\nWhat will most likely happen?",
   "Fewer frogs will breed in the marsh this spring",
   ["Frogs will lay more eggs in the dry marsh","The river will flood the marsh earlier","Shallow pools will form without any water"],
   "No spring pools means no breeding sites in the marsh.",
   ["Eggs need the shallow pools that are missing.","The levee prevents the flooding, not hastens it.","Pools cannot form in a marsh that stayed dry."]);
  add(R('r15',IK,'Chart and text','line-graph'),
   "TEXT: The clinic aims to keep average wait times under 20 minutes. CHART — Average wait: Monday 26 minutes, Tuesday 18, Wednesday 15, Thursday 22, Friday 17.\n\nOn how many days did the clinic miss its goal?",
   "Two days, Monday and Thursday",
   ["Three days, including Friday","One day, only on Monday","Four days of that week"],
   "Only 26 and 22 minutes exceed the 20-minute goal.",
   ["Friday's 17 minutes meets the goal.","Thursday's 22 minutes also misses it.","Tuesday, Wednesday and Friday all meet it."]);
  add(R('r16',IK,'Theme'),
   "Old Tomas repaired the same fence every spring, one board at a time, while neighbors replaced theirs all at once. When the storm came, the new fences leaned and his stood, because he knew every weak board by name.\n\nWhich theme does the story best support?",
   "Steady attention over time builds lasting strength",
   ["New materials are always weaker than old ones","Storms punish people who spend too much money","Neighbors should never be trusted with fences"],
   "Years of small repairs are why his fence stood.",
   ["The story credits attention, not old wood itself.","No punishment or spending lesson is stated.","Trust in neighbors is never the issue."]);
  add(R('r17',KI,'Select all that apply'),
   "A label reads “Below 25 °C. Shield from sunlight. Shake before use. Discard 30 days after first opening.” Which written reminder preserves all four directions?",
   "Under 25 °C, shaded, shake, discard 30 days from opening",
   ["Under 25 °C, shaded, stir, discard 30 days from opening", "Under 25 °C, shaded, shake, discard 30 days from purchase", "Up to 25 °C, shaded, shake, discard 30 days from opening"],
   "Below excludes exactly 25 °C. The 30 days start with opening, and stirring changes the specified action.",
   ["This changes the directed action from shaking to stirring, so it does not preserve all four directions.", "This starts the 30 days at purchase, but the label starts the count at first opening.", "Saying 'up to 25 °C' includes exactly 25 °C, while the label says below 25 °C, which excludes it."]);
  add(R('r18',IK,'Evidence'),
   "A school moved its start time 45 minutes later. First-period tardies fell by half, grades in first period rose slightly, and bus costs stayed the same. Some parents said mornings felt rushed at home.\n\nWhich evidence best supports keeping the later start?",
   "First-period tardies fell by half after the change",
   ["Some parents said mornings felt rushed at home","Bus costs stayed exactly the same that year","The school moved its start time 45 minutes"],
   "Halved tardies are a measured benefit of the change.",
   ["Rushed mornings argue against the change.","Unchanged costs are neutral, not a benefit.","The change itself is not evidence it worked."]);

  /* ---- MATH: formula card on every item ---- */
  add(M('m01',NA,'Percent change','percent-grid','percent-change'),
   "A jacket's price rises from $80 to $92. What is the percent increase?",
   "15%",["12%","13%","20%"],
   "The increase is $12, and 12 divided by the original 80 is 0.15.",
   ["That is the dollar increase, not the percent.","That divides by the new price instead of the original.","20 percent of 80 is 16, more than the $12 increase."]);
  add(M('m02',NA,'Equations','equation-balance','linear-equation'),
   "Solve 4x − 9 = 23.",
   "8",
   ["5.75", "3.5", "32"],
   "Add 9 and divide 32 by 4. Ignoring the subtraction gives 23/4 = 5.75.",
   ["This is 23 divided by 4, which ignores the −9 and never adds 9 back to both sides.", "This subtracts 9 from 23 instead of adding it, giving 14 divided by 4.", "This is only the intermediate step 23 + 9 = 32, before dividing by 4 to finish solving."]);
  add(M('m03',NA,'Proportions','equation-balance','proportion'),
   "A solution contains 3 grams of salt in 250 milliliters. How many grams of salt are in 1,000 milliliters of the same solution?",
   "12 grams",["9 grams","10 grams","15 grams"],
   "1,000 is four times 250, so the salt is 3 times 4.",
   ["That multiplies by three instead of four.","That adds instead of scaling the ratio.","That multiplies by five instead of four."]);
  add(M('m04',NA,'Fractions','fraction-bar','fraction-add-sub'),
   "Compute 4/5 − 1/3.",
   "7/15",
   ["17/15", "11/15", "3/15"],
   "Use 12/15 − 5/15 = 7/15. The 11/15 error leaves the numerator of the second term unscaled.",
   ["This adds the converted numerators 12 and 5 instead of subtracting them, giving 17/15.", "This leaves the second numerator unscaled as 1 instead of converting 1/3 to 5/15, giving 12/15 − 1/15.", "This subtracts the original numerators 4 − 1 to get 3 over 15, instead of using the converted numerators 12 and 5."]);
  add(M('m05',NA,'Ratios','fraction-bar','ratio-parts'),
   "A class has a ratio of 3 students with laptops to 2 without. If there are 35 students, how many have laptops?",
   "21",["14","20","24"],
   "Five parts make 35, so each part is 7 and 3 parts is 21.",
   ["14 is the number without laptops.","That splits the class almost evenly, ignoring 3 to 2.","That makes each part 8, which totals 40."]);
  add(M('m06',NA,'Inequalities','number-line','inequality-negative'),
   "Solve for x: -3x > 12",
   "x < -4",["x > -4","x < 4","x > 4"],
   "Dividing by -3 flips the sign, giving x < -4.",
   ["That forgets to flip the sign when dividing by a negative.","12 divided by -3 is -4, not 4.","That misses both the negative and the flip."]);
  add(M('m07',NA,'Order of operations','equation-balance','order-of-operations'),
   "Evaluate 8 + 3 × 4² − 6.",
   "50",
   ["170", "26", "56"],
   "Square first to get 16, then compute 8 + 48 − 6. The value 26 uses 4 × 2 in place of 4².",
   ["This works strictly left to right, adding 8 + 3 before multiplying by 16, instead of doing the power and multiplication first.", "This replaces 4² with 4 × 2 = 8, so it computes 8 + 24 − 6 instead of using 16.", "This stops at 8 + 48 = 56 and forgets the final −6."]);
  add(M('m08',NA,'Percent of a whole','percent-grid','percent-of'),
   "A 240-question bank is 35 percent science. How many science questions are there?",
   "84",["70","96","205"],
   "0.35 x 240 = 84.",
   ["That is about 29 percent of 240.","96 is 40 percent of 240, not 35.","That subtracts 35 instead of taking 35 percent."]);
  add(M('m09',NA,'Rational ordering','number-line','ordering-numbers'),
   "Which list orders the numbers from least to greatest?",
   "-1.5, -0.25, 1/3, 0.8",["-0.25, -1.5, 1/3, 0.8","-1.5, 1/3, -0.25, 0.8","0.8, 1/3, -0.25, -1.5"],
   "-1.5 is farthest left; 1/3 is about 0.33, below 0.8.",
   ["-1.5 is less than -0.25, not greater.","Negatives come before positives on the line.","That is greatest to least, the reverse order."]);
  add(M('m10',NA,'Multi-step word problem','percent-grid','discount'),
   "A $60 item is discounted 25 percent, then 8 percent tax is added to the sale price. What is the final price?",
   "$48.60",["$49.80","$45.00","$52.20"],
   "Sale price is $45; 8 percent tax adds $3.60.",
   ["That taxes the original price instead of the sale price.","That stops before adding the tax.","That applies only part of the discount."]);
  add(M('m11',NA,'Estimation','number-line','estimation'),
   "Which is the best estimate of 49.7 x 6.1?",
   "300",["240","360","30"],
   "About 50 x 6 = 300.",
   ["That rounds 49.7 down far too much.","That rounds both factors up too far.","That loses a place value entirely."]);
  add(M('m12',NA,'Rates','line-graph','speed'),
   "A cyclist rides 54 kilometers in 2.25 hours. What is the average speed?",
   "24 km/h",["21 km/h","27 km/h","56.25 km/h"],
   "54 divided by 2.25 is 24.",
   ["21 x 2.25 is only 47.25 kilometers.","27 would be the speed for 2 hours, not 2.25.","That adds the numbers instead of dividing."]);
  add(M('m13',MD,'Mean','bar-graph','mean'),
   "Scores: 78, 84, 90, 84, 94. What is the mean?",
   "86",["84","88","90"],
   "The sum is 430, and 430 divided by 5 is 86.",
   ["84 is the mode and median, not the mean.","88 x 5 is 440, ten more than the sum.","That picks a high score instead of averaging."]);
  add(M('m14',MD,'Median','number-line','astra-math-37'),
   "Find the median of 5, 8, 12, 4, 19 and 24.",
   "10",
   ["12", "15.5", "8"],
   "The sorted middle pair is 8 and 12. Its average is 10. The sum 72 divided by 6 gives the mean, 12.",
   ["This is the mean, since the sum 72 divided by 6 gives 12, not the median of the middle pair.", "This averages 12 and 19, but the sorted middle pair is 8 and 12, not 12 and 19.", "This is only the lower of the two middle values, 8 and 12, without averaging it with 12."]);
  add(M('m15',MD,'Conversions','conversions','liters-milliliters'),
   "How many milliliters are in 2.75 liters?",
   "2,750 mL",["275 mL","27,500 mL","2,075 mL"],
   "Each liter is 1,000 milliliters, so 2.75 x 1,000 = 2,750.",
   ["That multiplies by 100 instead of 1,000.","That multiplies by 10,000 instead of 1,000.","That misreads 2.75 as 2.075 liters."]);
  add(M('m16',MD,'Geometry','circle','circle-area'),
   "A circle has a radius of 5 centimeters. Using 3.14 for pi, what is its area?",
   "78.5 cm^2",["31.4 cm^2","15.7 cm^2","314 cm^2"],
   "Area is pi x r^2 = 3.14 x 25 = 78.5.",
   ["31.4 is the circumference, not the area.","That uses the radius once instead of squaring it.","That squares the diameter instead of the radius."]);
  add(M('m17',MD,'Pythagorean','triangle','pythagorean'),
   "A right triangle has legs of 9 and 12. What is the hypotenuse?",
   "15",["13","21","18"],
   "81 + 144 = 225, and the square root of 225 is 15.",
   ["13 belongs to a 5-12-13 triangle.","That adds the legs instead of using squares.","18 squared is 324, not 225."]);
  add(M('m18',MD,'Tables','bar-graph','table-total'),
   "Morning traffic was 38 visitors, afternoon 51 and evening 27. How many more arrived in the afternoon than evening?",
   "24",
   ["78", "13", "11"],
   "Subtract 27 from 51. Comparing afternoon with morning instead gives 13.",
   ["This adds the afternoon and evening counts, 51 + 27, instead of subtracting to find how many more arrived.", "This compares the afternoon count with the morning count, 51 − 38, instead of with the evening count.", "This compares the morning count with the evening count, 38 − 27, instead of afternoon with evening."]);
  add(M('m19',MD,'Two-variable data','coordinate','scatterplot-direction'),
   "A line fitting a scatterplot passes through (2,66) and (6,78). What is the predicted change per extra hour studied?",
   "Gain of 3 points",
   ["Loss of 3 points", "Gain of 2 points", "Gain of 12 points"],
   "The expected rise of 12 spans four hours, so the gain per hour is 3. Twelve is the full rise.",
   ["The score rises from 66 to 78 as hours increase, so the change is a gain, not a loss of 3 points.", "This divides the 12-point rise by 6, the final hour value, instead of by the 4-hour span between the two points.", "This is the total rise over all four hours, not the gain for each single extra hour."]);
  add(M('m20',MD,'Conversions','conversions','grams-milligrams'),
   "A dose is 0.4 grams. How many milligrams is that?",
   "400",["40","4,000","4"],
   "0.4 x 1,000 = 400 milligrams.",
   ["That multiplies by 100 instead of 1,000.","That multiplies by 10,000 instead of 1,000.","That barely moves the decimal at all."]);
  add(M('m21',MD,'Volume','triangle','box-volume'),
   "A box measures 8 cm by 5 cm by 4 cm. What is its volume?",
   "160 cm^3",["40 cm^3","80 cm^3","17 cm^3"],
   "8 x 5 x 4 = 160 cubic centimeters.",
   ["40 is only the base area, 8 x 5.","That uses a height of 2 instead of 4.","That adds the dimensions instead of multiplying."]);
  add(M('m22',MD,'Temperature','conversions','celsius-to-fahrenheit'),
   "What is 30 degrees Celsius in Fahrenheit?",
   "86 F",["54 F","62 F","90 F"],
   "30 x 9/5 + 32 = 54 + 32 = 86.",
   ["That forgets to add 32 at the end.","That adds 32 without converting the scale.","90 F is about 32 degrees Celsius."]);
  add(M('m23',MD,'Range','number-line','range'),
   "Find the range of 43, 57, 48, 61 and 51.",
   "18",
   ["61", "10", "13"],
   "Subtract 43 from 61. The value 13 uses 48 in place of the minimum.",
   ["This is just the maximum value itself, without subtracting the minimum 43.", "This subtracts 51, the last listed value, from 61 instead of subtracting the true minimum, 43.", "This uses 48 in place of the minimum, computing 61 − 48 instead of 61 − 43."]);
  add(M('m24',NA,'Expressions','equation-balance','substitution'),
   "If y = 3x - 2 and x = 6, what is y?",
   "16",["12","20","18"],
   "3 x 6 - 2 = 16.",
   ["That subtracts 2 before multiplying.","That adds 2 instead of subtracting it.","That forgets the -2 entirely."]);

  /* ---- ANATOMY AND PHYSIOLOGY (OpenStax A&P systems) ---- */
  var ap=function(id,t,v){return S(id,'ap',AP,t,v,'Anatomy and Physiology');};
  add(ap('a01','Cardiovascular','heart'),"Which chamber pumps oxygenated blood into the aorta?",
   "Left ventricle",["Right ventricle","Left atrium","Right atrium"],
   "The left ventricle drives systemic circulation through the aorta.",
   ["The right ventricle pumps to the lungs, not the aorta.","The left atrium receives blood from the lungs.","The right atrium receives returning body blood."]);
  add(ap('a02','Respiratory','lungs'),"Gas exchange between air and blood occurs mainly in which structures?",
   "Alveoli",["Bronchi","Trachea","Pleura"],
   "Thin alveolar walls sit against capillaries for diffusion.",
   ["Bronchi conduct air; their walls are too thick for exchange.","The trachea is a conducting airway only.","The pleura are membranes around the lungs."]);
  add(ap('a03','Nervous','brain-neuron'),"Which part of a neuron carries the signal away from the cell body?",
   "Axon",["Dendrite","Nucleus","Myelin gap"],
   "Axons conduct impulses away toward the terminals.",
   ["Dendrites receive signals toward the cell body.","The nucleus holds DNA and does not conduct.","Gaps speed conduction but are not the fiber itself."]);
  add(ap('a04','Digestive','digestive'),"Most nutrient absorption into the blood happens in which organ?",
   "Small intestine",["Stomach","Large intestine","Esophagus"],
   "Villi give the small intestine a huge absorptive surface.",
   ["The stomach mainly churns and begins protein digestion.","The large intestine mainly absorbs water and salts.","The esophagus only transports food downward."]);
  add(ap('a05','Urinary','kidney'),"Which structure is the filtering unit of the kidney?",
   "Nephron",["Ureter","Renal pelvis","Bladder"],
   "Each nephron filters blood and forms urine.",
   ["The ureter carries finished urine to the bladder.","The renal pelvis collects urine after filtering.","The bladder stores urine; it does not filter."]);
  add(ap('a06','Endocrine','endocrine'),"Which hormone lowers blood glucose by helping cells take it up?",
   "Insulin",["Glucagon","Adrenaline","Thyroxine"],
   "Pancreatic insulin promotes cellular glucose uptake and storage.",
   ["Glucagon raises blood glucose, the opposite job.","Adrenaline mobilizes glucose during stress.","Thyroxine sets metabolic rate, not glucose uptake."]);
  add(ap('a07','Skeletal','skeleton'),"Which bone is the longest and strongest in the human body?",
   "Femur",["Humerus","Tibia","Radius"],
   "The thigh bone, the femur, is longest and strongest.",
   ["The humerus is the upper arm bone, shorter than the femur.","The tibia is long but still shorter than the femur.","The radius is a forearm bone, much shorter."]);
  add(ap('a08','Muscular','muscle'),"Which muscle type is striated, involuntary, and found only in the heart?",
   "Cardiac muscle",["Skeletal muscle","Smooth muscle","Visceral lining"],
   "Cardiac muscle alone combines striations with involuntary control.",
   ["Skeletal muscle is striated but voluntary.","Smooth muscle is involuntary but not striated.","A lining is epithelium, not a muscle type."]);
  add(ap('a09','Integumentary','blood'),"Which layer of skin contains blood vessels, nerves, and sweat glands?",
   "Dermis",["Epidermis","Stratum corneum","Cuticle"],
   "The dermis holds vessels, nerves, glands, and follicles.",
   ["The epidermis has no blood vessels of its own.","The stratum corneum is dead surface cells.","Cuticle is not a layer of human skin."]);
  add(ap('a10','Immune','blood'),"Which cells produce antibodies after meeting a specific antigen?",
   "B lymphocytes",["Red blood cells","Platelets","Epithelial cells"],
   "Activated B cells become plasma cells that secrete antibodies.",
   ["Red cells carry oxygen and make no antibodies.","Platelets help clotting, not antibody production.","Epithelial cells form barriers and linings."]);
  add(ap('a11','Orientation','skeleton'),"A structure closer to the front of the body than another is described as which of the following?",
   "Anterior",["Posterior","Superior","Lateral"],
   "Anterior means toward the front in anatomical position.",
   ["Posterior means toward the back.","Superior means toward the head.","Lateral means away from the midline."]);
  add(ap('a12','Cardiovascular','blood'),"Which vessels carry blood away from the heart?",
   "Arteries",["Veins","Capillaries","Venules"],
   "Arteries carry blood away, whatever its oxygen level.",
   ["Veins return blood toward the heart.","Capillaries are exchange vessels in tissues.","Venules collect blood from capillaries."]);
  add(ap('a13','Respiratory','lungs'),"Which muscle is the main driver of quiet inhalation?",
   "Diaphragm",["Rectus abdominis","Pectoralis major","Trapezius"],
   "The diaphragm flattens and enlarges the chest cavity.",
   ["Abdominal muscles help forceful exhalation.","Pectoralis major mainly moves the arm.","The trapezius moves the shoulder girdle."]);
  add(ap('a14','Nervous','brain-neuron'),"Which brain region coordinates balance and fine movement?",
   "Cerebellum",["Medulla","Hypothalamus","Occipital lobe"],
   "The cerebellum fine-tunes movement and balance.",
   ["The medulla controls breathing and heart rate.","The hypothalamus regulates hunger, thirst, temperature.","The occipital lobe processes vision."]);
  add(ap('a15','Digestive','digestive'),"Bile is produced by which organ and stored in which structure?",
   "Liver; gallbladder",["Gallbladder; liver","Pancreas; stomach","Spleen; gallbladder"],
   "The liver makes bile; the gallbladder stores and concentrates it.",
   ["That reverses production and storage.","The pancreas makes enzymes and insulin, not bile.","The spleen filters blood and makes no bile."]);
  add(ap('a16','Reproductive','endocrine'),"Fertilization normally occurs in which structure?",
   "Uterine tube",["Uterus","Ovary","Vagina"],
   "Sperm usually meet the oocyte in the uterine (fallopian) tube.",
   ["The uterus is where implantation happens later.","The ovary releases the oocyte; fertilization is downstream.","The vagina is the entry, not the meeting site."]);
  add(ap('a17','Endocrine','endocrine'),"Which gland is often called the master gland for directing other glands?",
   "Pituitary",["Thyroid","Adrenal cortex","Pineal"],
   "Pituitary hormones regulate thyroid, adrenal, and gonads.",
   ["The thyroid is itself directed by the pituitary.","The adrenal cortex answers to pituitary ACTH.","The pineal mainly secretes melatonin."]);
  add(ap('a18','Skeletal','skeleton'),"Red bone marrow is chiefly responsible for which process?",
   "Blood cell production",["Calcium storage only","Joint lubrication","Nerve conduction"],
   "Hematopoiesis in red marrow makes blood cells.",
   ["Bone tissue stores calcium; marrow makes cells.","Synovial fluid lubricates joints.","Neurons conduct signals, not marrow."]);
  add(ap('a19','Hot-spot style','heart'),"On a front view of the heart, where would you click to mark the vessel returning oxygen-poor blood from the upper body?",
   "Superior vena cava, entering the right atrium from above",
   ["Aorta, arching out of the left ventricle above","Pulmonary vein, entering the left atrium behind","Inferior vena cava, rising from below the heart"],
   "The superior vena cava drains the upper body into the right atrium.",
   ["The aorta carries oxygenated blood away from the heart.","Pulmonary veins bring oxygenated blood from lungs.","The inferior vena cava drains the lower body."]);
  add(ap('a20','Select all that apply','blood'),"Which set is correct? Which set lists only functions of blood?",
   "Carry oxygen; defend against infection; help clotting",
   ["Make bile; carry oxygen; filter urine from plasma","Defend the body; digest protein; produce insulin","Help clotting; store urine; coordinate balance"],
   "Transport, defense, and clotting are all blood functions.",
   ["Bile and urine filtering belong to liver and kidneys.","Digestion and insulin are gut and pancreas jobs.","Urine storage and balance are bladder and cerebellum."]);
  add(ap('a21','Urinary','kidney'),"Which hormone increases water reabsorption in the kidneys?",
   "Antidiuretic hormone",["Insulin","Melatonin","Calcitonin"],
   "ADH makes collecting ducts reabsorb more water.",
   ["Insulin regulates glucose, not kidney water.","Melatonin relates to sleep cycles.","Calcitonin lowers blood calcium."]);
  add(ap('a22','Muscular','muscle'),
   "In a skeletal muscle fiber, calcium binds which protein to start moving tropomyosin away from myosin-binding sites?",
   "Troponin",
   ["Tropomyosin", "Myosin", "Actin"],
   "Calcium binds troponin, shifting tropomyosin. The exposed sites are on actin, which is a different role.",
   ["Tropomyosin is the protein that gets moved away from the binding sites, not the protein calcium binds to.", "Myosin is the motor protein that binds the exposed sites on actin, not the protein calcium binds to here.", "Actin carries the myosin-binding sites that get exposed, but calcium binds troponin, not actin."]);
  add(ap('a23','Immune','blood'),"Which is an example of passive immunity?",
   "Antibodies passed to a baby in breast milk",
   ["Making antibodies after a vaccination","Making antibodies during an infection","Memory cells answering a second exposure"],
   "Passive immunity receives ready-made antibodies.",
   ["Vaccination makes your own antibodies: active.","Infection also builds active immunity.","Memory responses are your own active defense."]);
  add(ap('a24','Orientation','skeleton'),
   "Which anatomical plane separates the body into equal right and left halves?",
   "Midsagittal plane",
   ["Transverse plane", "Coronal plane", "Parasagittal plane"],
   "Midsagittal passes through the midline. A parasagittal cut is offset.",
   ["The transverse plane divides the body into upper and lower parts, not right and left halves.", "The coronal plane divides the body into front and back parts, not right and left halves.", "A parasagittal plane is offset from the midline, so it divides the body into unequal right and left parts."]);

  /* ---- BIOLOGY ---- */
  var bi=function(id,t,v,f){return S(id,'biology','Biology',t,v,'Biology',f);};
  add(bi('b01','Cells','cell'),
   "In an oxygenated human muscle cell, where is the electron transport chain for aerobic ATP production located?",
   "Inner mitochondrial membrane",
   ["Rough endoplasmic reticulum", "Outer mitochondrial membrane", "Fluid portion of the cytoplasm"],
   "The inner membrane holds the respiratory chain. The cytosol is the site of glycolysis, a separate source of ATP.",
   ["The rough endoplasmic reticulum processes proteins, but it does not hold the electron transport chain for aerobic ATP production.", "The outer mitochondrial membrane only surrounds the mitochondrion, while the respiratory chain proteins sit in the inner membrane.", "The fluid cytoplasm is where glycolysis occurs, not where the electron transport chain is located."]);
  add(bi('b02','Cells','cell'),
   "An animal cell enters a hypertonic medium containing nonpenetrating solutes. Which initial change is expected?",
   "Water exits and volume decreases",
   ["Solute enters and volume holds", "Water enters and volume increases", "Water flow balances and volume holds"],
   "Water moves toward the higher effective concentration outside. Isotonic conditions would preserve volume.",
   ["The solutes are nonpenetrating, so they cannot enter to hold the volume steady while water is leaving.", "Water moves toward the higher solute concentration outside the cell, so it exits rather than enters.", "Balanced water flow and steady volume describe an isotonic medium, not a hypertonic one."]);
  add(bi('b03','Genetics','dna'),"In DNA, adenine pairs with which base?",
   "Thymine",["Cytosine","Guanine","Uracil"],
   "A pairs with T; C pairs with G in DNA.",
   ["Cytosine pairs with guanine.","Guanine pairs with cytosine.","Uracil replaces thymine only in RNA."]);
  add(bi('b04','Genetics','genetics','punnett'),"Two heterozygous parents (Aa x Aa) have a child. What is the chance the child is aa?",
   "25%",["50%","75%","0%"],
   "One of four Punnett boxes is aa.",
   ["50 percent is the chance of Aa.","75 percent shows the dominant trait.","Both parents carry a, so aa is possible."]);
  add(bi('b05','Macromolecules','cell'),"Which macromolecule is built from amino acids?",
   "Protein",["Starch","DNA","Triglyceride"],
   "Proteins are chains of amino acids.",
   ["Starch is built from glucose.","DNA is built from nucleotides.","Triglycerides are glycerol plus fatty acids."]);
  add(bi('b06','Microorganisms','microscope'),"Which statement about viruses is correct?",
   "They must use a host cell to replicate",
   ["They divide by binary fission alone","They contain ribosomes and mitochondria","They are larger than most bacteria"],
   "Viruses lack cell machinery and replicate inside hosts.",
   ["Binary fission is how bacteria divide.","Viruses have no ribosomes or mitochondria.","Viruses are generally far smaller than bacteria."]);
  add(bi('b07','Cell division','mitosis'),
   "What happens in normal mitosis of a human somatic cell after DNA replication?",
   "Sister chromatids move to opposite poles",
   ["Homologs pair for meiotic crossing over", "DNA is copied to form each chromatid pair", "The chromosome set is reduced to haploid"],
   "Mitosis partitions previously replicated DNA. Replication happened during S phase.",
   ["Pairing homologs for crossing over happens in meiosis, not in normal mitosis.", "DNA copying already finished during S phase, before mitosis began partitioning the replicated DNA.", "Mitosis keeps the full chromosome set, while reduction to a haploid set is what meiosis does."]);
  add(bi('b08','Proteins','dna'),
   "What most directly specifies the amino acid order while a ribosome makes a protein?",
   "Order of codons on mRNA",
   ["Number of ribosomes on the message", "Number of copies of the gene", "Sequence of sugars in DNA"],
   "The ribosome reads codons in order. More copies may change quantity without altering the sequence.",
   ["Having more ribosomes on the message changes how much protein is made, not the order of its amino acids.", "Having more copies of the gene can raise the amount produced, but it does not change the amino acid sequence.", "The sugars in DNA are the same repeating unit along the strand, so they cannot carry the code that specifies amino acid order."]);
  add(bi('b09','Cells','cell'),"Which structure controls what enters and leaves a cell?",
   "Cell membrane",["Cytoskeleton","Nucleolus","Centriole"],
   "The selectively permeable membrane gates traffic.",
   ["The cytoskeleton gives shape and movement.","The nucleolus builds ribosome parts.","Centrioles help organize division."]);
  add(bi('b10','Enzymes','cell'),"Enzymes speed reactions chiefly by doing which of the following?",
   "Lowering activation energy",["Raising the temperature","Being consumed each time","Adding extra reactants"],
   "Enzymes lower the activation barrier and are reused.",
   ["Enzymes work without heating the cell.","Enzymes are not consumed in the reaction.","They do not supply reactants."]);
  add(bi('b11','Ordered response','dna'),"Which order follows information from gene to protein?",
   "DNA, mRNA, ribosome, protein",["mRNA, DNA, protein, ribosome","Protein, ribosome, mRNA, DNA","Ribosome, DNA, protein, mRNA"],
   "DNA is transcribed to mRNA, then translated at ribosomes.",
   ["mRNA is made from DNA, not before it.","That runs the whole pathway backward.","Ribosomes act after mRNA exists."]);
  add(bi('b12','Microorganisms','microscope'),"Which practice most directly slows bacterial growth in stored food?",
   "Refrigeration at low temperature",
   ["Leaving food warm and covered","Adding water to dry ingredients","Storing food in bright sunlight"],
   "Cold slows bacterial metabolism and division.",
   ["Warmth speeds most bacterial growth.","Extra water helps microbes grow.","Sunlight warms food; it is not storage control."]);

  /* ---- CHEMISTRY (periodic table provided on TEAS) ---- */
  var ch=function(id,t,v,f){return S(id,'chemistry','Chemistry',t,v,'Chemistry',f);};
  add(ch('c01','Atomic structure','atom'),"An atom has 11 protons and 10 electrons. What is its charge?",
   "+1",["-1","+21","0"],
   "One more proton than electrons gives a +1 ion.",
   ["A negative charge needs extra electrons.","Charges subtract; they do not add to 21.","Equal numbers would be neutral."]);
  add(ch('c02','Periodic table','periodic'),
   "What feature helps explain the similar reactions of fluorine and chlorine?",
   "Seven outer electrons",
   ["Equal proton numbers", "Equal occupied shell counts", "Equal atomic radii"],
   "Each neutral atom has seven valence electrons. Chlorine occupies an additional shell, so size and shell count differ.",
   ["Fluorine and chlorine are different elements with different proton numbers, 9 and 17.", "Chlorine occupies an extra electron shell compared with fluorine, so their occupied shell counts are not equal.", "A chlorine atom is larger than a fluorine atom, so their atomic radii are not equal."]);
  add(ch('c03','Bonds','bonds'),"A covalent bond forms when atoms do which of the following?",
   "Share pairs of electrons",["Transfer electrons fully","Share protons in nuclei","Lose all their electrons"],
   "Covalent bonding is electron sharing.",
   ["Full transfer makes ionic bonds.","Protons stay in their nuclei.","Losing all electrons is not bonding."]);
  add(ch('c04','Acids and bases','ph-scale','ph-scale'),"A solution changes from pH 5 to pH 3. Its hydrogen ion concentration does which of the following?",
   "Increases 100 times",["Increases 2 times","Decreases 100 times","Stays the same"],
   "Each pH unit is tenfold; two units is 100-fold, and lower pH means more H+.",
   ["The scale is logarithmic, not linear.","Lower pH means more hydrogen ions.","A two-unit move is a large change."]);
  add(ch('c05','Solutions','ph-scale','concentration'),"Adding water to a salt solution without adding salt does which of the following?",
   "Lowers its concentration",["Raises its concentration","Changes salt into water","Removes the dissolved salt"],
   "Same solute in more solvent means lower concentration.",
   ["Concentration rises when solvent is removed.","Dilution is physical, not a conversion.","The salt is still dissolved there."]);
  add(ch('c06','Reactions','bonds'),"Which change usually speeds a chemical reaction?",
   "Raising the temperature",["Cooling the mixture","Removing the catalyst","Using larger solid chunks"],
   "Hotter particles collide more often and harder.",
   ["Cooling slows particle motion.","Catalysts speed reactions; removing one slows it.","Chunks expose less surface than powder."]);
  add(ch('c07','Matter','atom'),"Which of the following is a chemical change?",
   "Iron rusting in damp air",["Ice melting in a glass","Sugar dissolving in tea","Paper being cut in half"],
   "Rusting forms a new substance, iron oxide.",
   ["Melting only changes state.","Dissolving can be reversed by evaporation.","Cutting changes size, not substance."]);
  add(ch('c08','Formulas','periodic','coefficient'),"How many oxygen atoms are in 3CO2?",
   "6",["2","3","5"],
   "The coefficient 3 multiplies the subscript 2.",
   ["2 counts one molecule only.","3 is the number of molecules.","Coefficient and subscript multiply, not add."]);
  add(ch('c09','States of matter','atom'),"The change from gas directly to solid is called which of the following?",
   "Deposition",["Sublimation","Condensation","Evaporation"],
   "Gas to solid without liquid is deposition.",
   ["Sublimation is solid directly to gas.","Condensation is gas to liquid.","Evaporation is liquid to gas."]);
  add(ch('c10','Acids and bases','ph-scale'),
   "At 25 °C, which aqueous sample is basic?",
   "pH 8.2",
   ["pH 6.8", "pH 7.0", "pH 4.2"],
   "At this temperature neutral water is near pH 7. The 6.8 sample is slightly acidic.",
   ["A pH of 6.8 is just below neutral 7, so that sample is slightly acidic rather than basic.", "A pH of 7.0 at 25 °C is neutral, not basic.", "A pH of 4.2 is well below 7, so that sample is clearly acidic."]);
  add(ch('c11','Density','atom','density'),"A sample has mass 45 grams and volume 15 cm^3. Its density in g/cm^3 is which value?",
   "3",["675","0.33","30"],
   "45 divided by 15 is 3 g/cm^3.",
   ["That multiplies mass by volume.","That divides volume by mass.","That subtracts instead of dividing."]);
  add(ch('c12','Reactions','bonds'),"In a balanced equation, which quantity is the same on both sides?",
   "Number of atoms of each element",
   ["Number of molecules total","Volume of every substance","Temperature of the mixture"],
   "Conservation of mass keeps each element's atoms equal.",
   ["Molecule counts often change in reactions.","Volumes are not conserved that way.","Reactions can release or absorb heat."]);

  /* ---- SCIENTIFIC REASONING (TEAS only) ---- */
  var sr=function(id,t,v,f){return S(id,'reasoning','Scientific Reasoning',t,v,null,f);};
  add(sr('s01','Variables','experiment'),"A student tests whether fertilizer amount changes tomato height, keeping water and light the same. What is the independent variable?",
   "Amount of fertilizer",["Height of tomatoes","Amount of water given","Hours of daily light"],
   "The factor deliberately changed is fertilizer amount.",
   ["Height is the measured outcome, the dependent variable.","Water was held constant.","Light was held constant too."]);
  add(sr('s02','Controls','experiment'),"In a drug trial, the group receiving an identical pill with no drug serves as which of the following?",
   "A control group",["An independent variable","A hypothesis","A conclusion"],
   "The placebo group gives the comparison baseline.",
   ["The drug dose is the variable, not the group.","A hypothesis is the testable prediction.","Conclusions come after data are analyzed."]);
  add(sr('s03','Measurement','microscope','magnification'),"A microscope has a 10x eyepiece and a 40x objective. Total magnification is which of the following?",
   "400x",["50x","140x","4x"],
   "Multiply the lenses: 10 x 40 = 400.",
   ["That adds the lenses instead of multiplying.","That mis-multiplies 10 and 40.","That divides objective by eyepiece."]);
  add(sr('s04','Evidence','line-graph'),
   "Both lemonade sales and lake visits increase in June. Which factor could explain the increases without one causing the other?",
   "A rise in average daytime temperatures",
   ["A cut in lemonade ingredient costs", "An increase in the number of boat ramps", "A new design for the drink containers"],
   "Warmer weather could independently encourage both activities. A cheaper ingredient directly concerns only one.",
   ["Cheaper lemonade ingredients could affect lemonade sales only, so they cannot also explain the rise in lake visits.", "More boat ramps could affect lake visits only, so they cannot also explain the rise in lemonade sales.", "A new container design could affect lemonade sales only, so it cannot also explain the rise in lake visits."]);
  add(sr('s05','Tools','microscope'),"Which tool best measures the volume of a liquid precisely in a lab?",
   "Graduated cylinder",["Beaker markings","Balance pan","Thermometer"],
   "Graduated cylinders are made for precise liquid volume.",
   ["Beaker markings are rough estimates.","A balance measures mass, not volume.","A thermometer measures temperature."]);
  add(sr('s06','Predicting','line-graph'),"A graph shows plant growth rising with light up to 12 hours, then leveling off. At 16 hours, growth will most likely do which of the following?",
   "Stay near the leveled-off value",
   ["Double again at the same rate","Fall back to zero immediately at 16 hours","Rise faster than at any point"],
   "A plateau predicts little further change.",
   ["The rising trend already stopped.","Nothing shows a collapse to zero.","Leveling off means slower, not faster."]);
  add(sr('s07','Method','experiment'),"Which statement is a testable hypothesis?",
   "Plants given 10 mL more water weekly grow taller",
   ["Plants are the most beautiful living things anywhere","Water is important in some unknowable way","Gardening should be everyone's favorite hobby"],
   "It names a measurable change and outcome.",
   ["Beauty rankings cannot be measured in a trial.","Unknowable claims cannot be tested.","Preferences are opinions, not hypotheses."]);
  add(sr('s08','Logic','experiment'),"All samples that turned blue contained starch. This sample turned blue. Which conclusion follows?",
   "This sample contained starch",
   ["All starch samples must be blue liquids","This sample contained no starch","Blue color creates starch in samples"],
   "The rule plus the observation gives starch present.",
   ["The rule is about test results, not all starch.","That contradicts the given rule.","An indicator reveals starch; it does not make it."]);

  /* ---- ENGLISH AND LANGUAGE USAGE (Purdue OWL rules) ---- */
  add(E('e01','english',CO,'Punctuation','punctuation','Grammar'),
   "Which sentence is punctuated correctly?",
   "After the shift ended, Dana charted her notes.",
   ["After the shift ended Dana, charted her notes.","After, the shift ended Dana charted her notes.","After the shift, ended Dana charted her notes."],
   "A comma follows the introductory dependent clause.",
   ["That comma splits subject from verb.","That comma breaks the opening phrase.","That comma splits the clause before its verb."]);
  add(E('e02','english',CO,'Spelling','grammar','Grammar'),
   "Which word is spelled correctly?",
   "Occurrence",["Occurence","Occurrance","Ocurrrence"],
   "Occurrence doubles the c and r and ends -ence.",
   ["That drops one r.","That ends in -ance instead of -ence.","That drops a c and adds an r."]);
  add(E('e03','english',CO,'Sentence structure','grammar','Grammar'),
   "Which of the following is a complete sentence?",
   "The results arrived before noon.",
   ["Because the results arrived before noon.","The results arriving before noon today.","Before noon, the results from the lab."],
   "It has a subject, a verb, and a complete thought.",
   ["Because makes it a dependent fragment.","Arriving is not a finite verb here.","That has no verb at all."]);
  add(E('e04','english',CO,'Agreement','grammar','Grammar'),
   "Choose the correct verb: Each of the samples ___ labeled before storage.",
   "was",["were","are being","have been"],
   "Each is singular, so the verb is was.",
   ["Were agrees with samples, not with each.","Are is plural for a singular subject.","Have is plural; each takes has or was."]);
  add(E('e05','english',KL,'Clarity','grammar','Grammar'),
   "Noah signed his own form before giving it to Luis. Which wording makes the signer clearest?",
   "Noah signed his form and handed it to Luis.",
   ["Noah gave Luis the form after he signed it.", "After he signed, Luis got the form from Noah.", "Luis took the form from Noah once he signed."],
   "Noah is the stated subject of both actions. In “after he signed it,” the pronoun could refer to either man.",
   ["In this wording the pronoun in 'after he signed it' could point to either Noah or Luis, so the signer stays unclear.", "This wording puts Luis as the main subject after 'he signed,' so it reads as though Luis did the signing instead of Noah.", "In this wording 'once he signed' could refer to Luis, who is named first, so it does not clearly credit Noah with signing."]);
  add(E('e06','english',KL,'Audience','passage','Grammar'),
   "A discharge sheet for patients should use which style?",
   "Plain words and short, direct steps",
   ["Dense jargon and long clauses","Abbreviations with no explanations at all","Formal legal language throughout"],
   "Patients need usable instructions, not jargon.",
   ["Jargon blocks the intended audience.","Unexplained abbreviations invite errors.","Legal style buries the steps."]);
  add(E('e07','english',KL,'Paragraph organization','passage','Grammar'),
   "Which sentence would distract from a paragraph about how handwashing removes material from skin?",
   "The ward buys soap in bulk.",
   ["Soap helps lift oils from the hands.", "Rubbing loosens material on the skin.", "Rinsing carries loosened material away."],
   "Bulk purchasing concerns supply management. The other statements describe parts of the washing process.",
   ["This sentence stays on topic because lifting oils off the hands is part of how handwashing removes material from skin.", "This sentence stays on topic because loosening material on the skin is a step in the washing process being described.", "This sentence stays on topic because rinsing away loosened material is the final step of the removal process."]);
  add(E('e08','english',KL,'Transitions','grammar','Grammar'),
   "Choose the best transition: The dose was doubled; ___, the patient was monitored closely.",
   "therefore",["in contrast","for example","meanwhile in 1990"],
   "Monitoring follows as a consequence, so therefore fits.",
   ["No contrast is being drawn.","Monitoring is not an example of doubling.","That drags in an unrelated time."]);
  add(E('e09','english',VA,'Word parts','vocab-cards','Vocabulary'),
   "The prefix brady- in bradycardia means which of the following?",
   "Slow",["Fast","Painful","Enlarged"],
   "Brady- means slow; bradycardia is a slow heart rate.",
   ["Fast is tachy-, as in tachycardia.","Pain is usually -algia.","Enlarged is often megalo- or -megaly."]);
  add(E('e10','english',VA,'Writing process','passage','Grammar'),
   "Which step belongs first when writing a research summary?",
   "Gather and read credible sources",
   ["Proofread the final draft","Format the reference list","Write the closing sentence of the summary"],
   "You cannot summarize research you have not read.",
   ["Proofreading is a final step.","Formatting references comes late.","A closing needs a body first."]);
  add(E('e11','english',VA,'Word parts','vocab-cards','Vocabulary'),
   "The suffix -ectomy, as in appendectomy, means which of the following?",
   "Surgical removal",["Inflammation of","Study of a system","Opening into a body part"],
   "-ectomy is removal; the appendix is taken out.",
   ["Inflammation is -itis.","Study of is -ology.","A surgical opening is -ostomy."]);
  add(E('e12','english',CO,'Pronouns','grammar','Grammar'),
   "Which sentence uses the pronoun correctly?",
   "Between you and me, the plan needs work.",
   ["Between you and I, the plan needs more work.","Me and the tutor reviewed the plan.","The tutor gave the plan to she and I."],
   "After a preposition, object form me is correct.",
   ["Between takes object pronouns, not I.","A subject needs I, not me.","To takes her and me, not she and I."]);

  /* ---- HESI VOCABULARY AND GRAMMAR emphasis ---- */
  var vo=function(id,t){return E(id,'vocab',VA,t,'vocab-cards','Vocabulary');};
  var gr=function(id,t){return E(id,'grammar',CO,t,'grammar','Grammar');};
  add(vo('v01','Medical vocabulary'),"Lethargic most nearly means which of the following?",
   "Sluggish and drowsy",["Restless and fully alert","Hungry and thirsty","Angry and loud"],
   "Lethargy is abnormal drowsiness and slowness.",
   ["Alert restlessness is the opposite state.","Appetite words do not mean lethargic.","Anger is not part of the meaning."]);
  add(vo('v02','Medical vocabulary'),"A benign tumor is one that does which of the following?",
   "Does not invade or spread",["Spreads to distant organs","Always returns after removal","Grows faster than any cancer"],
   "Benign growths stay local and do not metastasize.",
   ["Spreading defines malignant behavior.","Benign tumors need not return.","Speed alone does not define benign."]);
  add(vo('v03','Vocabulary'),"To alleviate pain is to do which of the following?",
   "Make it less severe",["Measure it precisely","Cause it suddenly","Ignore it completely"],
   "Alleviate means relieve or lessen.",
   ["Measuring is assessing, not alleviating.","Causing pain is the opposite.","Ignoring does not lessen the pain."]);
  add(vo('v04','Vocabulary'),"Chronic most nearly means which of the following?",
   "Lasting a long time",["Starting very suddenly","Happening only once","Cured within a day"],
   "Chronic conditions persist over long periods.",
   ["Sudden onset describes acute.","One brief episode is not chronic.","A one-day cure contradicts chronic."]);
  add(vo('v05','Medical vocabulary'),"The root hepat- in hepatitis refers to which organ?",
   "Liver",["Kidney","Lung","Heart"],
   "Hepat- is liver; hepatitis is liver inflammation.",
   ["Kidney roots are nephr- and ren-.","Lung roots are pulmon- and pneum-.","Heart root is cardi-."]);
  add(gr('g01','Parts of speech'),"In 'The careful nurse checked the dose twice,' careful is which part of speech?",
   "Adjective",["Adverb","Verb","Preposition"],
   "Careful modifies the noun nurse.",
   ["Adverbs modify verbs; twice does that here.","Checked is the verb.","No preposition appears before careful."]);
  add(gr('g02','Verb tense'),"Which sentence keeps a consistent past tense?",
   "She measured the dose and recorded it.",
   ["She measures the dose and recorded it.","She measured the dose and records it.","She will measure the dose and recorded it."],
   "Measured and recorded are both past.",
   ["Measures is present beside a past verb.","Records jumps to present tense.","Will measure is future, not past."]);
  add(gr('g03','Confused words'),"Choose the correct word: The medication had a quick ___ on the fever.",
   "effect",["affect","effective","affective"],
   "The noun meaning result is effect.",
   ["Affect is usually the verb.","Effective is an adjective, not the noun needed.","Affective relates to emotion."]);
  add(gr('g04','Modifiers'),"Which sentence has no dangling modifier?",
   "Walking to the lab, I dropped the sample tray.",
   ["Walking to the lab, the tray fell from my hands.","Walking to the lab, the sample was dropped.","Walking to the lab, it was dropped by me."],
   "I is the one walking, so the modifier attaches.",
   ["That makes the tray do the walking.","That makes the sample do the walking.","It cannot be the walker either."]);
  add(gr('g05','Punctuation'),"Which sentence uses the apostrophe correctly?",
   "The nurses' station was busy all night.",
   ["The nurses station was busy all night'.","The nurse's stations were theirs'.","Its' station was busy all night."],
   "Plural nurses takes an apostrophe after the s.",
   ["That apostrophe floats at the end for nothing.","Theirs never takes an apostrophe.","Its as a possessive has no apostrophe."]);

  var cards = [
    ['x-card-teas-structure','reading','TEAS structure','ATI TEAS 7: sections, questions, minutes?','Reading 45 in 55, Math 38 in 57, Science 50 in 60, English 37 in 37. 170 total, 150 scored, 20 unscored pretest, one optional 10-minute break after Math.','passage'],
    ['x-card-teas-tools','math','TEAS tools','What tools does the real TEAS give you?','A basic on-screen calculator in every section and a periodic table when needed. No formula sheet, no personal calculator.','conversions'],
    ['x-card-hesi-honest','reading','HESI structure','What does Elsevier publish about HESI A2 sections?','Seven areas: Mathematics, Reading Comprehension, Vocabulary, Grammar, Biology, Chemistry, Anatomy and Physiology. Counts and timing are program-set, not one published form.','passage'],
    ['x-card-types','reading','Question types','TEAS question types beyond multiple choice?','Multiple select, fill in the blank, ordered response, and hot spot. No partial credit and no guessing penalty, so answer everything.','passage'],
    ['x-card-nephron','ap','Urinary','Nephron: job in one line?','Filters blood, reabsorbs what the body keeps, and forms urine.','kidney'],
    ['x-card-insulin','ap','Endocrine','Insulin versus glucagon?','Insulin lowers blood glucose; glucagon raises it. Both come from the pancreas.','endocrine'],
    ['x-card-alveoli','ap','Respiratory','Where does gas exchange happen, and why there?','Alveoli: one-cell-thick walls against capillaries make diffusion fast.','lungs'],
    ['x-card-ph','chemistry','Acids and bases','pH scale rule?','Below 7 acidic, 7 neutral, above 7 basic. Each unit is a tenfold change in hydrogen ions.','ph-scale'],
    ['x-card-variables','reasoning','Variables','Independent versus dependent variable?','Independent is what you change; dependent is what you measure. Everything else stays constant.','experiment'],
    ['x-card-punnett','biology','Genetics','Aa x Aa offspring ratio?','25 percent AA, 50 percent Aa, 25 percent aa.','genetics'],
    ['x-card-percent-change','math','Percents','Percent change trap?','Always divide by the original value, never the new one.','percent-grid'],
    ['x-card-brady','vocab','Word parts','brady- and tachy-?','Brady is slow, tachy is fast: bradycardia and tachycardia.','vocab-cards']
  ].map(function(r){return{id:r[0],category:r[1],subcategory:r[2],tag:r[2],level:'intermediate',
    front:r[3],back:r[4],visual:r[5],exam:['TEAS','HESI']};});

  var glossary = [
    ['alveoli','Tiny air sacs in the lungs where oxygen and carbon dioxide cross into and out of the blood.'],
    ['nephron','The filtering unit of the kidney; each kidney holds about a million of them.'],
    ['hypertonic','A solution with more solute than the cell, so water leaves the cell and it shrinks.'],
    ['covalent bond','A chemical bond formed when atoms share pairs of electrons.'],
    ['independent variable','The one factor an experimenter deliberately changes.'],
    ['dependent variable','The outcome measured in an experiment, expected to respond to the change.'],
    ['bradycardia','An abnormally slow heart rate, usually under 60 beats a minute in adults.'],
    ['lethargic','Abnormally drowsy, sluggish, and slow to respond.'],
    ['benign','Not cancerous; a benign growth does not invade nearby tissue or spread.'],
    ['chronic','Lasting a long time or recurring over a long period.'],
    ['diaphragm','The dome-shaped muscle under the lungs that drives quiet breathing.'],
    ['cerebellum','The brain region at the back that coordinates balance and fine movement.']
  ].map(function(r){return{term:r[0],def:r[1],aliases:[]};});

  g.TEAS_CONTENT_EXPANSION = { questions: Q, flashcards: cards, glossary: glossary };
})(typeof window !== 'undefined' ? window : globalThis);

/* Real alternate TEAS formats, graded as themselves (no partial
   credit, matching ATI): multiple select, fill-in numeric, ordered
   response, and hot-spot marker selection on an unlabelled diagram. */
(function (g) {
  g.TEAS_TYPE_DRILLS = [
    { type:'multi', label:'Multiple select · Science', q:'Select all that apply. Which are functions of the liver?',
      options:['Produces bile','Stores glycogen','Filters urine from blood','Detoxifies many substances','Produces insulin'],
      correct:[0,1,3], why:'The liver makes bile, stores glycogen, and detoxifies. Kidneys form urine and the pancreas makes insulin, so those two do not belong.' },
    { type:'multi', label:'Multiple select · Reading', q:'LABEL: Store below 25 degrees Celsius. Keep away from sunlight. Shake well before use. Discard 30 days after opening. Select all that apply. Which instructions are on the label?',
      options:['Shake well before use','Refrigerate after opening','Keep away from sunlight','Discard 30 days after opening','Freeze for storage'],
      correct:[0,2,3], why:'Shaking, avoiding sunlight, and the 30-day discard are printed. Refrigeration and freezing are never stated.' },
    { type:'multi', label:'Multiple select · Math', q:'Select all that apply. Which values equal 3/4?',
      options:['0.75','75%','6/8','0.34','4/3'],
      correct:[0,1,2], why:'3/4 is 0.75, 75 percent, and 6/8. 0.34 reads the digits, and 4/3 is the reciprocal.' },
    { type:'multi', label:'Multiple select · English', q:'Select all that apply. Which sentences are complete sentences?',
      options:['The lab called at noon.','Because the lab called.','Results were charted.','The results from the lab.','She checked them twice.'],
      correct:[0,2,4], why:'Three have a subject, verb, and complete thought. The because clause and the verbless phrase are fragments.' },
    { type:'numeric', label:'Fill in the blank · Math', q:'A 240-question bank is 35 percent science. Type the number of science questions.',
      answer:84, unit:'questions', why:'0.35 x 240 = 84. Subtracting 35 or taking 40 percent are the usual traps.' },
    { type:'numeric', label:'Fill in the blank · Math', q:'Formula: 1 gram = 1,000 milligrams. A dose is 0.4 grams. Type the dose in milligrams.',
      answer:400, unit:'mg', why:'0.4 x 1,000 = 400 milligrams.' },
    { type:'numeric', label:'Fill in the blank · Math', q:'Formula: mean = sum divided by count. Scores are 78, 84, 90, 84, 94. Type the mean.',
      answer:86, unit:'', why:'The sum is 430 and 430 divided by 5 is 86. 84 is the median and mode, not the mean.' },
    { type:'numeric', label:'Fill in the blank · Science', q:'Formula: density = mass divided by volume. Mass 45 grams, volume 15 cm^3. Type the density in g/cm^3.',
      answer:3, unit:'g/cm^3', why:'45 divided by 15 is 3. Multiplying gives 675, which is not a density.' },
    { type:'ordered', label:'Ordered response · Science', q:'Tap in order: the path of blood through the heart, starting where it returns from the body.',
      options:['Left ventricle','Right atrium','Lungs','Right ventricle','Left atrium'],
      correct:[1,3,2,4,0], why:'Right atrium, right ventricle, lungs, left atrium, left ventricle, then out the aorta.' },
    { type:'ordered', label:'Ordered response · Biology', q:'Tap in order: information flow from gene to protein.',
      options:['Protein','Ribosome','DNA','mRNA'],
      correct:[2,3,1,0], why:'DNA is transcribed to mRNA, translated at a ribosome, producing protein.' },
    { type:'ordered', label:'Ordered response · Math', q:'Tap in order from least to greatest.',
      options:['0.8','-1.5','1/3','-0.25'],
      correct:[1,3,2,0], why:'-1.5 is farthest left, then -0.25, then 1/3 (about 0.33), then 0.8.' },
    { type:'ordered', label:'Ordered response · Digestive', q:'Tap in order: the path of food after swallowing.',
      options:['Small intestine','Esophagus','Large intestine','Stomach'],
      correct:[1,3,0,2], why:'Esophagus, stomach, small intestine where most absorption happens, then large intestine.' },
    { type:'hotspot', label:'Hot spot · Heart', scene:'heart', q:'Click the marker on the chamber that pumps oxygenated blood into the aorta. (Front view: the heart\'s left side is on your right.)',
      markers:[[35,30],[65,30],[35,72],[65,72]], names:['Right atrium','Left atrium','Right ventricle','Left ventricle'], correct:3, why:'Marker 4 is the left ventricle, lower right as you look at it. Markers 1 and 2 are atria; marker 3 is the right ventricle, which pumps to the lungs.' },
    { type:'hotspot', label:'Hot spot · Cell', scene:'cell', q:'Click the marker on the structure that contains most of the cell\'s DNA.',
      markers:[[50,50],[82,24],[18,78],[50,8]], names:['Nucleus','Mitochondrion','Cytoplasm','Cell membrane'], correct:0, why:'Marker 1 is the nucleus at the center. The others sit on a mitochondrion, cytoplasm structures, and the membrane.' },
    { type:'hotspot', label:'Hot spot · Lungs', scene:'lungs', q:'Click the marker on the muscle that drives quiet inhalation.',
      markers:[[50,12],[50,34],[24,58],[50,90]], names:['Trachea','Bronchi','Lung tissue','Diaphragm'], correct:3, why:'Marker 4 is the diaphragm below the lungs. Above it are the trachea, the branching bronchi, and lung tissue.' },
    { type:'hotspot', label:'Hot spot · Heart', scene:'heart', q:'Click the marker on the chamber that first receives oxygen-poor blood returning from the body.',
      markers:[[35,30],[65,30],[35,72],[65,72]], names:['Right atrium','Left atrium','Right ventricle','Left ventricle'], correct:0, why:'Marker 1 is the right atrium. Blood then goes to the right ventricle, lungs, left atrium, and left ventricle.' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
