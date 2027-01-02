export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "link"; text: string; href: string; affiliate?: boolean }
  | { type: "img"; src: string; alt: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  blocks: Block[];
};

export const PUBLISHER = "MadoTrak";
export const PUBLISHER_PLACE = "Philadelphia, Pennsylvania";
export const CONTACT_EMAIL = "Samad@samadrobinson.com";
export const POLICY_UPDATED = "October 20, 2026";

export const posts: Post[] = [
  {
    slug: "paycheck-changes-january-1-2027",
    title: "What changes on a paycheck January 1, 2027",
    description: "Withholding tables and the Social Security wage base switch with the calendar year. The rate on most hourly pay barely moves.",
    date: "December 29, 2026",
    blocks: [
      {
        type: "p",
        text: "January 1 is when payroll switches years. A check paid in 2026 still uses 2026 rules, even if some of those hours were worked in the last week of December. A check paid on or after January 1, 2027, uses the 2027 figures. The seven federal rates do not change. What moves is the wage base for Social Security, and the income thresholds built into federal withholding.",
      },
      {
        type: "h2",
        text: "Federal withholding",
      },
      {
        type: "p",
        text: "Employers figure federal income tax withholding from [Publication 15-T for 2027](https://www.irs.gov/publications/p15t). The rates stay 10, 12, 22, 24, 32, 35, and 37 percent. The standard deduction inside those tables is higher than 2026: $16,600 for single and married filing separately, up from $16,100; $33,200 for married filing jointly, up from $32,200; and $24,925 for head of household, up from $24,150.",
      },
      {
        type: "p",
        text: "On a single return, if the standard deduction is the only subtraction and the same wages stay in the 12 percent bracket both years, federal income tax is about $68 lower for the year. That is about $1.31 a week. Full-time work at $15, $20, $25, or $30 an hour is in that group under those assumptions. A bonus or other supplemental wage is still withheld at 22 percent, or at 37 percent after $1 million of supplemental wages in the year. The full bracket list is in [what changed in the 2027 tax brackets](https://paycheck.samadrobinson.com/docs/blog/tax-brackets-2027-versus-2026.html).",
      },
      {
        type: "h2",
        text: "Social Security and Medicare",
      },
      {
        type: "p",
        text: "The [Social Security Administration](https://www.ssa.gov/news/en/cola/factsheets/2027.html) set the 2027 contribution and benefit base at $192,300, up from $184,500. The employee rate stays 6.2 percent. Anyone whose 2027 wages stay under $184,500 sees no change in that rate and does not newly hit the cap. Wages between the old cap and the new one are newly taxed. That slice is $7,800, and 6.2 percent of it is $483.60 for the year. The employer pays the same $483.60. The most an employee pays in Social Security tax for 2027 is $11,922.60, up from $11,439.",
      },
      {
        type: "p",
        text: "Medicare stays 1.45 percent on every dollar of wages. There is still no Medicare wage cap. The extra 0.9 percent Medicare tax still starts at $200,000 of wages for a single filer and $250,000 for a joint return. Those thresholds are not adjusted for inflation. [Publication 15 for 2027](https://www.irs.gov/publications/p15) is the employer guide for both taxes.",
      },
      {
        type: "h2",
        text: "What the January stub does not do",
      },
      {
        type: "p",
        text: "The qualified overtime deduction is still described in the 2027 withholding guide as a deduction on the tax return. It does not automatically shrink the January paycheck. The same is true of other return deductions. Takehome estimates 2027 federal income tax, Social Security, and Medicare. State amounts are still simplified. It is not a pay stub. State tax, a 401(k), health premiums, and a second job can move the check by more than this inflation adjustment.",
      },
      {
        type: "p",
        text: "This is a comparison of published payroll rules, not a pay stub and not tax advice. Run the wage you have now in the [paycheck calculator](https://paycheck.samadrobinson.com/). The federal line uses the 2027 brackets and standard deduction.",
      },
    ],
  },
  {
    slug: "25-dollar-minimum-wage-paycheck",
    title: "What a $25 minimum wage would mean for your paycheck",
    description: "A $25 federal minimum wage is proposed in Congress. Here is the phase-in, and what full-time pay at $25 an hour looks like before and after tax.",
    date: "December 18, 2026",
    blocks: [
      {
        type: "p",
        text: "A $25 an hour federal minimum wage is being proposed in Congress. It is not law. The federal minimum is still $7.25 an hour, unchanged since 2009. Pennsylvania is one of 20 states still on that federal floor. The highest current rates sit well below $25: Washington at $17.13, California at $16.90, and Washington, D.C. at $18.40, on the [Department of Labor](https://www.dol.gov/agencies/whd/mw-consolidated) table.",
      },
      {
        type: "h2",
        text: "The paycheck math",
      },
      {
        type: "p",
        text: "At $25 an hour, full time, gross pay before taxes and deductions is simple. Forty hours is $1,000 a week. Every two weeks is $2,000. A year of 2,080 hours is $52,000, or about $4,333 a month if that year is divided by 12.",
      },
      {
        type: "p",
        text: "Compare that with today. At $7.25 an hour, the same 2,080 hours are $290 a week and $15,080 a year. At $15 an hour, they are $600 a week and $31,200 a year. So $25 is about 3.4 times the current federal floor, and $20,800 a year more in gross pay than a $15 wage at full time.",
      },
      {
        type: "p",
        text: "Gross is not take-home. In this estimate, a single filer in Pennsylvania, 40 hours a week, no city wage tax, no 401(k), and no health premium, keeps about $259 a week at $7.25. Those wages sit under the 2026 standard deduction, so the federal income-tax line is zero. Social Security, Medicare, and Pennsylvania tax still come out. The year is about $13,463. At $15, take-home is about $506 a week and about $26,291 a year. At $25, it is about $815 a week and about $42,366 a year. The gross jump from $7.25 to $25 is $36,920. Take-home rises by about $28,900, not the whole gross gap. The same $25 job in Texas, which does not tax wages in this estimate, is about $845 a week. Run your own state in the [paycheck calculator](https://paycheck.samadrobinson.com/). Enter the wage you make now, then enter $25, with the same hours and filing status. There is no side-by-side button. Two runs are the comparison.",
      },
      {
        type: "h2",
        text: "How it would phase in",
      },
      {
        type: "p",
        text: "Two main bills would move the floor to $25. Neither has passed either chamber. Both have been referred to committee.",
      },
      {
        type: "p",
        text: "The Working Families Living Wage Act, [H.R. 11298](https://www.congress.gov/bill/119th-congress/house-bill/11298), was introduced December 9, 2026, by Reps. Troy Carter, James Clyburn, and Bennie Thompson. It would move fast: $15 an hour six months after enactment, $18.33 after one year, $21.67 after 18 months, and $25 after two years. That bill also raises the tipped cash wage, in steps, to $7.34. It does not bring tipped pay all the way to $25.",
      },
      {
        type: "p",
        text: "The Living Wage for All Act, [H.R. 8555](https://www.congress.gov/bill/119th-congress/house-bill/8555), was introduced April 28, 2026, by Rep. Delia Ramirez. It moves slower: $25 on January 1, 2031, for large employers, and January 1, 2038, for smaller employers, then a tie to two-thirds of the national median hourly wage. Sen. Chris Murphy introduced a Senate companion. That slower approach would also end subminimum wages, including the tipped cash wage. The federal tipped cash wage is $2.13 an hour, unchanged since 1991.",
      },
      {
        type: "p",
        text: "Gig and contract workers are not covered by the minimum wage the way employees are. Neither bill would automatically turn that work into a $25 employee wage. Former Vice President Kamala Harris backed a $25 floor on December 17, 2026, and called $7.25 poverty wages. She did not lay out a phase-in.",
      },
      {
        type: "h2",
        text: "How it could affect the economy",
      },
      {
        type: "p",
        text: "Supporters argue the floor has lost value since 2009, that $25 is closer to what food, housing, child care, health care, and transportation cost, and that higher pay means more spending in local economies and fewer workers relying on public assistance. Critics argue one national number fits a high-cost city and a low-cost town very differently, and that employers facing about a 245 percent increase from $7.25 would cut hours, slow hiring, automate, or raise prices. Small businesses and restaurants are the usual example.",
      },
      {
        type: "p",
        text: "Nobody has run a $25 national floor before, so every forecast is an extrapolation. The [Congressional Budget Office](https://www.cbo.gov/publication/55410) studied a $15 federal floor in 2019. Its median estimate was higher wages for 17 million workers who would otherwise earn less than $15, about 1.3 million fewer people in poverty, and about 1.3 million fewer jobs, with a range from about zero to 3.7 million fewer jobs. That study is not a score of a $25 bill. A higher floor would scale up both sides of that tradeoff: bigger raises for workers who keep the hours, and more cost pressure where $25 sits far above local wages. Prices in labor-heavy work such as food, retail, and care would likely rise some. Workers already earning just above $25 would likely push for raises too.",
      },
      {
        type: "h2",
        text: "What to watch",
      },
      {
        type: "p",
        text: "Whether either bill moves out of committee, how tipped wages and small employers are written, and whether the final number is indexed so it does not freeze the way $7.25 did. Until then, the paycheck question is the one this site can answer. Put your current rate and $25 into the calculator with the same hours, state, and filing status. The result is an estimate, not a pay stub, not a prediction that either bill will pass, and not tax advice. Coverage of the debate is at [samadrobinson.com](https://samadrobinson.com/).",
      },
    ],
  },
  {
    slug: "tax-brackets-2027-versus-2026",
    title: "What changed in the 2027 tax brackets",
    description: "The rates stay 10 percent through 37 percent. The brackets and the standard deduction are higher than in 2026.",
    date: "December 9, 2026",
    blocks: [
      {
        type: "p",
        text: "The IRS released the 2027 inflation adjustments on November 5, 2026, in Revenue Procedure 2026-35. The seven rates are the same as 2026: 10, 12, 22, 24, 32, 35, and 37 percent. What moved is the taxable income where each rate starts, and the standard deduction in front of those brackets. The new figures apply to tax year 2027, generally the return filed in 2028. A 2026 paycheck is not recalculated.",
      },
      {
        type: "h2",
        text: "The standard deduction",
      },
      {
        type: "p",
        text: "Taxable income is what is left after the standard deduction, if that is the deduction you use. A larger deduction means less of the same wage is taxed.",
      },
      {
        type: "ul",
        items: [
          "Single, and married filing separately: $16,100 in 2026, $16,600 in 2027. Up $500.",
          "Married filing jointly: $32,200 in 2026, $33,200 in 2027. Up $1,000.",
          "Head of household: $24,150 in 2026, $24,925 in 2027. Up $775.",
        ],
      },
      {
        type: "h2",
        text: "Single brackets",
      },
      {
        type: "p",
        text: "These are taxable income, not the hourly wage and not the gross check. The first figure is where that rate starts in 2026. The second is where it starts in 2027. Income under the first threshold is still taxed at 10 percent.",
      },
      {
        type: "ul",
        items: [
          "12 percent: over $12,400 in 2026, over $12,800 in 2027.",
          "22 percent: over $50,400, then over $52,025.",
          "24 percent: over $105,700, then over $109,125.",
          "32 percent: over $201,775, then over $208,325.",
          "35 percent: over $256,225, then over $264,550.",
          "37 percent: over $640,600, then over $661,375.",
        ],
      },
      {
        type: "h2",
        text: "Married filing jointly",
      },
      {
        type: "ul",
        items: [
          "12 percent: over $24,800 in 2026, over $25,600 in 2027.",
          "22 percent: over $100,800, then over $104,050.",
          "24 percent: over $211,400, then over $218,250.",
          "32 percent: over $403,550, then over $416,650.",
          "35 percent: over $512,450, then over $529,100.",
          "37 percent: over $768,700, then over $793,650.",
        ],
      },
      {
        type: "p",
        text: "Head of household thresholds move up as well. The 22 percent rate starts over $69,650 of taxable income in 2027, up from $67,450 in 2026. The 37 percent rate starts over $661,350, up from $640,600. Married filing separately has its own table in the revenue procedure. Its standard deduction matches the single amount.",
      },
      {
        type: "h2",
        text: "What that does to the same wages",
      },
      {
        type: "p",
        text: "The rate on the last dollar often does not change. More of the wage sits in a lower bracket, and $500 more of a single filer’s wages is covered by the standard deduction. On a single return, if the standard deduction is the only subtraction and the same wages stay in the 12 percent bracket both years, federal income tax is $68 lower in 2027. That is about $1.31 a week.",
      },
      {
        type: "p",
        text: "Full-time work at $15, $20, $25, or $30 an hour, 40 hours a week, is in that 12 percent group under those assumptions. Forty hours at $20 is $41,600 of wages. Forty hours at $30 is $62,400. The federal income-tax difference on each of those years is $68, not 12 percent of the whole check.",
      },
      {
        type: "p",
        text: "The same single filer, still with only the standard deduction, saves $280.50 of federal income tax if the wages stay in the 22 percent bracket both years. That is about $5.39 a week. Forty hours at $35 an hour is $72,800 of wages, which lands in that group. A joint return that stays in the 12 percent bracket both years saves $136, twice the single figure, because the joint deduction and the joint brackets both widen.",
      },
      {
        type: "h2",
        text: "What these brackets do not change",
      },
      {
        type: "p",
        text: "Social Security and Medicare are not in this rate schedule. State tax is not in it either. Credits, a 401(k), health premiums, and a second job can move the result by more than the inflation adjustment. Takehome uses these 2027 brackets, the 2027 standard deduction, and the $192,300 Social Security wage base. State amounts are still simplified estimates.",
      },
      {
        type: "p",
        text: "This is a comparison of published brackets, not a pay stub and not tax advice. The [Internal Revenue Service](https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts) announcement and [Revenue Procedure 2026-35](https://www.irs.gov/pub/irs-drop/rp-26-35.pdf) are the source for the 2027 figures.",
      },
    ],
  },
  {
    slug: "hourly-wage-and-cost-of-living",
    title: "An hourly wage is not the cost of living",
    description: "A higher hourly rate raises take-home. A rent that stays put takes a smaller share of it.",
    date: "December 1, 2026",
    blocks: [
      {
        type: "p",
        text: "A job at $15 an hour and a job at $30 an hour are easy to rank on a poster. Living costs do not work that way. Rent, a transit pass, and a phone bill stay roughly the same size while the check changes. The useful comparison is monthly take-home, after taxes, set next to those bills.",
      },
      {
        type: "h2",
        text: "What full-time pay leaves in this estimate",
      },
      {
        type: "p",
        text: "Each line below is 40 hours a week, single, Pennsylvania, no city wage tax, no 401(k), and no health premium. The month is the yearly take-home divided by 12. These dollars use the 2026 federal, Social Security, Medicare, and Pennsylvania figures from when this article was written. The calculator now uses 2027 federal and payroll figures, so a new run will not match these lines to the dollar. A pay stub will not match to the penny either, and another state will not match these dollars.",
      },
      {
        type: "ul",
        items: [
          "$15 an hour is $600 gross a week. About $506 take-home. About $2,191 a month, and about $26,291 for the year.",
          "$20 an hour is $800 gross. About $660 take-home. About $2,861 a month, and about $34,330 for the year.",
          "$25 an hour is $1,000 gross. About $815 take-home. About $3,530 a month, and about $42,366 for the year.",
          "$30 an hour is $1,200 gross. About $969 take-home. About $4,200 a month, and about $50,403 for the year.",
        ],
      },
      {
        type: "h2",
        text: "A rent that does not move",
      },
      {
        type: "p",
        text: "Keep one rent still so the wage is the only thing that changes. The figures below are round examples, not a city average and not a fair-market rent. At $1,600 a month:",
      },
      {
        type: "ul",
        items: [
          "At $15, about $591 is left for everything else. Rent is about 73 percent of take-home.",
          "At $20, about $1,261 is left. Rent is about 56 percent.",
          "At $25, about $1,930 is left. Rent is about 45 percent.",
          "At $30, about $2,600 is left. Rent is about 38 percent.",
        ],
      },
      {
        type: "p",
        text: "Doubling the wage from $15 to $30 almost doubles monthly take-home, from about $2,191 to about $4,200. What is left after that same $1,600 rent more than quadruples, from about $591 to about $2,600. Food, transit, and a phone bill that were tight on the lower check are a smaller piece of the higher one. That is the cost-of-living gap an hourly rate hides.",
      },
      {
        type: "h2",
        text: "A raise can lose to the rent",
      },
      {
        type: "p",
        text: "From $20 to $25, this Pennsylvania estimate adds about $669 a month in take-home, from about $2,861 to about $3,530. A different neighborhood, or a different city, where rent is $700 higher spends that raise before groceries. The wage went up. The cost of living went up with it. Compare the two take-home numbers with the two rents, not the two hourly rates alone.",
      },
      {
        type: "h2",
        text: "Tax is the smaller swing",
      },
      {
        type: "p",
        text: "The same $20 job, still single and full time, is about $660 a week in Pennsylvania and about $685 in Texas, which does not tax wages in this estimate. Philadelphia’s wage-tax preset, 3.74 percent, brings the Pennsylvania week to about $630. That is real money. It is also smaller than a few hundred dollars of rent. Use the state field, and the local tax field when a city tax is on the stub. Do not treat one state’s result as the cost of living everywhere.",
      },
      {
        type: "p",
        text: "Type the wage, the hours on one paycheck, the filing status, and the state. Read the yearly take-home and divide by 12 if the bill is monthly. Subtract rent, then the other bills you actually pay. What remains is the cushion. The calculator will not know your lease or a second job unless you put that income in yourself. This is an estimate for planning, not a pay stub, not a budget, and not tax advice. The [Internal Revenue Service](https://www.irs.gov) publishes the federal pieces.",
      },
    ],
  },
  {
    slug: "a-raise-is-not-take-home",
    title: "A raise is not the amount that hits your account",
    description: "A higher hourly wage raises the gross check by more than it raises take-home.",
    date: "November 16, 2026",
    blocks: [
      {
        type: "p",
        text: "A $2 raise sounds like $2 more for every hour on the check. Gross pay does work that way. Take-home does not. Federal income tax, Social Security, Medicare, and any state tax apply to the extra dollars. The amount that reaches the account is the raise minus those lines.",
      },
      {
        type: "h2",
        text: "Forty hours at $20, then at $22",
      },
      {
        type: "p",
        text: "On a weekly check, 40 hours at $20 is $800 gross. The same 40 hours at $22 is $880 gross. The raise is $80 on that check, or $4,160 over a 52-week year if the hours stay full. In this estimate, for a single filer in Pennsylvania with no local tax, no 401(k), and no health premium, take-home moves from about $660 to about $722. About $62 of the $80 shows up. The other $18 is tax. A $1 raise, from $20 to $21, is $40 more gross and about $31 more take-home on that same check.",
      },
      {
        type: "h2",
        text: "Why the whole raise is not taxed at one rate",
      },
      {
        type: "p",
        text: "Social Security is 6.2 percent of the extra wages, and Medicare is 1.45 percent, until a wage hits a limit the calculator already applies. Federal income tax takes a slice of the extra taxable dollars at the bracket those dollars fall in, not a slice of the whole paycheck. Pennsylvania’s wage tax in this estimate is a flat percent on top. None of those rates is a reason to skip a raise. They are the reason a budget should use the new take-home, not the new wage times the hours.",
      },
      {
        type: "p",
        text: "Type the old wage and the new wage into the calculator with the same hours, filing status, and state. The gap between the two take-home numbers is the raise you can spend. It is an estimate, not a pay stub and not tax advice. The [Internal Revenue Service](https://www.irs.gov) publishes the federal pieces this estimate is drawn from.",
      },
    ],
  },
  {
    slug: "same-wage-four-pay-schedules",
    title: "Same wage, four different checks",
    description: "Weekly, every two weeks, twice a month, and monthly change the size of the check, not the year.",
    date: "November 10, 2026",
    blocks: [
      {
        type: "p",
        text: "A job that pays $20 an hour does not produce one check size. It produces four, depending on how often you are paid. The year is the same if you work full time all year. The envelope is not.",
      },
      {
        type: "h2",
        text: "One wage, four gross checks",
      },
      {
        type: "ul",
        items: [
          "Weekly: 40 hours, $800 gross. About 52 checks.",
          "Every two weeks: 80 hours, $1,600 gross. About 26 checks.",
          "Twice a month: 86.67 hours, about $1,733 gross. 24 checks.",
          "Monthly: 173.33 hours, about $3,467 gross. 12 checks.",
        ],
      },
      {
        type: "p",
        text: "Those four gross amounts are the same job. Each one is about $41,600 for the year. A monthly check looks large because it is holding a month of pay. A weekly check looks small because it is holding a week. Comparing a friend’s monthly deposit with your weekly deposit, without multiplying by how often you are paid, is the usual mix-up.",
      },
      {
        type: "h2",
        text: "Take-home follows the check, not a new tax",
      },
      {
        type: "p",
        text: "The calculator annualizes whatever check you enter, then splits the year’s tax back onto that check. If the hours match the pay schedule, the yearly take-home barely moves. In this estimate, $20 an hour, single, Pennsylvania, no local tax and no deductions, each of those four schedules leaves about $34,330 for the year. One week of it is about $660. One month of it is about $2,861. Same year, different payday.",
      },
      {
        type: "p",
        text: "The estimate breaks when the hours do not match the schedule. Forty hours marked monthly is treated as a thin year. Eighty hours marked weekly is treated as constant overtime. Pick the schedule on the stub, then enter the hours on that one check. This is an estimate for planning, not a pay stub and not tax advice.",
      },
    ],
  },
  {
    slug: "a-second-job",
    title: "A second job",
    description: "Adding two take-home estimates makes the tax look too low. One combined check is closer.",
    date: "November 3, 2026",
    blocks: [
      {
        type: "p",
        text: "Each employer withholds as if that job were your only job. Run the calculator twice, once for each check, and the two take-home numbers will not add up to the year. Each run applies the standard deduction and the lower tax brackets on its own. A real year gets one standard deduction, and the brackets apply to the wages from both jobs together. The two separate estimates usually show too little tax and too much take-home.",
      },
      {
        type: "h2",
        text: "A weekly example",
      },
      {
        type: "p",
        text: "Job A pays $20 an hour for 30 hours, or $600 a week. Job B pays $18 an hour for 15 hours, or $270 a week. Estimated alone, each check is taxed as a modest income. Together they are $870 a week, about $45,000 a year before overtime. That combined year can sit in a higher federal bracket than either job would on its own. Social Security and Medicare are still a percent of wages. They do not get a second standard deduction, so those lines are less misleading than the income-tax line when you add two checks.",
      },
      {
        type: "h2",
        text: "Put both jobs on one check",
      },
      {
        type: "p",
        text: "Add the gross pay from both jobs for the same stretch of time, then enter that as one paycheck. In the example, $870 a week is 40 hours at $21.75, or 30 hours at $29. Either pair is fine. The calculator only needs the gross for that period. Use the same filing status you expect to use on the return. The result is still an estimate, but it taxes the combined wages once instead of twice.",
      },
      {
        type: "p",
        text: "Pay schedules that do not match are the awkward part. A weekly job and a check every two weeks do not share a payday. Add two weeks of the weekly job to one biweekly check, or convert both to a yearly gross and divide by 52, before you type the wage and hours.",
      },
      {
        type: "h2",
        text: "What the calculator still will not do",
      },
      {
        type: "p",
        text: "It will not split the withholding between the two employers. It will not know that one job already used part of your standard deduction. If the second job is tips, a 1099, or self-employment, this hourly estimate does not apply. Self-employment tax is a different bill. None of this is tax, payroll, or legal advice.",
      },
      {
        type: "p",
        text: "The [Internal Revenue Service](https://www.irs.gov) explains withholding on [Form W-4](https://www.irs.gov/forms-pubs/about-form-w-4). Extra withholding on the higher-paying job is the usual way people close the gap. Compare that with a real stub before you rely on the number.",
      },
    ],
  },
  {
    slug: "hourly-wage-to-take-home",
    title: "From an hourly wage to take-home pay",
    description: "What happens between the hours on a timesheet and the amount that lands in the account.",
    date: "October 20, 2026",
    blocks: [
      {
        type: "p",
        text: "Gross pay is the simple part. Multiply the hourly wage by the hours on that paycheck. If the check also has overtime, those hours are paid at the overtime rate, usually time-and-a-half, and added on. Take-home pay is what remains after taxes and the deductions you actually have.",
      },
      {
        type: "h2",
        text: "One check stands in for the year",
      },
      {
        type: "p",
        text: "Income tax is not a flat percent of a single week. Takehome annualizes the check. A weekly paycheck is treated as if that same check arrived 52 times. A check every two weeks is treated as 26 times, twice a month as 24, and monthly as 12. That yearly figure is what the federal brackets and the standard deduction are applied to. The tax for the year is then split back into one paycheck.",
      },
      {
        type: "p",
        text: "That method is a useful estimate when your hours are steady. It is less accurate for a one-off heavy week, a seasonal job, or a year when you change jobs. A fat overtime week, stretched across a full year, can push the estimate into a higher bracket than you will actually land in.",
      },
      {
        type: "h2",
        text: "What comes out before you are paid",
      },
      {
        type: "ul",
        items: [
          "Federal income tax, after the 2026 standard deduction for your filing status.",
          "Social Security at 6.2 percent of wages that count for FICA, up to the annual wage base.",
          "Medicare at 1.45 percent, plus an extra 0.9 percent only after a high wage threshold.",
          "State income tax, when that state taxes wages. A few states do not.",
          "A local wage tax only if you enter a rate. Philadelphia and New York City are presets, not automatic.",
          "Retirement and health amounts you type in. A traditional 401(k) percent reduces federal income tax. Health premiums entered here are treated as pre-tax and also reduce Social Security and Medicare wages.",
        ],
      },
      {
        type: "p",
        text: "The calculator does not know about tax credits, extra jobs, tips that were not in the hourly wage, or a spouse’s income unless you account for that income yourself. Read the result as a planning number, then compare it with a real pay stub.",
      },
    ],
  },
  {
    slug: "overtime-on-a-paycheck",
    title: "How overtime changes a paycheck",
    description: "Time-and-a-half raises the gross check. Federal tax may drop on the extra half.",
    date: "October 20, 2026",
    blocks: [
      {
        type: "p",
        text: "Overtime is not a separate tax. It is extra wages. On Takehome, regular hours are paid at the hourly wage and overtime hours are paid at that wage times the multiplier. The default multiplier is 1.5, which is time-and-a-half. You can change it if a contract uses a different rate.",
      },
      {
        type: "h2",
        text: "A weekly example",
      },
      {
        type: "p",
        text: "Someone paid $20 an hour for 40 hours earns $800 gross. Ten more hours at time-and-a-half are 10 × $30, or $300. The check is $1,100 gross before anything is withheld. Because the estimate assumes that larger check repeats all year, the federal tax on an overtime-heavy week will look higher than the tax on a normal week.",
      },
      {
        type: "p",
        text: "For 2025 through 2028, the federal return can deduct the extra half of time-and-a-half, not the whole overtime check. The cap is $12,500 a year, or $25,000 on a joint return, and it shrinks after $150,000 of income ($300,000 joint). Takehome puts that deduction on the federal income-tax line when the limits allow it. Pay above time-and-a-half, such as double time, only counts the half that federal overtime law requires. Social Security, Medicare, and state tax still apply to the full overtime pay. Married filing separately cannot claim the deduction. A pay stub may still withhold federal tax on that premium until it is claimed on the return.",
      },
      {
        type: "h2",
        text: "Hours belong to one paycheck",
      },
      {
        type: "p",
        text: "Enter the hours for the paycheck you are looking at, not the hours for the whole month, unless you are paid monthly. A weekly full-time schedule is about 40 hours. Every two weeks is about 80. Twice a month is about 86.67, and monthly is about 173.33. Mixing those up is the most common way to get a take-home number that cannot match a stub.",
      },
      {
        type: "p",
        text: "Some jobs pay daily overtime, double time after 12 hours, or a different rate on Sunday. The multiplier field is there for that. The calculator will not apply those rules by itself.",
      },
    ],
  },
  {
    slug: "federal-tax-and-fica-2026",
    title: "Federal income tax and FICA on a 2026 paycheck",
    description: "Why Social Security and Medicare are not the same thing as income tax.",
    date: "October 20, 2026",
    blocks: [
      {
        type: "p",
        text: "A pay stub usually shows at least three federal lines: federal income tax, Social Security, and Medicare. They are calculated differently, and a raise does not move all three the same way.",
      },
      {
        type: "h2",
        text: "Income tax uses brackets",
      },
      {
        type: "p",
        text: "Federal income tax is applied to taxable wages after the standard deduction for 2026. Takehome uses the deduction for single, married filing jointly, married filing separately, or head of household. The part of income inside each bracket is taxed at that bracket’s rate. Only the dollars above a threshold are taxed at the next rate. Being “in” the 22 percent bracket does not mean the whole paycheck is taxed at 22 percent.",
      },
      {
        type: "p",
        text: "The calculator does not itemize deductions and does not apply credits such as the child tax credit. If those matter in your household, the real withholding can be lower than this estimate.",
      },
      {
        type: "h2",
        text: "FICA is a separate set of taxes",
      },
      {
        type: "p",
        text: "Social Security is 6.2 percent of wages that count for FICA, and it stops for the year after wages pass the Social Security wage base. Medicare is 1.45 percent and does not stop. An additional Medicare tax of 0.9 percent applies only after wages pass a threshold that depends on filing status. A traditional 401(k) deferral lowers income tax in this estimate, but it does not lower Social Security or Medicare. Pre-tax health premiums do lower the FICA wage base here.",
      },
      {
        type: "p",
        text: "Employers pay their own share of Social Security and Medicare. That share never appears in take-home pay, so it is not shown.",
      },
    ],
  },
  {
    slug: "philadelphia-and-pennsylvania",
    title: "A Pennsylvania paycheck, including Philadelphia",
    description: "The state tax is flat. The city wage tax is separate, and a 401(k) does not erase either one.",
    date: "October 20, 2026",
    blocks: [
      {
        type: "p",
        text: "Pennsylvania taxes wages at a flat rate. In this calculator that rate is 3.07 percent. There is no bracket to climb. If you live or work in Philadelphia, the city wage tax is extra. It is not included until you add it. The Philadelphia preset on the calculator is 3.74 percent of gross wages. City rates can change, so compare the preset with the rate on a current pay stub before you rely on it.",
      },
      {
        type: "h2",
        text: "Retirement deferrals are still taxed by Pennsylvania",
      },
      {
        type: "p",
        text: "A traditional 401(k) contribution usually reduces federal taxable wages. Pennsylvania does not let that same deferral reduce the state wage base. Takehome keeps the state tax on the higher wage even when a 401(k) percent is filled in. The federal line still drops. Social Security and Medicare do not drop because of the 401(k).",
      },
      {
        type: "h2",
        text: "Other Pennsylvania towns",
      },
      {
        type: "p",
        text: "Many townships and school districts collect an earned income tax, often around 1 percent, sometimes higher. Those local rates are not built in. Put the rate from your stub into the local wage tax field. Leave it blank if the stub shows no local tax.",
      },
    ],
  },
  {
    slug: "what-the-estimate-leaves-out",
    title: "What a paycheck estimate leaves out",
    description: "The gaps that make a careful estimate different from a payroll department.",
    date: "October 20, 2026",
    blocks: [
      {
        type: "p",
        text: "Payroll software uses withholding tables, a Form W-4, benefit elections, and sometimes a local tax code tied to an address. Takehome uses the numbers you type and a simplified estimate based on publicly available tax information. The two will be close for a straightforward hourly job and further apart when the year is complicated. These figures are not an official government calculation. See the [Internal Revenue Service](https://www.irs.gov).",
      },
      {
        type: "h2",
        text: "Not included unless you type it",
      },
      {
        type: "ul",
        items: [
          "Tax credits, including the child tax credit and dependent care credit.",
          "Itemized deductions. The estimate always uses the standard deduction.",
          "A second job, a spouse’s wages, or self-employment tax.",
          "Pre-tax commuter benefits, wage garnishments, union dues, and Roth 401(k) contributions. A Roth contribution is after tax. Put that kind of deduction in the after-tax field so it does not reduce the tax estimate.",
          "State disability insurance, paid family leave, and local taxes other than the rate you enter.",
          "The difference between withholding and the tax you owe in April.",
        ],
      },
      {
        type: "p",
        text: "Graduated state taxes are an estimate of a typical worker’s rate range, not the state’s official withholding table. If you know the flat rate your payroll actually uses, type it into the state override and leave the built-in estimate behind.",
      },
      {
        type: "p",
        text: "None of this is tax, payroll, or legal advice. Use it to plan a budget or to read a stub, then confirm anything that changes how you file.",
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export const faqs: { question: string; answer: string }[] = [
  {
    question: "Will this match my pay stub exactly?",
    answer:
      "Usually not to the penny. This is an estimate that annualizes one paycheck using publicly available tax information, including federal brackets and the standard deduction, plus a simplified state estimate. It is not official withholding and it is not tax advice. Payroll uses your W-4, benefit elections, and its own tables. Compare the lines, and use the override fields when your stub shows a different rate.",
  },
  {
    question: "Which hours should I enter?",
    answer:
      "Enter the hours on one paycheck. Weekly full-time work is about 40 hours. Every two weeks is about 80. Twice a month is about 86.67. Monthly is about 173.33. Put overtime in its own field.",
  },
  {
    question: "What does the overtime rate mean?",
    answer:
      "It is a multiplier on your hourly wage. 1.5 means time-and-a-half. Regular hours stay at your normal wage. Only the overtime hours use the multiplier. The federal qualified overtime deduction, when it applies, uses only the extra half of time-and-a-half. It does not remove Social Security, Medicare, or state tax.",
  },
  {
    question: "Does a 401(k) lower every tax?",
    answer:
      "In this estimate, a traditional 401(k) percent lowers federal income tax. It does not lower Social Security or Medicare. In Pennsylvania it also does not lower state income tax. Health premiums entered in the health field are treated as pre-tax and do lower income tax and FICA.",
  },
  {
    question: "Why is my state tax zero?",
    answer:
      "A few states do not tax wages. Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington, and Wyoming are set up that way here. Every other state uses a flat rate or a simplified graduated estimate.",
  },
  {
    question: "How do I add Philadelphia or New York City tax?",
    answer:
      "Open Deductions and local tax. Philadelphia’s preset is 3.74 percent and New York City’s preset is 3.876 percent. Those rates are not applied just because you picked Pennsylvania or New York. Local rates change, so check them against your stub.",
  },
  {
    question: "Do you keep what I type?",
    answer:
      "The numbers stay in this browser so the form can reopen with your last entries. They are not sent to an account, because the calculator does not have accounts. Clearing the site data for this browser removes them. See the privacy policy for advertising cookies.",
  },
  {
    question: "Is this tax advice?",
    answer:
      "No. It is an educational estimate for a W-2 hourly paycheck. It is not a filing position, a payroll calculation, or a promise of a refund.",
  },
];
