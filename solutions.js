'use strict';
/* Step-by-step worked solutions for every math question and every
   calculation question elsewhere (the same 65 ids formulas.js maps).
   Shown only after a recorded final answer: in full and open when the
   answer was wrong, expandable when it was right, and never on a
   Second Chance first attempt, which sets no answered state.
   Each entry is the question in plain words, the formula with this
   problem's own numbers plugged in, one arithmetic step per line with
   units and no skipped moves, a quick reverse or sanity check, and a
   one-line remember rule. The general formula is rendered from
   formulas.js and the trap behind each wrong choice from the
   question's own why-wrong list, so nothing here can disagree with
   the card shown before answering. verify holds [expression, expected]
   arithmetic pairs for the numeric claims; test-engine.js evaluates
   every one. Conceptual items with no numbers (the scatterplot) carry
   an empty verify rather than invented arithmetic.
   Works in the browser and in Node. */
(function (root) {
  root.QUIZ_SOLUTIONS =   {
    "math-01": {
      "ask": "Add the two fractions 3/8 and 5/12 and give the total as one fraction. Their pieces are different sizes, so they must be rewritten first.",
      "check": "Work backward: 19/24 − 10/24 = 9/24, and 9/24 simplifies to 3/8, which is the fraction we started with.",
      "remember": "Same denominator first, then add the numerators and never the denominators.",
      "setup": "With a common denominator of 24: 3/8 + 5/12 = 9/24 + 10/24 = (9 + 10)/24.",
      "steps": [
        "Find a common denominator, a bottom number both denominators can become: 8 × 3 = 24 and 12 × 2 = 24, so use 24.",
        "Rewrite 3/8 by multiplying its numerator and denominator by 3: 3 × 3 = 9, so 3/8 = 9/24. This is allowed because multiplying the top and bottom by the same number does not change the value.",
        "Rewrite 5/12 by multiplying its numerator and denominator by 2: 5 × 2 = 10, so 5/12 = 10/24.",
        "Now the pieces are the same size, so add only the numerators: 9 + 10 = 19, and keep the denominator 24.",
        "The answer is 19/24. The numerator 19 and the denominator 24 share no factor bigger than 1, so it is already in simplest form."
      ],
      "verify": [
        [
          "8*3",
          "24"
        ],
        [
          "12*2",
          "24"
        ],
        [
          "3*3",
          "9"
        ],
        [
          "5*2",
          "10"
        ],
        [
          "9/24+10/24",
          "19/24"
        ],
        [
          "3/8+5/12",
          "19/24"
        ],
        [
          "19/24-10/24",
          "3/8"
        ]
      ]
    },
    "math-02": {
      "ask": "Subtract 5/6 from the mixed number 2 1/4. The answer should be a mixed number.",
      "check": "Add the answer back: 1 5/12 + 5/6 = 17/12 + 10/12 = 27/12, which is 2 1/4, the number we started with.",
      "remember": "For mixed numbers, make one fraction, use a common denominator, then subtract the numerators.",
      "setup": "With a common denominator of 12: 2 1/4 − 5/6 = 27/12 − 10/12 = (27 − 10)/12.",
      "steps": [
        "Turn 2 1/4 into one fraction: 2 × 4 + 1 = 9, so 2 1/4 = 9/4. This works because each whole is 4 fourths, plus the extra 1 fourth.",
        "Find a common denominator: 4 × 3 = 12 and 6 × 2 = 12, so use 12.",
        "Rewrite 9/4 by multiplying its numerator and denominator by 3: 9 × 3 = 27, so 9/4 = 27/12. Multiplying the top and bottom by the same number keeps the value the same.",
        "Rewrite 5/6 by multiplying its numerator and denominator by 2: 5 × 2 = 10, so 5/6 = 10/12.",
        "The pieces are now the same size, so subtract only the numerators: 27 − 10 = 17, and keep the denominator 12, giving 17/12.",
        "Turn 17/12 back into a mixed number: 12/12 is 1 whole and 17 − 12 = 5 twelfths are left, so the answer is 1 5/12."
      ],
      "verify": [
        [
          "2*4+1",
          "9"
        ],
        [
          "4*3",
          "12"
        ],
        [
          "6*2",
          "12"
        ],
        [
          "9*3",
          "27"
        ],
        [
          "5*2",
          "10"
        ],
        [
          "27/12-10/12",
          "17/12"
        ],
        [
          "17-12",
          "5"
        ],
        [
          "17/12+10/12",
          "9/4"
        ]
      ]
    },
    "math-03": {
      "ask": "Multiply 4/9 by 3/8 and give the product in simplest form, meaning with no common factor left to cancel.",
      "check": "Work backward by dividing: 1/6 ÷ 3/8 = 1/6 × 8/3 = 8/18, which simplifies to 4/9, the first fraction.",
      "remember": "Multiplying fractions goes straight across, tops with tops and bottoms with bottoms, then simplify.",
      "setup": "4/9 × 3/8 = (4 × 3)/(9 × 8), then simplify.",
      "steps": [
        "Multiply the numerators, the top numbers: 4 × 3 = 12. Fraction multiplication works straight across, so no common denominator is needed.",
        "Multiply the denominators, the bottom numbers: 9 × 8 = 72.",
        "Put the two results together as one fraction: 12/72.",
        "Simplify by dividing the numerator and the denominator by their common factor 12: 12 ÷ 12 = 1 and 72 ÷ 12 = 6. Dividing the top and bottom by the same number does not change the value.",
        "The answer is 1/6."
      ],
      "verify": [
        [
          "4*3",
          "12"
        ],
        [
          "9*8",
          "72"
        ],
        [
          "12/12",
          "1"
        ],
        [
          "72/12",
          "6"
        ],
        [
          "4/9*3/8",
          "1/6"
        ],
        [
          "1/6*8/3",
          "4/9"
        ]
      ]
    },
    "math-04": {
      "ask": "Divide 5/6 by 10/9. Dividing by a fraction is done by multiplying by its flipped form.",
      "check": "Multiply the answer by the fraction we divided by: 3/4 × 10/9 = 30/36, which simplifies to 5/6, the number we started with.",
      "remember": "Keep the first fraction, flip the second into its reciprocal, then multiply.",
      "setup": "5/6 ÷ 10/9 = 5/6 × 9/10, where 9/10 is the reciprocal of 10/9.",
      "steps": [
        "Keep the first fraction, 5/6, exactly as it is, and flip the second fraction into its reciprocal: 10/9 becomes 9/10. This is allowed because dividing by a fraction is the same move as multiplying by its reciprocal.",
        "Change the division into multiplication: 5/6 × 9/10.",
        "Multiply the numerators: 5 × 9 = 45.",
        "Multiply the denominators: 6 × 10 = 60, giving 45/60.",
        "Simplify by dividing the numerator and the denominator by their common factor 15: 45 ÷ 15 = 3 and 60 ÷ 15 = 4. Dividing the top and bottom by the same number keeps the value the same.",
        "The answer is 3/4."
      ],
      "verify": [
        [
          "5*9",
          "45"
        ],
        [
          "6*10",
          "60"
        ],
        [
          "45/15",
          "3"
        ],
        [
          "60/15",
          "4"
        ],
        [
          "5/6*9/10",
          "3/4"
        ],
        [
          "3/4*10/9",
          "5/6"
        ]
      ]
    },
    "math-05": {
      "ask": "Rewrite the decimal 0.625 as a percent. The amount stays the same; only the way it is written changes.",
      "check": "Go the other way: 62.5 ÷ 100 = 0.625, which is the decimal we started with. It also makes sense because 0.625 is a little more than one half, and 62.5% is a little more than 50%.",
      "remember": "Decimal to percent: multiply by 100, moving the decimal point two places right, then add %.",
      "setup": "Percent = decimal × 100, so 0.625 × 100, then add the % sign.",
      "steps": [
        "A percent means an amount out of 100, so multiply the decimal by 100. Since 100 = 10 × 10, this moves the decimal point two places to the right.",
        "First move: 0.625 × 10 = 6.25.",
        "Second move: 6.25 × 10 = 62.5.",
        "Add the % sign, so the answer is 62.5%."
      ],
      "verify": [
        [
          "10*10",
          "100"
        ],
        [
          "0.625*10",
          "6.25"
        ],
        [
          "6.25*10",
          "62.5"
        ],
        [
          "0.625*100",
          "62.5"
        ],
        [
          "62.5/100",
          "0.625"
        ]
      ]
    },
    "math-06": {
      "ask": "Rewrite 36% as a fraction in simplest form, with no common factor left in the top and bottom.",
      "check": "Turn it back: 9/25 = 0.36, and 0.36 × 100 = 36, so it is 36% again.",
      "remember": "Percent to fraction: put the percent number over 100, then simplify.",
      "setup": "36% = 36/100, then simplify by dividing the numerator and the denominator by 4.",
      "steps": [
        "A percent means an amount out of 100, so write 36% as the fraction 36/100.",
        "Find a number that divides both 36 and 100: their greatest common factor is 4.",
        "Divide the numerator by 4: 36 ÷ 4 = 9.",
        "Divide the denominator by 4: 100 ÷ 4 = 25. Dividing the top and bottom by the same number is allowed because it does not change the value.",
        "The answer is 9/25, and 9 and 25 share no factor bigger than 1, so it is in simplest form."
      ],
      "verify": [
        [
          "36/4",
          "9"
        ],
        [
          "100/4",
          "25"
        ],
        [
          "36/100",
          "9/25"
        ],
        [
          "9/25",
          "0.36"
        ],
        [
          "0.36*100",
          "36"
        ]
      ]
    },
    "math-07": {
      "ask": "A cart holds 250 gloves in all, and 18% of them are size small. Find how many gloves that percent stands for.",
      "check": "45 ÷ 250 = 0.18, and 0.18 × 100 = 18, so 45 gloves really is 18% of 250 gloves.",
      "remember": "Percent of a whole: write the percent over 100 and multiply by the whole amount.",
      "setup": "Part = (18/100) × 250 gloves, where 250 gloves is the whole amount.",
      "steps": [
        "Write the percent as a fraction: 18% = 18/100, because a percent is an amount out of 100.",
        "Multiply the numerator by the whole amount: 18 × 250 = 4,500. This is allowed because taking 18/100 of 250 gloves means 18 lots of 250 gloves, then splitting into 100 equal parts.",
        "Divide by the denominator: 4,500 ÷ 100 = 45.",
        "The unit stays gloves, so the answer is 45 size small gloves."
      ],
      "verify": [
        [
          "18*250",
          "4500"
        ],
        [
          "4500/100",
          "45"
        ],
        [
          "18/100*250",
          "45"
        ],
        [
          "45/250",
          "0.18"
        ],
        [
          "0.18*100",
          "18"
        ]
      ]
    },
    "math-08": {
      "ask": "Attendance went up from 80 people to 92 people. Find the increase as a percent of the starting number, not just the number of extra people.",
      "check": "15% of 80 people is 0.15 × 80 = 12 people, and 80 people + 12 people = 92 people, the new attendance.",
      "remember": "Percent change is the change divided by the old value, never by the new one.",
      "setup": "Percent increase = (92 people − 80 people) ÷ 80 people × 100.",
      "steps": [
        "Find the change first: 92 people − 80 people = 12 people.",
        "Compare that change with the starting value, 80 people, because a percent change is always measured against where you started: 12/80.",
        "Simplify the fraction by dividing the numerator and the denominator by 4: 12 ÷ 4 = 3 and 80 ÷ 4 = 20, giving 3/20.",
        "Turn it into a decimal: 3 ÷ 20 = 0.15. The people units cancel, because people are being compared with people.",
        "Turn the decimal into a percent: 0.15 × 100 = 15, so the answer is a 15% increase."
      ],
      "verify": [
        [
          "92-80",
          "12"
        ],
        [
          "12/4",
          "3"
        ],
        [
          "80/4",
          "20"
        ],
        [
          "3/20",
          "0.15"
        ],
        [
          "0.15*100",
          "15"
        ],
        [
          "0.15*80",
          "12"
        ],
        [
          "80+12",
          "92"
        ]
      ]
    },
    "math-09": {
      "ask": "A jacket costs $64 and is 25% off. Find the price you actually pay before tax, not the amount taken off.",
      "check": "The discount itself is $64 × 0.25 = $16, and $64 − $16 = $48, the same sale price.",
      "remember": "After a percent off, you pay the rest of the whole price, so subtract the percent from 1 first.",
      "setup": "Sale price = $64 × (1 − 25/100), where 25 is the percent off.",
      "steps": [
        "Write the percent off as a decimal: 25/100 = 0.25.",
        "Find the part of the price you still pay: 1 − 0.25 = 0.75. This is allowed because the whole price is 1, and 0.25 of it is removed.",
        "Write 0.75 as the fraction 3/4, so you pay three quarters of $64.",
        "Find one quarter of the price: $64 ÷ 4 = $16.",
        "Take three of those quarters: $16 × 3 = $48, so the sale price before tax is $48."
      ],
      "verify": [
        [
          "25/100",
          "0.25"
        ],
        [
          "1-0.25",
          "0.75"
        ],
        [
          "3/4",
          "0.75"
        ],
        [
          "64/4",
          "16"
        ],
        [
          "16*3",
          "48"
        ],
        [
          "64*0.25",
          "16"
        ],
        [
          "64-16",
          "48"
        ]
      ]
    },
    "math-10": {
      "ask": "Put −1/3, −0.4, 0.25 and 2/7 in order from least to greatest. Two are fractions and two are decimals, so they need one common form first.",
      "check": "The exact gaps agree: 0.4 − 1/3 = 1/15, so −0.4 really is farther from zero than −1/3, and 2/7 − 0.25 = 1/28, so 2/7 really is a little bigger than 0.25.",
      "remember": "Convert everything to decimals, and remember that farther from zero means smaller for negatives.",
      "setup": "As decimals: −1/3 is about −0.333, −0.4 stays −0.4, 0.25 stays 0.25, and 2/7 is about 0.286.",
      "steps": [
        "Turn −1/3 into a decimal by dividing the numerator by the denominator: 1 ÷ 3 is about 0.333, so −1/3 is about −0.333. The negative sign stays.",
        "Turn 2/7 into a decimal the same way: 2 ÷ 7 is about 0.286.",
        "Compare the two negative numbers: −0.4 is farther from zero and farther left on the number line than about −0.333, so −0.4 is the smaller one.",
        "Compare the two positive numbers: 0.25 is less than about 0.286, so 0.25 comes before 2/7.",
        "Every negative number is less than every positive number, so the order from least to greatest is −0.4, −1/3, 0.25, 2/7."
      ],
      "verify": [
        [
          "0.4-1/3",
          "1/15"
        ],
        [
          "-1/3-(-0.4)",
          "1/15"
        ],
        [
          "2/7-0.25",
          "1/28"
        ],
        [
          "0.25",
          "1/4"
        ],
        [
          "0.4",
          "2/5"
        ]
      ]
    },
    "math-11": {
      "ask": "Divide 7.2 by 0.09. The number you are dividing by is a decimal smaller than 1, so the answer should come out larger than 7.2.",
      "check": "Multiply back: 80 × 0.09 = 7.2, the number we started with.",
      "remember": "Dividing by a decimal: move both decimal points the same number of places until the divisor is whole.",
      "setup": "Multiply both numbers by 100: 7.2 ÷ 0.09 = 720 ÷ 9.",
      "steps": [
        "Look at the divisor, the number you are dividing by: 0.09 has two decimal places, so multiply both numbers by 100 to make it a whole number.",
        "Multiply the divisor: 0.09 × 100 = 9.",
        "Multiply the other number by the same 100: 7.2 × 100 = 720. This is allowed because scaling both numbers by the same amount does not change how many times one fits into the other.",
        "Now divide the whole numbers: 720 ÷ 9 = 80, so the answer is 80."
      ],
      "verify": [
        [
          "0.09*100",
          "9"
        ],
        [
          "7.2*100",
          "720"
        ],
        [
          "720/9",
          "80"
        ],
        [
          "7.2/0.09",
          "80"
        ],
        [
          "80*0.09",
          "7.2"
        ]
      ]
    },
    "math-12": {
      "ask": "Work out 6 + 3 × (8 − 5)², doing the parts in the agreed order instead of simply going left to right.",
      "check": "Work backward: 33 − 6 = 27, and 27 ÷ 3 = 9, which is 3², the squared parentheses.",
      "remember": "Parentheses, then exponents, then multiplication and division, then addition and subtraction.",
      "setup": "6 + 3 × (8 − 5)², with parentheses first, then the exponent, then multiplication, then addition.",
      "steps": [
        "Parentheses come first: 8 − 5 = 3, so the problem becomes 6 + 3 × 3².",
        "Next the exponent: 3² means 3 × 3 = 9, so the problem becomes 6 + 3 × 9. The exponent 2 says how many times 3 is used as a factor, not 3 × 2.",
        "Next multiplication, which comes before addition: 3 × 9 = 27, so the problem becomes 6 + 27.",
        "Last, add: 6 + 27 = 33, so the answer is 33."
      ],
      "verify": [
        [
          "8-5",
          "3"
        ],
        [
          "3*3",
          "9"
        ],
        [
          "3*9",
          "27"
        ],
        [
          "6+27",
          "33"
        ],
        [
          "6+3*(8-5)**2",
          "33"
        ],
        [
          "33-6",
          "27"
        ],
        [
          "27/3",
          "9"
        ]
      ]
    },
    "math-13": {
      "ask": "Multiply 2³ by 2⁴. Both powers have the same base, 2, which makes the exponents easy to combine.",
      "check": "Work each power out on its own: 2³ = 8 and 2⁴ = 16, and 8 × 16 = 128, the same answer.",
      "remember": "Same base and multiplying: keep the base and add the exponents.",
      "setup": "2³ × 2⁴ = 2 raised to (3 + 4), because the base 2 is the same in both powers.",
      "steps": [
        "Add the exponents: 3 + 4 = 7, giving 2⁷. This is allowed because 2³ is three 2s multiplied and 2⁴ is four more 2s, which is seven 2s in all.",
        "Start working out the power: 2⁴ = 2 × 2 × 2 × 2 = 16.",
        "One more factor of 2: 2⁵ = 16 × 2 = 32.",
        "One more factor of 2: 2⁶ = 32 × 2 = 64.",
        "One more factor of 2: 2⁷ = 64 × 2 = 128, so the answer is 128."
      ],
      "verify": [
        [
          "3+4",
          "7"
        ],
        [
          "2*2*2*2",
          "16"
        ],
        [
          "16*2",
          "32"
        ],
        [
          "32*2",
          "64"
        ],
        [
          "64*2",
          "128"
        ],
        [
          "2**3*2**4",
          "128"
        ],
        [
          "8*16",
          "128"
        ]
      ]
    },
    "math-14": {
      "ask": "Work out √144 + 3². One part is a square root and the other is a square, and each is finished before adding.",
      "check": "21 − 9 = 12, and 12² = 144, so 12 really is the square root of 144.",
      "remember": "Finish the square root and the exponent first, then add or subtract.",
      "setup": "√144 + 3² = 12 + 9, once the square root and the exponent are worked out.",
      "steps": [
        "The square root of 144 asks which number multiplied by itself gives 144: 12 × 12 = 144.",
        "So √144 = 12. Squaring and taking a square root undo each other.",
        "Work out the exponent part: 3² means 3 × 3 = 9.",
        "Now add the two finished parts: 12 + 9 = 21, so the answer is 21."
      ],
      "verify": [
        [
          "12*12",
          "144"
        ],
        [
          "Math.sqrt(144)",
          "12"
        ],
        [
          "3*3",
          "9"
        ],
        [
          "12+9",
          "21"
        ],
        [
          "Math.sqrt(144)+3**2",
          "21"
        ],
        [
          "21-9",
          "12"
        ]
      ]
    },
    "math-15": {
      "ask": "Choose the best estimate of 19.8 × 4.1. An estimate is a close, easy answer, not the exact product.",
      "check": "The exact product is 19.8 × 4.1 = 81.18, which is only 1.18 away from the estimate of 80, so 80 is close.",
      "remember": "To estimate, round each number to a friendly one first, then do the easy arithmetic.",
      "setup": "Round each factor to a friendly number first: 19.8 × 4.1 is about 20 × 4.",
      "steps": [
        "Round 19.8 to the nearest whole number: it is only 0.2 below 20, so use 20.",
        "Round 4.1 to the nearest whole number: it is only 0.1 above 4, so use 4. Rounding to the nearest whole number is allowed here because an estimate only has to land near the exact answer.",
        "Multiply the rounded numbers: 20 × 4 = 80.",
        "The best estimate is 80."
      ],
      "verify": [
        [
          "20-19.8",
          "0.2"
        ],
        [
          "4.1-4",
          "0.1"
        ],
        [
          "20*4",
          "80"
        ],
        [
          "19.8*4.1",
          "81.18"
        ],
        [
          "81.18-80",
          "1.18"
        ]
      ]
    },
    "math-16": {
      "ask": "Round 7.486 to the nearest hundredth, which means keeping two decimal places.",
      "check": "7.486 − 7.48 = 0.006, while 7.49 − 7.486 = 0.004, so 7.486 is closer to 7.49.",
      "remember": "Look only at the digit after the place you keep: 5 or more rounds up, less than 5 stays.",
      "setup": "In 7.486 the hundredths digit is 8, and the digit right after it, the thousandths digit, is 6.",
      "steps": [
        "Find the place you keep: the hundredths place is the second decimal place, so in 7.486 you keep up to the 8, giving 7.48 so far.",
        "Look only at the digit right after it: the thousandths digit is 6.",
        "6 is 5 or more, so the hundredths digit rounds up. This is the rule because 6 thousandths is more than half of the next hundredth.",
        "Add 1 to the hundredths digit: 8 + 1 = 9.",
        "Drop the digits after the hundredths place, so the answer is 7.49."
      ],
      "verify": [
        [
          "8+1",
          "9"
        ],
        [
          "7.486-7.48",
          "0.006"
        ],
        [
          "7.49-7.486",
          "0.004"
        ],
        [
          "7.48+0.01",
          "7.49"
        ]
      ]
    },
    "math-17": {
      "ask": "Two groups share 64 chairs in a ratio of 3 to 5. Find how many chairs the larger group, the 5 in the ratio, receives.",
      "check": "The smaller group gets 3 × 8 chairs = 24 chairs, and 24 chairs + 40 chairs = 64 chairs. Also 24 and 40 both divide by 8 to give 3 and 5, the original ratio.",
      "remember": "Add the ratio numbers to get the parts, divide the total by the parts, then multiply by each share.",
      "setup": "One part = 64 chairs ÷ (3 + 5), and the larger share = 5 × one part.",
      "steps": [
        "Add the numbers in the ratio to get the total number of parts: 3 + 5 = 8 parts.",
        "Split the chairs evenly among those parts: 64 chairs ÷ 8 parts = 8 chairs in each part. This is allowed because every part in a ratio is the same size.",
        "The larger group has 5 of the 8 parts.",
        "Multiply: 5 × 8 chairs = 40 chairs, so the larger group gets 40 chairs."
      ],
      "verify": [
        [
          "3+5",
          "8"
        ],
        [
          "64/8",
          "8"
        ],
        [
          "5*8",
          "40"
        ],
        [
          "3*8",
          "24"
        ],
        [
          "24+40",
          "64"
        ],
        [
          "24/8",
          "3"
        ],
        [
          "40/8",
          "5"
        ]
      ]
    },
    "math-18": {
      "ask": "Solve the proportion 4/15 = x/60, finding the value of the variable x that makes the two ratios equal.",
      "check": "Put 16 back in: 16/60 simplifies by dividing the numerator and the denominator by 4 to give 4/15, which matches the other side of the proportion.",
      "remember": "In a proportion, cross-multiply, then divide to get the variable on its own.",
      "setup": "Cross-multiplying 4/15 = x/60 gives the equation 15 × x = 4 × 60.",
      "steps": [
        "Cross-multiply, meaning multiply each numerator by the denominator across from it: 15 × x = 4 × 60. This is allowed because equal fractions always give equal cross products.",
        "Work out the number side: 4 × 60 = 240, so the equation is 15x = 240.",
        "Undo the multiplication by 15 by dividing both sides by 15: 240 ÷ 15 = 16. Doing the same thing to both sides keeps the equation balanced.",
        "The variable is now on its own, so x = 16."
      ],
      "verify": [
        [
          "4*60",
          "240"
        ],
        [
          "240/15",
          "16"
        ],
        [
          "15*16",
          "240"
        ],
        [
          "16/4",
          "4"
        ],
        [
          "60/4",
          "15"
        ],
        [
          "16/60",
          "4/15"
        ]
      ]
    },
    "math-19": {
      "ask": "A bus travels 156 miles in 3 hours at a steady speed. Find how many miles it covers in each hour.",
      "check": "52 miles per hour × 3 hours = 156 miles, the full distance, and 52 mph is a believable bus speed.",
      "remember": "Speed is distance divided by time, with the units carried through.",
      "setup": "Speed = distance ÷ time = 156 miles ÷ 3 hours.",
      "steps": [
        "Split 156 miles into easier pieces: 150 miles + 6 miles = 156 miles. This is allowed because dividing a total can be done piece by piece.",
        "Divide the first piece by the time: 150 miles ÷ 3 hours = 50 miles per hour.",
        "Divide the second piece by the time: 6 miles ÷ 3 hours = 2 miles per hour.",
        "Add the two pieces: 50 miles per hour + 2 miles per hour = 52 miles per hour.",
        "Miles per hour is written mph, so the speed is 52 mph."
      ],
      "verify": [
        [
          "150+6",
          "156"
        ],
        [
          "150/3",
          "50"
        ],
        [
          "6/3",
          "2"
        ],
        [
          "50+2",
          "52"
        ],
        [
          "156/3",
          "52"
        ],
        [
          "52*3",
          "156"
        ]
      ]
    },
    "math-20": {
      "ask": "On a map, 1.5 cm stands for 12 km in real life. Find how many kilometers 4 cm on the same map stands for.",
      "check": "The original scale still fits: 1.5 cm × 8 km per centimeter = 12 km, and 32 km ÷ 4 cm = 8 km per centimeter, the same rate.",
      "remember": "For a map scale, find the real distance for 1 unit first, then multiply by the map distance.",
      "setup": "The scale is one ratio, so 1.5 cm to 12 km must equal 4 cm to x km. First find the kilometers for 1 cm: 12 km ÷ 1.5 cm.",
      "steps": [
        "Find what 1 cm stands for by dividing 12 km by 1.5 cm. To avoid the decimal, multiply both numbers by 2: 12 × 2 = 24 and 1.5 × 2 = 3. This is allowed because scaling both numbers in a ratio by the same amount does not change the ratio.",
        "Divide: 24 km ÷ 3 cm = 8 km for each centimeter on the map.",
        "The map distance is 4 cm, and each centimeter is worth the same 8 km.",
        "Multiply: 4 cm × 8 km per centimeter = 32 km, so 4 cm represents 32 km."
      ],
      "verify": [
        [
          "12*2",
          "24"
        ],
        [
          "1.5*2",
          "3"
        ],
        [
          "24/3",
          "8"
        ],
        [
          "12/1.5",
          "8"
        ],
        [
          "4*8",
          "32"
        ],
        [
          "1.5*8",
          "12"
        ],
        [
          "32/4",
          "8"
        ]
      ]
    },
    "math-21": {
      "ask": "Find the value of the variable x that makes the equation 3x − 7 = 20 true.",
      "check": "Put 9 back into the original equation: 3 × 9 − 7 = 27 − 7 = 20, which matches the right side.",
      "remember": "Undo addition or subtraction first, then divide by the number multiplying the variable.",
      "setup": "Undo the subtraction first, then undo the multiplication: 3x − 7 + 7 = 20 + 7, then divide both sides by 3.",
      "steps": [
        "Add 7 to both sides, because adding 7 undoes subtracting 7 and doing the same thing to both sides keeps the equation balanced: 3x − 7 + 7 = 20 + 7.",
        "Simplify both sides: −7 + 7 = 0 and 20 + 7 = 27, so 3x = 27.",
        "Divide both sides by 3, because 3 is multiplying x and division undoes that multiplication: 3x ÷ 3 = 27 ÷ 3.",
        "Work out the division: 27 ÷ 3 = 9, so the answer is x = 9."
      ],
      "verify": [
        [
          "20+7",
          "27"
        ],
        [
          "27/3",
          "9"
        ],
        [
          "3*9",
          "27"
        ],
        [
          "3*9-7",
          "20"
        ]
      ]
    },
    "math-22": {
      "ask": "Find the value of the variable x in the equation 5(x − 2) = 30.",
      "check": "Put 8 back in: 8 − 2 = 6, and 5 × 6 = 30, which matches the original equation.",
      "remember": "Clear the number outside the parentheses first, then get the variable by itself.",
      "setup": "Divide both sides by the 5 outside the parentheses first: 5(x − 2) ÷ 5 = 30 ÷ 5.",
      "steps": [
        "Divide both sides by 5, because division undoes the multiplication by 5 and keeps the equation balanced: 5(x − 2) ÷ 5 = 30 ÷ 5.",
        "Simplify: 30 ÷ 5 = 6, so the equation is now x − 2 = 6.",
        "Add 2 to both sides, because adding 2 undoes subtracting 2: x − 2 + 2 = 6 + 2.",
        "Work out the right side: 6 + 2 = 8, so the answer is x = 8."
      ],
      "verify": [
        [
          "30/5",
          "6"
        ],
        [
          "6+2",
          "8"
        ],
        [
          "8-2",
          "6"
        ],
        [
          "5*(8-2)",
          "30"
        ]
      ]
    },
    "math-23": {
      "ask": "Find the value of the variable x in the equation x/4 + 3 = 11. Here x is the numerator and 4 is the denominator.",
      "check": "Put 32 back in: 32 ÷ 4 = 8, and 8 + 3 = 11, which matches the original equation.",
      "remember": "Remove the added number first, then multiply by the denominator under the variable.",
      "setup": "Undo the + 3 first, then multiply by the denominator: x/4 + 3 − 3 = 11 − 3, then multiply both sides by 4.",
      "steps": [
        "Subtract 3 from both sides, because subtracting 3 undoes adding 3 and keeps the equation balanced: x/4 + 3 − 3 = 11 − 3.",
        "Simplify the right side: 11 − 3 = 8, so x/4 = 8.",
        "Multiply both sides by 4, because x is being divided by 4 and multiplication undoes that division: x/4 × 4 = 8 × 4.",
        "Work out the multiplication: 8 × 4 = 32, so the answer is x = 32."
      ],
      "verify": [
        [
          "11-3",
          "8"
        ],
        [
          "8*4",
          "32"
        ],
        [
          "32/4",
          "8"
        ],
        [
          "32/4+3",
          "11"
        ]
      ]
    },
    "math-24": {
      "ask": "Solve the inequality −2x < 14. The answer will describe many possible values of the variable x, not just one number.",
      "check": "Test x = 0, which is greater than −7: −2 × 0 = 0, and 0 < 14, so it works. At the boundary x = −7, −2 × (−7) = 14, which is not less than 14.",
      "remember": "Multiplying or dividing an inequality by a negative number always flips the sign.",
      "setup": "Divide both sides by −2 and flip the inequality sign: −2x ÷ (−2) > 14 ÷ (−2).",
      "steps": [
        "Divide both sides by −2, because −2 is multiplying x and division undoes that multiplication: −2x ÷ (−2) and 14 ÷ (−2).",
        "Work out the number side: 14 ÷ (−2) = −7, because a positive number divided by a negative number is negative.",
        "Flip < to >, because dividing an inequality by a negative number reverses the order of numbers on the number line.",
        "Write the finished inequality: the answer is x > −7."
      ],
      "verify": [
        [
          "14/(-2)",
          "-7"
        ],
        [
          "-2*0",
          "0"
        ],
        [
          "-2*(-7)",
          "14"
        ]
      ]
    },
    "math-25": {
      "ask": "Turn the words “6 less than twice a number n” into an algebra expression using the variable n.",
      "check": "With the example value n = 10, the words give 20 − 6 = 14 and the expression 2n − 6 also gives 14.",
      "remember": "“Less than” reverses the order you hear: start from the second amount and subtract the first.",
      "setup": "Twice the number is 2 × n = 2n, and 6 less than that amount is 2n − 6.",
      "steps": [
        "Start with the variable n. Twice a number means multiply it by 2, so twice n is 2 × n = 2n.",
        "The words “6 less than” tell you to start from that amount and take 6 away, so write 2n − 6.",
        "Example only, to test the words: let n = 10, so twice the number is 2 × 10 = 20.",
        "In that example, 6 less than 20 is 20 − 6 = 14.",
        "The expression gives the same result, 2 × 10 − 6 = 14, so the answer is 2n − 6."
      ],
      "verify": [
        [
          "2*10",
          "20"
        ],
        [
          "20-6",
          "14"
        ],
        [
          "2*10-6",
          "14"
        ]
      ]
    },
    "math-26": {
      "ask": "Work out the value of 2a² − 3b when the variable a is 3 and the variable b is −4.",
      "check": "The first part is 18 and taking away −12 must make the result bigger than 18. A result of 30 fits, since 18 + 12 = 30.",
      "remember": "Use parentheses when you substitute, do exponents before multiplying, and watch the signs.",
      "setup": "Replace each variable with its value in parentheses: 2(3)² − 3(−4).",
      "steps": [
        "Put the values in with parentheses so the signs stay safe: 2(3)² − 3(−4).",
        "Do the exponent before multiplying, and square only the 3: 3² = 3 × 3 = 9.",
        "Multiply that result by 2: 2 × 9 = 18.",
        "Work out the other term: 3 × (−4) = −12, because a positive times a negative is negative.",
        "Now the expression is 18 − (−12). Subtracting a negative is the same as adding, so this becomes 18 + 12.",
        "Add: 18 + 12 = 30, so the answer is 30."
      ],
      "verify": [
        [
          "3**2",
          "9"
        ],
        [
          "2*9",
          "18"
        ],
        [
          "3*(-4)",
          "-12"
        ],
        [
          "18-(-12)",
          "30"
        ],
        [
          "2*3**2-3*(-4)",
          "30"
        ]
      ]
    },
    "math-27": {
      "ask": "Four identical notebooks plus a $7 pen cost $35 in all. Find the cost of one notebook.",
      "check": "Four notebooks at $7 each cost 4 × $7 = $28, and $28 + $7 for the pen = $35, the given total.",
      "remember": "Take the fixed cost out first, then divide what is left by the number of identical items.",
      "setup": "Let the variable n be the cost of one notebook in dollars: 4n + $7 = $35.",
      "steps": [
        "Subtract $7 from both sides of the equation, because the pen is not part of the notebook cost: 4n = $35 − $7.",
        "Work out what the four notebooks cost together: $35 − $7 = $28, so 4n = $28.",
        "Divide both sides by 4, because the notebooks are identical and the $28 is split into 4 equal shares: n = $28 ÷ 4.",
        "Work out the division: $28 ÷ 4 = $7, so the answer is $7 for one notebook."
      ],
      "verify": [
        [
          "35-7",
          "28"
        ],
        [
          "28/4",
          "7"
        ],
        [
          "4*7",
          "28"
        ],
        [
          "4*7+7",
          "35"
        ]
      ]
    },
    "math-28": {
      "ask": "At the same strength, 250 units are in 5 mL. Find how many milliliters contain 375 units.",
      "check": "The strength matches both ways: 250 units ÷ 5 mL = 50 units per mL, and 375 units ÷ 7.5 mL = 50 units per mL.",
      "remember": "Same strength means equal ratios, so match the units, cross multiply, then divide.",
      "setup": "Write a proportion with matching units in matching places: 250 units / 5 mL = 375 units / x mL.",
      "steps": [
        "Set up the proportion so units are in both numerators and milliliters are in both denominators: 250/5 = 375/x.",
        "Cross multiply, which is allowed because the two ratios are equal: 250 × x = 5 × 375.",
        "Work out the right side: 5 × 375 = 1,875, so 250x = 1,875.",
        "Divide both sides by 250 to get the variable x by itself: x = 1,875 ÷ 250 = 7.5.",
        "Keep the unit from the denominator of the ratio, so the answer is 7.5 mL."
      ],
      "verify": [
        [
          "5*375",
          "1875"
        ],
        [
          "1875/250",
          "7.5"
        ],
        [
          "250/5",
          "50"
        ],
        [
          "375/7.5",
          "50"
        ],
        [
          "375/250",
          "1.5"
        ],
        [
          "5*1.5",
          "7.5"
        ]
      ]
    },
    "math-29": {
      "ask": "Convert 2.4 liters into milliliters.",
      "check": "Go backward: 2,400 mL ÷ 1,000 mL per L = 2.4 L, the amount you started with.",
      "remember": "Liters to milliliters: multiply by 1,000, because the unit gets smaller and the number gets bigger.",
      "setup": "1 L = 1,000 mL, so 2.4 L × 1,000 mL per L = the amount in milliliters.",
      "steps": [
        "A milliliter is a much smaller unit than a liter, so the same amount of liquid needs a bigger number. That means multiply by 1,000, not divide.",
        "Split 2.4 into 2 + 0.4 so no step is skipped. First, 2 L × 1,000 mL per L = 2,000 mL.",
        "Next, 0.4 L × 1,000 mL per L = 400 mL.",
        "Add the two parts: 2,000 mL + 400 mL = 2,400 mL, so the answer is 2,400 mL."
      ],
      "verify": [
        [
          "2*1000",
          "2000"
        ],
        [
          "0.4*1000",
          "400"
        ],
        [
          "2000+400",
          "2400"
        ],
        [
          "2.4*1000",
          "2400"
        ],
        [
          "2400/1000",
          "2.4"
        ]
      ]
    },
    "math-30": {
      "ask": "Convert 176 pounds into kilograms, using 1 kg = 2.2 lb.",
      "check": "Go backward: 80 kg × 2.2 lb per kg = 176 lb, the weight you started with.",
      "remember": "Pounds to kilograms: divide by 2.2, because the unit gets bigger and the number gets smaller.",
      "setup": "Kilograms = 176 lb ÷ 2.2 lb per kg.",
      "steps": [
        "A kilogram is a bigger unit than a pound, since 1 kg holds 2.2 lb, so the number should get smaller. That means divide by 2.2.",
        "Write the division with its units: 176 lb ÷ 2.2 lb per kg. The pounds cancel and kilograms are left.",
        "Make the divisor a whole number by multiplying both numbers by 10, which does not change the answer: 1,760 ÷ 22.",
        "Work it out: 22 × 80 = 1,760, so 1,760 ÷ 22 = 80.",
        "Attach the unit that is left, so the answer is 80 kg."
      ],
      "verify": [
        [
          "176*10",
          "1760"
        ],
        [
          "2.2*10",
          "22"
        ],
        [
          "22*80",
          "1760"
        ],
        [
          "1760/22",
          "80"
        ],
        [
          "176/2.2",
          "80"
        ],
        [
          "80*2.2",
          "176"
        ]
      ]
    },
    "math-31": {
      "ask": "Convert 66 inches into centimeters, using 1 inch = 2.54 cm.",
      "check": "Go backward: 167.64 cm ÷ 2.54 cm per inch = 66 inches. It also fits real life, since 66 inches is about 168 cm tall.",
      "remember": "Inches to centimeters: multiply by 2.54, because the unit gets smaller and the number gets bigger.",
      "setup": "Centimeters = 66 inches × 2.54 cm per inch.",
      "steps": [
        "A centimeter is a smaller unit than an inch, since each inch holds 2.54 cm, so the number should get bigger. That means multiply by 2.54.",
        "Split 66 into 60 + 6 so no step is skipped. First, 60 inches × 2.54 cm per inch = 152.4 cm.",
        "Next, 6 inches × 2.54 cm per inch = 15.24 cm.",
        "Add the two parts: 152.4 cm + 15.24 cm = 167.64 cm, so the answer is 167.64 cm."
      ],
      "verify": [
        [
          "60*2.54",
          "152.4"
        ],
        [
          "6*2.54",
          "15.24"
        ],
        [
          "152.4+15.24",
          "167.64"
        ],
        [
          "66*2.54",
          "167.64"
        ],
        [
          "167.64/2.54",
          "66"
        ]
      ]
    },
    "math-32": {
      "ask": "Convert a temperature of 38.5°C into Fahrenheit.",
      "check": "Go backward: 101.3 − 32 = 69.3, and 69.3 × 5/9 = 38.5, so you land back on 38.5°C. A fever near 101°F also makes sense.",
      "remember": "Celsius to Fahrenheit: multiply by 9/5 first, then add 32.",
      "setup": "°F = 38.5 × 9/5 + 32, with the multiplication done before the 32 is added.",
      "steps": [
        "A Fahrenheit degree is a smaller step than a Celsius degree, so the count of degrees grows when you multiply by 9/5. The scales also start at different zeros, which is why 32 is added at the end.",
        "Work out 9/5 of 38.5 in two moves. First divide by the denominator: 38.5 ÷ 5 = 7.7.",
        "Then multiply by the numerator: 7.7 × 9 = 69.3.",
        "Add the 32 last, because that is the shift between the two zero points: 69.3 + 32 = 101.3.",
        "Attach the Fahrenheit unit, so the answer is 101.3°F."
      ],
      "verify": [
        [
          "38.5/5",
          "7.7"
        ],
        [
          "7.7*9",
          "69.3"
        ],
        [
          "38.5*9/5",
          "69.3"
        ],
        [
          "69.3+32",
          "101.3"
        ],
        [
          "101.3-32",
          "69.3"
        ],
        [
          "69.3*5/9",
          "38.5"
        ]
      ]
    },
    "math-33": {
      "ask": "Convert a temperature of 77°F into Celsius.",
      "check": "Go backward: 25 × 9/5 = 45, and 45 + 32 = 77, so you land back on 77°F.",
      "remember": "Fahrenheit to Celsius: subtract 32 first, then multiply by 5/9.",
      "setup": "°C = (77 − 32) × 5/9, with the 32 subtracted before any multiplying.",
      "steps": [
        "Subtract 32 first, because the two scales start at different zeros and that shift has to come out before you resize the degrees: 77 − 32 = 45.",
        "A Celsius degree is a bigger step than a Fahrenheit degree, so the count of degrees should shrink. Multiplying by 5/9, a fraction less than 1, does that.",
        "Work out 5/9 of 45 in two moves. First divide by the denominator: 45 ÷ 9 = 5.",
        "Then multiply by the numerator: 5 × 5 = 25.",
        "Attach the Celsius unit, so the answer is 25°C."
      ],
      "verify": [
        [
          "77-32",
          "45"
        ],
        [
          "45/9",
          "5"
        ],
        [
          "5*5",
          "25"
        ],
        [
          "(77-32)*5/9",
          "25"
        ],
        [
          "25*9/5",
          "45"
        ],
        [
          "45+32",
          "77"
        ]
      ]
    },
    "math-34": {
      "ask": "Convert 4 tablespoons into milliliters, using 1 tablespoon = 15 mL.",
      "check": "Go backward: 60 mL ÷ 15 mL per tablespoon = 4 tablespoons, the amount you started with.",
      "remember": "One tablespoon is 15 mL, so multiply the tablespoons by 15 to get milliliters.",
      "setup": "Milliliters = 4 tablespoons × 15 mL per tablespoon.",
      "steps": [
        "A milliliter is a smaller unit than a tablespoon, since each tablespoon holds 15 mL, so the number should get bigger. That means multiply by 15.",
        "Split 15 into 10 + 5 so no step is skipped. First, 4 × 10 mL = 40 mL.",
        "Next, 4 × 5 mL = 20 mL.",
        "Add the two parts: 40 mL + 20 mL = 60 mL, so the answer is 60 mL."
      ],
      "verify": [
        [
          "4*10",
          "40"
        ],
        [
          "4*5",
          "20"
        ],
        [
          "40+20",
          "60"
        ],
        [
          "4*15",
          "60"
        ],
        [
          "60/15",
          "4"
        ]
      ]
    },
    "math-35": {
      "ask": "Convert 4,500 milligrams into grams.",
      "check": "Go backward: 4.5 g × 1,000 mg per g = 4,500 mg, the mass you started with.",
      "remember": "Milligrams to grams: divide by 1,000, because the unit gets bigger and the number gets smaller.",
      "setup": "1 g = 1,000 mg, so grams = 4,500 mg ÷ 1,000 mg per g.",
      "steps": [
        "A gram is a much bigger unit than a milligram, so the same mass needs a smaller number. That means divide by 1,000, not multiply.",
        "Split 4,500 mg into 4,000 mg + 500 mg so no step is skipped. First, 4,000 mg ÷ 1,000 mg per g = 4 g.",
        "Next, 500 mg ÷ 1,000 mg per g = 0.5 g, because 500 is half of 1,000.",
        "Add the two parts: 4 g + 0.5 g = 4.5 g, so the answer is 4.5 g."
      ],
      "verify": [
        [
          "4000/1000",
          "4"
        ],
        [
          "500/1000",
          "0.5"
        ],
        [
          "4+0.5",
          "4.5"
        ],
        [
          "4500/1000",
          "4.5"
        ],
        [
          "4.5*1000",
          "4500"
        ]
      ]
    },
    "math-36": {
      "ask": "Find the mean, which is the average, of 6, 9, 10, 15, and 20.",
      "check": "If every value were 12, the total would be 5 × 12 = 60, the same total as the real values. The mean of 12 also sits between the lowest value, 6, and the highest, 20.",
      "remember": "Mean means add every value, then divide by how many values there are.",
      "setup": "Mean = (6 + 9 + 10 + 15 + 20) ÷ 5, because there are 5 values.",
      "steps": [
        "Add the first two values: 6 + 9 = 15.",
        "Add the next value to that running total: 15 + 10 = 25.",
        "Add the next value: 25 + 15 = 40.",
        "Add the last value: 40 + 20 = 60, so the sum of all the values is 60.",
        "Count the values. There are 5 of them, and the mean shares the total evenly across all 5, so divide by 5.",
        "Work out the division: 60 ÷ 5 = 12, so the answer is a mean of 12."
      ],
      "verify": [
        [
          "6+9",
          "15"
        ],
        [
          "15+10",
          "25"
        ],
        [
          "25+15",
          "40"
        ],
        [
          "40+20",
          "60"
        ],
        [
          "6+9+10+15+20",
          "60"
        ],
        [
          "60/5",
          "12"
        ],
        [
          "5*12",
          "60"
        ]
      ]
    },
    "math-37": {
      "ask": "Find the median, the middle value, of 4, 8, 3, 11, 8, and 15.",
      "check": "In the sorted list, 3 values are at or below the first 8 and 3 values are at or above the second 8, so 8 really is the center. The repeat of 8 still counts as two separate values.",
      "remember": "Sort first, then take the middle value, or the average of the two middle values if the count is even.",
      "setup": "Sort first: 3, 4, 8, 8, 11, 15. With 6 values, the median is the average of the two middle values.",
      "steps": [
        "Sort the values from smallest to largest, because the median is about position in order: 3, 4, 8, 8, 11, 15.",
        "Count the values. There are 6, an even count, so there is no single middle value.",
        "Find the two middle positions: 6 ÷ 2 = 3, so the middle pair is the 3rd value and the next one, the 4th value.",
        "Read those two values off the sorted list. The 3rd is 8 and the 4th is 8.",
        "Average the pair, which is what you do whenever the count is even: (8 + 8) ÷ 2 = 16 ÷ 2 = 8, so the answer is a median of 8."
      ],
      "verify": [
        [
          "6/2",
          "3"
        ],
        [
          "3+1",
          "4"
        ],
        [
          "8+8",
          "16"
        ],
        [
          "16/2",
          "8"
        ],
        [
          "(8+8)/2",
          "8"
        ]
      ]
    },
    "math-38": {
      "ask": "Find the mode, the value that appears most often, in 4, 6, 6, 9, 11, 6, 15, and 18.",
      "check": "The counts add back up to the whole list: 3 sixes + 5 single values = 8 values, and the list has 8 numbers.",
      "remember": "Mode is about repeats, so count how often each value shows up.",
      "setup": "Count how many times each value appears. The mode is the value with the highest count, not the biggest value.",
      "steps": [
        "Sort the list so repeats sit together and are easy to count: 4, 6, 6, 6, 9, 11, 15, 18.",
        "Count the 6s. The value 6 appears 3 times.",
        "Count the rest. The values 4, 9, 11, 15, and 18 appear 1 time each, which is 5 values in all.",
        "Compare the counts: 3 appearances beats 1 appearance, so 6 is the most frequent value.",
        "The answer is a mode of 6."
      ],
      "verify": [
        [
          "1+1+1",
          "3"
        ],
        [
          "1+1+1+1+1",
          "5"
        ],
        [
          "3+5",
          "8"
        ]
      ]
    },
    "math-39": {
      "ask": "A data set runs from a lowest value of −3 to a highest value of 18. Find its range, the full spread from low to high.",
      "check": "Walk the number line: from −3 up to 0 is 3 units, and from 0 up to 18 is 18 units. Together that is 3 + 18 = 21 units of spread.",
      "remember": "Range is highest minus lowest, and subtracting a negative lowest value makes the range bigger.",
      "setup": "Range = highest value − lowest value = 18 − (−3).",
      "steps": [
        "Name the two ends first: the highest value is 18 and the lowest value is −3.",
        "Put them into the rule in that order, highest minus lowest: 18 − (−3). The lowest value keeps its negative sign.",
        "Subtracting a negative number is the same as adding, so 18 − (−3) becomes 18 + 3.",
        "Add: 18 + 3 = 21, so the answer is a range of 21."
      ],
      "verify": [
        [
          "18-(-3)",
          "21"
        ],
        [
          "18+3",
          "21"
        ],
        [
          "0-(-3)",
          "3"
        ],
        [
          "18-0",
          "18"
        ],
        [
          "3+18",
          "21"
        ]
      ]
    },
    "math-40": {
      "ask": "A value of 100 is added to numbers that are all near 10. Decide which measure moves the most: the mean, the median, the mode, or the minimum.",
      "check": "The outlier added 100 to a total of 51, almost tripling it to 151, so the mean had to jump. The middle of the sorted list barely shifted, from 10 to 10.5.",
      "remember": "An outlier pulls the mean the most, because the mean is the only measure that uses every value in its total.",
      "setup": "Example only, since the question gives no full data set: use 8, 10, 10, 11, 12, then add the outlier 100 and compare each measure before and after.",
      "steps": [
        "Example only: before the outlier, the values 8, 10, 10, 11, 12 add up to 8 + 10 + 10 + 11 + 12 = 51.",
        "Before the outlier, the mean is 51 ÷ 5 = 10.2, the median is the middle value 10, the mode is 10, and the minimum is 8.",
        "Add the outlier 100. The new total is 51 + 100 = 151 and there are now 6 values.",
        "The new mean is 151 ÷ 6, which is about 25.17, because the mean puts every value, including the 100, into its total.",
        "So the mean moved by about 25.17 − 10.2 = 14.97, a very large jump.",
        "The sorted list is now 8, 10, 10, 11, 12, 100, so the median is (10 + 11) ÷ 2 = 10.5. It moved only 0.5, because the median cares about position, not size.",
        "The mode is still 10, since 10 is still the only repeat, and the minimum is still 8, since adding a large value cannot change the smallest one.",
        "The mean moved about 14.97 while the others moved 0.5 or not at all, so the answer is the mean."
      ],
      "verify": [
        [
          "8+10+10+11+12",
          "51"
        ],
        [
          "51/5",
          "10.2"
        ],
        [
          "51+100",
          "151"
        ],
        [
          "151/6-51/5",
          "449/30"
        ],
        [
          "(10+11)/2",
          "10.5"
        ],
        [
          "10.5-10",
          "0.5"
        ],
        [
          "5+1",
          "6"
        ]
      ]
    },
    "math-41": {
      "ask": "Find how many more visitors came on Thursday than on Monday. “How many more” asks for the difference between those two days only.",
      "check": "Start with Monday and add the difference: 12 + 9 = 21, which is Thursday’s count.",
      "remember": "“How many more” means larger value − smaller value.",
      "setup": "Difference = Thursday visitors − Monday visitors = 21 visitors − 12 visitors",
      "steps": [
        "Read Monday from the graph: 12 visitors.",
        "Read Thursday from the graph: 21 visitors. Tuesday and Wednesday are not part of this comparison.",
        "Put the larger count first, because we want the extra amount on Thursday: 21 visitors − 12 visitors.",
        "Break 12 into 10 + 2 to subtract in easy pieces: 21 − 10 = 11 visitors.",
        "Subtract the other 2: 11 − 2 = 9 visitors. The answer is 9 visitors."
      ],
      "verify": [
        [
          "10+2",
          "12"
        ],
        [
          "21-10",
          "11"
        ],
        [
          "11-2",
          "9"
        ],
        [
          "21-12",
          "9"
        ],
        [
          "12+9",
          "21"
        ]
      ]
    },
    "math-42": {
      "ask": "Find the time stretch when the temperature rose by the greatest number of degrees. Each stretch must be worked out before they can be compared.",
      "check": "67°F + 7°F = 74°F, and 7 is greater than both other rises, 5 and 2.",
      "remember": "For the biggest rise, subtract inside every time stretch, then compare.",
      "setup": "Change in each stretch = later temperature − earlier temperature, using 62°F, 67°F, 74°F, 71°F, and 73°F in time order",
      "steps": [
        "8:00 to 10:00 a.m.: 67°F − 62°F = 5°F. A positive change means the temperature rose.",
        "10:00 a.m. to noon: 74°F − 67°F = 7°F.",
        "Noon to 2:00 p.m.: 71°F − 74°F = −3°F. The negative sign means it fell, so this is not a rise.",
        "2:00 to 4:00 p.m.: 73°F − 71°F = 2°F.",
        "Compare the rises only: 5°F, 7°F, and 2°F. The greatest is 7°F.",
        "That 7°F rise happened from 10:00 a.m. to noon. The answer is 10:00 a.m.–noon."
      ],
      "verify": [
        [
          "67-62",
          "5"
        ],
        [
          "74-67",
          "7"
        ],
        [
          "71-74",
          "-3"
        ],
        [
          "73-71",
          "2"
        ],
        [
          "67+7",
          "74"
        ]
      ]
    },
    "math-43": {
      "ask": "Find what percent of the whole class rides the bus. The bus riders are the part, and all 40 students are the whole.",
      "check": "35% of 40 students is 0.35 × 40 = 14 students, the number who ride the bus.",
      "remember": "Percent of a group = part ÷ whole × 100.",
      "setup": "Percent = part ÷ whole × 100 = 14 students ÷ 40 students × 100",
      "steps": [
        "Name the part and whole first: 14 bus riders out of 40 students.",
        "Write that as 14 ÷ 40. Dividing part by whole is allowed because it tells what share of the class the part is.",
        "Simplify by dividing both numbers by 2: 14 ÷ 2 = 7 and 40 ÷ 2 = 20, so the share is 7 ÷ 20.",
        "Divide: 7 ÷ 20 = 0.35. The student units cancel, leaving a plain share.",
        "A percent counts parts out of 100, so multiply the share by 100: 0.35 × 100 = 35.",
        "Add the percent sign. The answer is 35%."
      ],
      "verify": [
        [
          "14/2",
          "7"
        ],
        [
          "40/2",
          "20"
        ],
        [
          "7/20",
          "0.35"
        ],
        [
          "14/40",
          "0.35"
        ],
        [
          "0.35*100",
          "35"
        ],
        [
          "0.35*40",
          "14"
        ]
      ]
    },
    "math-44": {
      "ask": "Turn 30% of 200 survey answers into a number of people. The whole group is 200 people.",
      "check": "60 ÷ 200 = 0.30, and 0.30 × 100 = 30, so 60 people really is 30%.",
      "remember": "To find a percent of a whole, change the percent to a decimal and multiply.",
      "setup": "Part = (30 ÷ 100) × 200 people = 0.30 × 200 people",
      "steps": [
        "Percent means out of 100, so 30% = 30 ÷ 100 = 0.30.",
        "Multiplying this share by the whole group is allowed because we want that share of all 200 people: 0.30 × 200 people.",
        "As an easy check on the size, 10% of 200 people is 0.10 × 200 = 20 people.",
        "30% is 3 groups of 10%, so 3 × 20 people = 60 people.",
        "This matches 0.30 × 200 = 60. The answer is 60 people."
      ],
      "verify": [
        [
          "30/100",
          "0.30"
        ],
        [
          "0.10*200",
          "20"
        ],
        [
          "3*20",
          "60"
        ],
        [
          "0.30*200",
          "60"
        ],
        [
          "60/200",
          "0.30"
        ],
        [
          "0.30*100",
          "30"
        ]
      ]
    },
    "math-45": {
      "ask": "Find the total number of student volunteers across weekdays and weekends. Only the student counts belong in this total.",
      "check": "Take the weekend students back out: 23 − 15 = 8, which is the weekday student count.",
      "remember": "In a table, name the row or column asked for before adding anything.",
      "setup": "Student total = weekday students + weekend students = 8 students + 15 students",
      "steps": [
        "Find the student column in the table first, because the question asks only about students.",
        "Read the weekday student count: 8 students.",
        "Read the weekend student count: 15 students.",
        "Add in pieces by breaking 15 into 10 + 5: 8 + 10 = 18 students.",
        "Add the other 5: 18 + 5 = 23 students. The answer is 23 students."
      ],
      "verify": [
        [
          "10+5",
          "15"
        ],
        [
          "8+10",
          "18"
        ],
        [
          "18+5",
          "23"
        ],
        [
          "8+15",
          "23"
        ],
        [
          "23-15",
          "8"
        ]
      ]
    },
    "math-46": {
      "ask": "Name the direction of the pattern in a scatterplot. As practice time goes up, errors tend to go down.",
      "check": "Read it backward too: less practice time goes with more errors, so the values still move in opposite directions.",
      "remember": "Together up is positive; one up and one down is negative.",
      "setup": "Scatterplot rule: if one value rises while the other falls, the relationship is negative",
      "steps": [
        "Look at the first value: practice time increases as you move across the scatterplot.",
        "Look at the second value over that same move: errors tend to decrease.",
        "The two values move in opposite directions, one up and one down.",
        "“Tend to” is enough, because direction describes the overall pattern of the points, not every single point.",
        "Opposite directions mean a negative relationship. The answer is a negative relationship."
      ],
      "verify": []
    },
    "math-47": {
      "ask": "Find the area of a rectangle, meaning the flat surface it covers. Area is measured in square feet, unlike perimeter, which goes around the edge.",
      "check": "Divide the area by the width: 100 ÷ 8 = 12.5, which gives back the length in feet.",
      "remember": "Rectangle area = length × width, in square units.",
      "setup": "Area = length × width = 12.5 ft × 8 ft",
      "steps": [
        "Multiply length by width, because that counts rows of square feet covering the rectangle: 12.5 ft × 8 ft.",
        "Break 12.5 into 12 + 0.5 so no part of the length is dropped.",
        "Multiply the whole part: 12 × 8 = 96 square feet.",
        "Multiply the half part: 0.5 × 8 = 4 square feet.",
        "Add both pieces: 96 ft² + 4 ft² = 100 ft². Feet times feet gives square feet. The answer is 100 ft²."
      ],
      "verify": [
        [
          "12+0.5",
          "12.5"
        ],
        [
          "12*8",
          "96"
        ],
        [
          "0.5*8",
          "4"
        ],
        [
          "96+4",
          "100"
        ],
        [
          "12.5*8",
          "100"
        ],
        [
          "100/8",
          "12.5"
        ]
      ]
    },
    "math-48": {
      "ask": "Find the area of a triangle with a 14 cm base and a 9 cm height. The height meets the base at a right angle.",
      "check": "Double the triangle area: 63 × 2 = 126, and 14 × 9 = 126, so the half was taken correctly.",
      "remember": "Triangle area = ½ × base × height; never drop the half.",
      "setup": "Area = ½ × base × height = ½ × 14 cm × 9 cm",
      "steps": [
        "First multiply base by height: 14 cm × 9 cm. That would be the area of a full rectangle around the triangle.",
        "Work it out as 14 × 10 − 14 = 140 − 14 = 126, so base × height = 126 cm².",
        "A triangle takes up half of that rectangle, which is why the formula has ½ in it.",
        "Take half by dividing by 2: 126 cm² ÷ 2 = 63 cm².",
        "Centimeters times centimeters gives square centimeters. The answer is 63 cm²."
      ],
      "verify": [
        [
          "14*10",
          "140"
        ],
        [
          "140-14",
          "126"
        ],
        [
          "14*9",
          "126"
        ],
        [
          "126/2",
          "63"
        ],
        [
          "63*2",
          "126"
        ]
      ]
    },
    "math-49": {
      "ask": "Find the circumference of a circle, the distance all the way around it. The radius, from the center to the edge, is 7 cm.",
      "check": "43.96 ÷ 14 = 3.14, so the circumference is 3.14 times the 14 cm diameter, just as it should be.",
      "remember": "Circumference = 2πr, and the diameter is 2 × the radius.",
      "setup": "Circumference = 2 × π × radius = 2 × 3.14 × 7 cm, using π ≈ 3.14",
      "steps": [
        "The diameter goes straight across through the center, so it is twice the radius: 2 × 7 cm = 14 cm.",
        "That lets us write the circumference as π × diameter = 3.14 × 14 cm.",
        "Break 14 into 10 + 4: 3.14 × 10 = 31.4 cm.",
        "Multiply the rest: 3.14 × 4 = 12.56 cm.",
        "Add the pieces: 31.4 cm + 12.56 cm = 43.96 cm. A distance around stays in cm, not cm². The answer is 43.96 cm."
      ],
      "verify": [
        [
          "2*7",
          "14"
        ],
        [
          "10+4",
          "14"
        ],
        [
          "3.14*10",
          "31.4"
        ],
        [
          "3.14*4",
          "12.56"
        ],
        [
          "31.4+12.56",
          "43.96"
        ],
        [
          "2*3.14*7",
          "43.96"
        ],
        [
          "43.96/14",
          "3.14"
        ]
      ]
    },
    "math-50": {
      "ask": "Find the area inside a circle whose radius is 5 cm. Area covers a surface, so the units will be square centimeters.",
      "check": "78.5 ÷ 3.14 = 25, and √25 = 5, which gives back the 5 cm radius.",
      "remember": "Circle area = πr²; square the radius before multiplying.",
      "setup": "Area = π × radius² = 3.14 × (5 cm)², using π ≈ 3.14",
      "steps": [
        "Square the radius first, because the ² belongs to the radius only: 5 cm × 5 cm = 25 cm².",
        "Now multiply by π: 3.14 × 25 cm².",
        "Break 3.14 into 3 + 0.14: 3 × 25 = 75 cm².",
        "Multiply the rest: 0.14 × 25 = 3.5 cm².",
        "Add the pieces: 75 cm² + 3.5 cm² = 78.5 cm². The answer is 78.5 cm²."
      ],
      "verify": [
        [
          "5*5",
          "25"
        ],
        [
          "3+0.14",
          "3.14"
        ],
        [
          "3*25",
          "75"
        ],
        [
          "0.14*25",
          "3.5"
        ],
        [
          "75+3.5",
          "78.5"
        ],
        [
          "3.14*5**2",
          "78.5"
        ],
        [
          "78.5/3.14",
          "25"
        ],
        [
          "Math.sqrt(25)",
          "5"
        ]
      ]
    },
    "math-51": {
      "ask": "Find the hypotenuse of a right triangle, the longest side across from the right angle. The two legs are 9 inches and 12 inches.",
      "check": "15² = 225 and 9² + 12² = 225, and 15 inches is longer than either leg, as a hypotenuse must be.",
      "remember": "Right triangle: square the legs, add, then take the square root.",
      "setup": "a² + b² = c², so (9 inches)² + (12 inches)² = c², where c is the hypotenuse",
      "steps": [
        "Square the first leg: 9 × 9 = 81.",
        "Square the second leg: 12 × 12 = 144.",
        "Add the squares, because the theorem says their sum equals the hypotenuse squared: 81 + 144 = 225, so c² = 225.",
        "225 is not the length yet. Take the square root to undo the squaring: √225 = 15, since 15 × 15 = 225.",
        "Keep the original unit, inches. The answer is 15 inches."
      ],
      "verify": [
        [
          "9*9",
          "81"
        ],
        [
          "12*12",
          "144"
        ],
        [
          "81+144",
          "225"
        ],
        [
          "15*15",
          "225"
        ],
        [
          "Math.sqrt(225)",
          "15"
        ],
        [
          "9**2+12**2",
          "15**2"
        ]
      ]
    },
    "math-52": {
      "ask": "Find the volume of a box, the space inside it. Volume uses all three measurements and comes out in cubic centimeters.",
      "check": "60 ÷ 2.5 = 24, which gives back the 24 cm² base.",
      "remember": "Box volume = length × width × height, in cubic units.",
      "setup": "Volume = length × width × height = 6 cm × 4 cm × 2.5 cm",
      "steps": [
        "Multiply the base first: 6 cm × 4 cm = 24 cm². This is the flat bottom of the box.",
        "Multiply that base by the height, because the bottom is stacked 2.5 cm high: 24 × 2.5.",
        "Break 2.5 into 2 + 0.5: 24 × 2 = 48.",
        "Multiply the half part: 24 × 0.5 = 12.",
        "Add the pieces: 48 + 12 = 60. Three centimeter measurements multiplied give cm³. The answer is 60 cm³."
      ],
      "verify": [
        [
          "6*4",
          "24"
        ],
        [
          "2+0.5",
          "2.5"
        ],
        [
          "24*2",
          "48"
        ],
        [
          "24*0.5",
          "12"
        ],
        [
          "48+12",
          "60"
        ],
        [
          "6*4*2.5",
          "60"
        ],
        [
          "60/2.5",
          "24"
        ]
      ]
    },
    "math-53": {
      "ask": "Turn the Roman numeral XCIV into an ordinary number. Read it in pairs, because a smaller letter before a larger one means subtract.",
      "check": "94 splits into 90 + 4, which is XC + IV, exactly the letters given.",
      "remember": "Smaller before larger means subtract; smaller after larger means add.",
      "setup": "X = 10, C = 100, I = 1, V = 5; XCIV splits into XC and IV",
      "steps": [
        "First letter X = 10. It sits before C = 100, and 10 is smaller than 100.",
        "A smaller numeral before a larger one is subtracted, so XC = 100 − 10 = 90.",
        "Next, I = 1 sits before V = 5, and 1 is smaller than 5.",
        "So IV = 5 − 1 = 4.",
        "Add the two finished pairs: 90 + 4 = 94. The answer is 94."
      ],
      "verify": [
        [
          "100-10",
          "90"
        ],
        [
          "5-1",
          "4"
        ],
        [
          "90+4",
          "94"
        ],
        [
          "94-4",
          "90"
        ]
      ]
    },
    "math-54": {
      "ask": "Write 247 as a Roman numeral. Build it one place at a time: hundreds, then tens, then ones.",
      "check": "Read it back: CC = 200, XL = 40, VII = 7, and 200 + 40 + 7 = 247.",
      "remember": "Build Roman numerals place by place: hundreds, tens, then ones.",
      "setup": "247 = 200 + 40 + 7, with C = 100, X = 10, L = 50, V = 5, and I = 1",
      "steps": [
        "Split the number by place value: 247 = 200 + 40 + 7.",
        "Hundreds: 200 is 100 + 100, so write C twice: CC.",
        "Tens: 40 is 50 − 10, so the smaller X goes before L: XL.",
        "Ones: 7 is 5 + 1 + 1, so V comes first and the smaller I letters after it add on: VII.",
        "Join the places in order, largest to smallest: CC + XL + VII = CCXLVII. The answer is CCXLVII."
      ],
      "verify": [
        [
          "200+40+7",
          "247"
        ],
        [
          "100+100",
          "200"
        ],
        [
          "50-10",
          "40"
        ],
        [
          "5+1+1",
          "7"
        ]
      ]
    },
    "math-55": {
      "ask": "Write 8:45 p.m. in military time, the 24-hour clock used in health care. Military time uses four digits and no colon.",
      "check": "Go backward: 20 − 12 = 8, and the minutes are still 45, so 2045 is 8:45 p.m.",
      "remember": "For p.m. military time, add 12 to the hour and keep the minutes.",
      "setup": "Afternoon or evening hour in military time = 8 + 12 = 20; minutes stay 45",
      "steps": [
        "Notice it is p.m., so it is after noon and the hour needs 12 added.",
        "Add 12 to the hour only: 8 + 12 = 20. This works because the 24-hour clock keeps counting past 12 instead of starting over.",
        "Leave the minutes alone: they are still 45 minutes past the hour.",
        "Write the two hour digits and then the two minute digits, with no colon: 20 and 45 make 2045.",
        "The answer is 2045."
      ],
      "verify": [
        [
          "8+12",
          "20"
        ],
        [
          "20-12",
          "8"
        ],
        [
          "12+8",
          "20"
        ]
      ]
    },
    "biology-17": {
      "ask": "Find the chance that one baby from two Aa parents has the aa genotype. Each parent can pass on either allele, A or a.",
      "check": "The boxes add up: 1 AA + 2 Aa + 1 aa = 4 boxes, and 25% of 4 boxes is 1 box.",
      "remember": "Aa × Aa gives 1 AA, 2 Aa, and 1 aa out of 4 boxes.",
      "setup": "Chance = boxes with the aa genotype ÷ total boxes × 100, from an Aa × Aa Punnett square",
      "steps": [
        "List what each parent can pass on: one A allele or one a allele. That makes 2 choices × 2 choices = 4 boxes.",
        "Fill the boxes: A with A gives AA, and A with a gives Aa.",
        "Fill the rest: a with A gives Aa, and a with a gives aa. The four genotypes are AA, Aa, Aa, aa.",
        "Count the boxes asked for: only 1 of the 4 boxes is aa.",
        "Turn that share into a percent: 1 ÷ 4 = 0.25, and 0.25 × 100 = 25.",
        "Each baby is its own draw, so the chance stays the same every time. The answer is 25%."
      ],
      "verify": [
        [
          "2*2",
          "4"
        ],
        [
          "1/4",
          "0.25"
        ],
        [
          "0.25*100",
          "25"
        ],
        [
          "1+2+1",
          "4"
        ],
        [
          "0.25*4",
          "1"
        ]
      ]
    },
    "chemistry-10": {
      "ask": "Find the density of a metal block, meaning how much mass is packed into each cubic centimeter.",
      "check": "Multiply back: 4 g/cm³ × 5 cm³ = 20 g, the mass of the whole block.",
      "remember": "Density = mass ÷ volume.",
      "setup": "Density = mass ÷ volume = 20 g ÷ 5 cm³",
      "steps": [
        "Put mass on top and volume on the bottom: 20 g ÷ 5 cm³. Dividing is allowed because it spreads the mass evenly over each unit of volume.",
        "Divide the numbers: 20 ÷ 5 = 4.",
        "Carry the units through the same division: grams divided by cubic centimeters gives g/cm³.",
        "So each 1 cm³ of the block has a mass of 4 g.",
        "The answer is 4 g/cm³."
      ],
      "verify": [
        [
          "20/5",
          "4"
        ],
        [
          "4*5",
          "20"
        ],
        [
          "20/4",
          "5"
        ]
      ]
    },
    "chemistry-16": {
      "ask": "Say what the big 2 in front of 2H₂O counts. The number in front and the small lowered number do different jobs.",
      "check": "Two molecules hold 4 hydrogen atoms and 2 oxygen atoms, which is exactly double one molecule’s 2 and 1.",
      "remember": "The big number in front counts molecules; the small number counts atoms inside one.",
      "setup": "2H₂O = 2 × (one H₂O molecule, which holds 2 hydrogen atoms and 1 oxygen atom)",
      "steps": [
        "Read one H₂O first: the small ₂ after H means 2 hydrogen atoms in one molecule.",
        "Oxygen has no small number written, which means 1 oxygen atom in one molecule.",
        "The big 2 in front is the coefficient. It multiplies the whole formula after it, so it counts whole molecules: 2 water molecules.",
        "Count atoms to be sure: hydrogen is 2 molecules × 2 atoms = 4 hydrogen atoms in all.",
        "Oxygen is 2 molecules × 1 atom = 2 oxygen atoms in all.",
        "The leading 2 itself counts the molecules. The answer is two water molecules."
      ],
      "verify": [
        [
          "2*2",
          "4"
        ],
        [
          "2*1",
          "2"
        ],
        [
          "4/2",
          "2"
        ],
        [
          "2/2",
          "1"
        ]
      ]
    },
    "chemistry-21": {
      "ask": "Say what happens to concentration when water is added to a salt solution and no salt is added. Concentration is how much solute sits in each bit of volume.",
      "check": "In the example, 0.05 g/mL × 200 mL = 10 g, so no salt was lost; it is just spread thinner.",
      "remember": "More solvent with the same solute means lower concentration.",
      "setup": "Concentration = amount of solute ÷ volume of solution. Example: 10 g of salt in 100 mL, then water added to make 200 mL",
      "steps": [
        "Name the parts: the salt is the solute, what dissolved, and the water is the solvent, what it dissolved in.",
        "Use a labeled example. Start with 10 g of salt in 100 mL: 10 g ÷ 100 mL = 0.10 g/mL.",
        "Add water only, so the salt stays 10 g while the volume grows to 200 mL.",
        "Work out the new concentration: 10 g ÷ 200 mL = 0.05 g/mL.",
        "The top of the fraction stayed the same and the bottom got bigger, so the value got smaller: 0.05 is half of 0.10.",
        "The same salt spread through more water is weaker. The answer is it lowers it."
      ],
      "verify": [
        [
          "10/100",
          "0.10"
        ],
        [
          "10/200",
          "0.05"
        ],
        [
          "0.10/2",
          "0.05"
        ],
        [
          "0.05*200",
          "10"
        ],
        [
          "100*2",
          "200"
        ]
      ]
    },
    "chemistry-24": {
      "ask": "Compare hydrogen ions at pH 2 and pH 4. On the pH scale, lower means more hydrogen ions, and each unit is a big step.",
      "check": "100 ÷ 10 = 10, one step back up to pH 3, and 10 ÷ 10 = 1, back to the pH 4 starting amount.",
      "remember": "Each pH unit is ×10, so count the units and raise 10 to that power.",
      "setup": "Factor = 10 raised to the difference in pH = 10^(4 − 2) = 10²",
      "steps": [
        "Count the units between the two pH values: 4 − 2 = 2 units.",
        "Each pH unit is a factor of 10, not a small add-on, because the pH scale is built on powers of 10.",
        "Going from pH 4 down to pH 3 multiplies hydrogen ions by 10.",
        "Going from pH 3 down to pH 2 multiplies by 10 again.",
        "Two tenfold steps multiply together: 10 × 10 = 100, which is 10².",
        "pH 2 is the lower value, so it has the extra hydrogen ions. The answer is 100 times."
      ],
      "verify": [
        [
          "4-2",
          "2"
        ],
        [
          "10*10",
          "100"
        ],
        [
          "10**2",
          "100"
        ],
        [
          "100/10",
          "10"
        ],
        [
          "10/10",
          "1"
        ]
      ]
    },
    "reasoning-03": {
      "ask": "Find the total magnification of a microscope with a 10x eyepiece and a 40x objective. Both lenses magnify the same image.",
      "check": "Divide back: 400 ÷ 40 = 10, the eyepiece magnification.",
      "remember": "Total magnification = eyepiece × objective, never added.",
      "setup": "Total magnification = eyepiece × objective = 10x × 40x",
      "steps": [
        "The objective makes the image 40 times bigger first.",
        "The eyepiece then makes that already bigger image 10 times bigger again, which is why the two numbers multiply.",
        "Multiply: 10 × 40. Break 40 into 4 × 10, so 10 × 4 = 40.",
        "Multiply by the other 10: 40 × 10 = 400.",
        "Magnification is written with an x and no other unit. The answer is 400x."
      ],
      "verify": [
        [
          "4*10",
          "40"
        ],
        [
          "10*4",
          "40"
        ],
        [
          "40*10",
          "400"
        ],
        [
          "10*40",
          "400"
        ],
        [
          "400/40",
          "10"
        ]
      ]
    },
    "physics-01": {
      "ask": "Find a runner’s steady speed from the distance she covers and the time it takes. Speed tells how far she goes in each second.",
      "check": "Multiply back: 5 m/s × 20 s = 100 m, the full distance.",
      "remember": "Speed = distance ÷ time.",
      "setup": "Speed = distance ÷ time = 100 m ÷ 20 s",
      "steps": [
        "Put distance on top and time on the bottom: 100 m ÷ 20 s. Dividing is allowed because it splits the distance evenly over the seconds.",
        "Simplify by dividing both numbers by 10: 100 ÷ 10 = 10 and 20 ÷ 10 = 2, so this is 10 ÷ 2.",
        "Divide: 10 ÷ 2 = 5.",
        "Carry the units through: meters divided by seconds gives m/s, meters per second.",
        "She covers 5 meters in each second. The answer is 5 m/s."
      ],
      "verify": [
        [
          "100/10",
          "10"
        ],
        [
          "20/10",
          "2"
        ],
        [
          "10/2",
          "5"
        ],
        [
          "100/20",
          "5"
        ],
        [
          "5*20",
          "100"
        ]
      ]
    },
    "physics-02": {
      "ask": "Find the net force that speeds up a 2 kg cart at 3 m/s². A heavier cart or a faster speed-up needs more force.",
      "check": "Divide back: 6 ÷ 2 = 3, which gives the 3 m/s² acceleration.",
      "remember": "Force = mass × acceleration, and the answer is in newtons.",
      "setup": "Force = mass × acceleration = 2 kg × 3 m/s²",
      "steps": [
        "Put the mass and acceleration into the law: 2 kg × 3 m/s².",
        "Multiplying is allowed because each kilogram needs the same push to speed up at 3 m/s², and there are 2 kilograms.",
        "Multiply the numbers: 2 × 3 = 6, the same as 3 + 3 = 6.",
        "Kilograms times m/s² is exactly what a newton is, so the unit is N.",
        "The answer is 6 N."
      ],
      "verify": [
        [
          "2*3",
          "6"
        ],
        [
          "3+3",
          "6"
        ],
        [
          "6/2",
          "3"
        ],
        [
          "6/3",
          "2"
        ]
      ]
    },
    "physics-08": {
      "ask": "Find the speed of a wave that passes 2 times each second, with each wave 3 m long.",
      "check": "Divide back: 6 ÷ 3 = 2, which gives the 2 Hz frequency.",
      "remember": "Wave speed = frequency × wavelength.",
      "setup": "Wave speed = frequency × wavelength = 2 Hz × 3 m",
      "steps": [
        "A frequency of 2 Hz means 2 waves pass by in each second.",
        "Each of those waves is 3 m long, so multiplying counts the length covered in one second: 2 × 3 m.",
        "Multiply: 2 × 3 = 6, the same as 3 m + 3 m = 6 m.",
        "That 6 m is covered every second, so the unit is m/s.",
        "The answer is 6 m/s."
      ],
      "verify": [
        [
          "2*3",
          "6"
        ],
        [
          "3+3",
          "6"
        ],
        [
          "6/3",
          "2"
        ],
        [
          "6/2",
          "3"
        ]
      ]
    },
    "physics-11": {
      "ask": "Find the voltage across a 5 ohm resistor carrying 2 A of current. Voltage is the push needed to drive that current through the resistance.",
      "check": "Divide back: 10 ÷ 5 = 2, which gives the 2 A current.",
      "remember": "Ohm’s law: voltage = current × resistance.",
      "setup": "Voltage = current × resistance = 2 A × 5 ohms",
      "steps": [
        "Put the current and resistance into Ohm’s law: 2 A × 5 ohms.",
        "Multiplying is allowed because more current or more resistance each call for more push, in direct proportion.",
        "Multiply the numbers: 2 × 5 = 10, the same as 5 + 5 = 10.",
        "Amps times ohms gives volts, so the unit is V.",
        "The answer is 10 V."
      ],
      "verify": [
        [
          "2*5",
          "10"
        ],
        [
          "5+5",
          "10"
        ],
        [
          "10/5",
          "2"
        ],
        [
          "10/2",
          "5"
        ]
      ]
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.QUIZ_SOLUTIONS;
})(typeof window !== 'undefined' ? window : globalThis);
