// Original teaching notes tied to exact reviewed question stems and options.
// Do not substitute broad skill-level text for a missing question-specific entry.
export const teachingContent = {
  "V3-1-01-010": {
    "stem": "A $120,000 asset has a $20,000 residual value and a 5-year useful life. Straight-line annual depreciation is?",
    "choices": {
      "A": "$20,000",
      "B": "$28,000",
      "C": "$16,000",
      "D": "$24,000"
    },
    "answer": "A",
    "domain": "External Financial Reporting Decisions",
    "hints": [
      "Residual value is the amount you expect to recover at the end of the asset's useful life.",
      "Straight-line spreads only cost minus residual value evenly over useful life.",
      "First subtract $20,000 from $120,000, then divide the remaining cost by five."
    ],
    "plain": "Depreciation allocates the part of a long-lived asset's cost you expect to use up. The $20,000 residual value is not part of that depreciable amount.",
    "work": "A plant buys a $120,000 machine and expects to sell it for $20,000 after five years. The fixed-asset register records $20,000 of depreciation each full year; the carrying amount declines to $20,000 after year five.",
    "steps": [
      "Identify the cost ($120,000) and expected residual value ($20,000).",
      "Subtract residual value: $120,000 − $20,000 = $100,000 depreciable base.",
      "Spread $100,000 evenly over five years: $20,000 per year.",
      "Check: five years × $20,000 = $100,000, leaving $20,000 carrying value."
    ],
    "wrong": {
      "B": "Adding residual value to cost reverses its purpose: residual value is excluded from depreciation.",
      "C": "$16,000 per year would allocate only $80,000 over five years, leaving $40,000 instead of the stated $20,000.",
      "D": "$24,000 is cost divided by five; it ignores residual value."
    },
    "alternate": "Think of the machine as $100,000 of cost to allocate plus $20,000 expected to remain. Only the first bucket is spread over five years."
  },
  "P1Q-019": {
    "stem": "A company pays $50,000 for a machine expected to be used for five years with no residual value. Straight-line annual depreciation is?",
    "choices": {
      "A": "$10,000",
      "B": "$5,000",
      "C": "$12,500",
      "D": "$50,000"
    },
    "answer": "A",
    "domain": "External Financial Reporting Decisions",
    "hints": [
      "Straight-line means the same expense each full year.",
      "With no residual value, the entire acquisition cost is depreciable.",
      "Divide $50,000 by five years."
    ],
    "plain": "The machine's $50,000 cost is allocated evenly across its five-year life; there is no expected residual value to subtract.",
    "work": "A plant adds a $50,000 machine to its fixed-asset register. With zero residual value, each full year adds $10,000 to accumulated depreciation.",
    "steps": [
      "Depreciable cost = $50,000 − $0 = $50,000.",
      "Divide by five years: $10,000 annually.",
      "Check: five full years of expense total $50,000."
    ],
    "wrong": {
      "B": "$5,000 per year would allocate only half the cost over five years.",
      "C": "$12,500 per year would allocate the cost in four years, not five.",
      "D": "$50,000 is the total depreciable cost, not one year's expense."
    },
    "alternate": "Imagine five equal annual buckets. Fill them with the $50,000 cost; each receives $10,000."
  },
  "P1Q-059": {
    "stem": "A regression model has an R-squared of 0.81. The statistic indicates that?",
    "choices": {
      "A": "The forecast will be within 19% of every actual outcome",
      "B": "The model explains 81% of observed dependent-variable variation in the fitted sample",
      "C": "The independent variable causes 81% of the cost",
      "D": "The model predicts correctly on 81% of future observations"
    },
    "answer": "B",
    "domain": "Planning, Budgeting, and Forecasting",
    "hints": [
      "R-squared describes how well a fitted regression explains variation in its outcome variable.",
      "Convert the decimal to a percentage of variation explained; it is not a percentage of correct predictions."
    ],
    "plain": "R-squared of 0.81 means the fitted model explains 81% of the observed variation in the dependent variable. It does not establish future forecast accuracy or causation.",
    "work": "In Excel, regress historical electricity expense on machine hours. If R² is 0.81, the fitted relationship explains 81% of the observed variation in electricity expense. Utility rates, weather and other omitted factors may contribute to the rest.",
    "steps": [
      "Identify the dependent variable: the outcome being modeled.",
      "Convert 0.81 to 81% explained variation in the fitted sample.",
      "The remaining 19% is unexplained by this model.",
      "Do not interpret this as a prediction hit rate or causal effect."
    ],
    "wrong": {
      "A": "The unexplained 19% is a share of variation, not a bound on individual forecast errors.",
      "C": "Regression fit alone cannot establish causation.",
      "D": "R² describes fit to observed variation, not the proportion of future predictions that are correct."
    },
    "alternate": "Imagine total historical variation as 100 units. The fitted model accounts for 81 units of variation and leaves 19 unexplained; that is not a count of accurate forecasts."
  },
  "P1-002": {
    "stem": "Under accrual accounting, an expense is generally recognized when?",
    "choices": {
      "A": "Only when the related cash is paid",
      "B": "The related economic event occurs",
      "C": "Whenever management approves the budget",
      "D": "Only when the vendor invoice is received"
    },
    "answer": "B",
    "domain": "External Financial Reporting Decisions",
    "hints": [
      "Separate the date a cost is incurred from the date cash is paid.",
      "An unpaid expense can still belong in the current reporting period."
    ],
    "plain": "Accrual accounting recognizes expenses when the underlying event occurs and recognition criteria are met, not simply when cash moves.",
    "work": "December electricity is consumed in December but the bill arrives in January. Accrue December utility expense and a liability, then settle the liability when paid.",
    "steps": [
      "Identify when the electricity was consumed or service received.",
      "Recognize the expense in that period.",
      "If unpaid, record a liability; payment later reduces the liability."
    ],
    "wrong": {
      "A": "That describes cash-basis timing.",
      "C": "Budget approval does not itself establish an expense.",
      "D": "An invoice is evidence, but an expense may need to be accrued before receipt."
    },
    "alternate": "Think of the P&L as tracking the period that used the resource, and the cash flow statement as tracking when money moved."
  },
  "V3-1-01-007": {
    "stem": "Which inventory costing method generally assigns the oldest costs to cost of goods sold during periods of rising prices?",
    "choices": {
      "A": "LIFO",
      "B": "Weighted-average cost",
      "C": "Specific identification",
      "D": "FIFO"
    },
    "answer": "D",
    "domain": "External Financial Reporting Decisions",
    "hints": [
      "Inventory costing assigns purchase costs to sold and unsold units.",
      "Think about a cost-flow assumption that uses the earliest purchases before later ones."
    ],
    "plain": "FIFO means first in, first out: the earliest inventory costs go to cost of goods sold first, leaving more recent costs in ending inventory.",
    "work": "A warehouse buys 100 parts at $10 and later 100 at $12. Selling 100 under FIFO records $1,000 COGS and leaves $1,200 inventory.",
    "steps": [
      "Order purchases from oldest to newest.",
      "Assign the oldest costs to the units sold.",
      "Leave the more recent costs in ending inventory."
    ],
    "wrong": {
      "A": "LIFO assigns the newest costs first.",
      "B": "Weighted average blends purchase costs.",
      "C": "Specific identification follows the cost of each actual identified unit."
    },
    "alternate": "FIFO is like a queue of cost layers: the first layer in is the first cost layer out."
  },
  "P1-004": {
    "stem": "Which budgeting approach requires managers to justify expenditures from a zero base?",
    "choices": {
      "A": "Zero-based",
      "B": "Incremental",
      "C": "Flexible",
      "D": "Static"
    },
    "answer": "A",
    "domain": "Planning, Budgeting, and Forecasting",
    "hints": [
      "Some budgets start with last year's spending; others require a fresh justification.",
      "A zero starting point means prior spending is not automatically approved."
    ],
    "plain": "Zero-based budgeting requires managers to justify spending from the ground up instead of automatically rolling forward the previous budget.",
    "work": "A plant manager must justify each maintenance contract and staffing request rather than simply increasing last year's maintenance budget by 3%.",
    "steps": [
      "Start with no automatic spending entitlement.",
      "Identify activities and their required resources.",
      "Justify and prioritize each proposed expenditure."
    ],
    "wrong": {
      "B": "Incremental budgeting adjusts a prior baseline.",
      "C": "Flexible budgeting adjusts for activity level.",
      "D": "A static budget stays at planned activity; it does not specify how spending is justified."
    },
    "alternate": "Imagine rebuilding your department's budget as if it were new rather than editing last year's spreadsheet."
  },
  "P1-006": {
    "stem": "Demand is 10,000 units at 20%, 20,000 at 50%, and 30,000 at 30%. Expected demand is?",
    "choices": {
      "A": "19,000",
      "B": "21,000",
      "C": "20,000",
      "D": "22,000"
    },
    "answer": "B",
    "domain": "Planning, Budgeting, and Forecasting",
    "hints": [
      "Expected demand is a probability-weighted average, not the most likely outcome.",
      "Multiply each demand level by its own probability, then add the products.",
      "Use 10,000 × .20, 20,000 × .50, and 30,000 × .30."
    ],
    "plain": "Expected value combines all possible demand outcomes according to their likelihood. It is a planning average, not a guarantee of actual demand.",
    "work": "A planner models low, normal and high sales scenarios for a production forecast. The probability-weighted forecast provides a baseline for capacity planning.",
    "steps": [
      "Low demand contribution: 10,000 × 20% = 2,000.",
      "Middle demand contribution: 20,000 × 50% = 10,000.",
      "High demand contribution: 30,000 × 30% = 9,000.",
      "Add: 2,000 + 10,000 + 9,000 = 21,000 units."
    ],
    "wrong": {
      "A": "19,000 would not reflect the stated probability weights.",
      "C": "20,000 is the most likely individual outcome and the unweighted average, not the weighted expectation.",
      "D": "22,000 does not equal the sum of the three weighted outcomes."
    },
    "alternate": "Imagine 100 equally likely planning cases: 20 low, 50 middle and 30 high. Average the total demand across all 100."
  },
  "V3-EX-002": {
    "stem": "A company expects sales of 18,000 units, a beginning finished-goods inventory of 2,000 units, and desired ending inventory of 3,000 units. Planned production is?",
    "choices": {
      "A": "18,000 units",
      "B": "19,000 units",
      "C": "23,000 units",
      "D": "17,000 units"
    },
    "answer": "B",
    "domain": "Planning, Budgeting, and Forecasting",
    "hints": [
      "Production must cover sales plus the inventory you want left at period end.",
      "Beginning finished goods already exist, so they reduce how much you need to make."
    ],
    "plain": "Make enough units to satisfy sales and desired ending inventory, after using beginning inventory.",
    "work": "A plant expects to ship 18,000 units and wants 3,000 left in the warehouse. It already has 2,000 ready to ship, so production must supply 19,000.",
    "steps": [
      "Total units needed = 18,000 sales + 3,000 ending inventory = 21,000.",
      "Subtract the 2,000 beginning units already available.",
      "Planned production = 19,000 units."
    ],
    "wrong": {
      "A": "Sales alone ignores the desired inventory increase.",
      "C": "Adding beginning inventory treats existing stock as additional production needed.",
      "D": "Subtracting the inventory increase would leave too little stock."
    },
    "alternate": "Use the inventory rollforward: beginning + production − sales = ending. Solve for production."
  },
  "P1-008": {
    "stem": "A favorable direct-material price variance generally means the actual price was?",
    "choices": {
      "A": "Lower than the standard price",
      "B": "Higher than the standard price",
      "C": "Equal to the standard price",
      "D": "Lower than the prior-period price while still above standard"
    },
    "answer": "A",
    "domain": "Performance Management",
    "hints": [
      "Price variance compares actual purchase price with the standard price, not the previous month's price.",
      "For a cost, paying less than the standard is favorable."
    ],
    "plain": "A favorable material price variance means the actual price per unit of material was below standard, assuming positive purchase quantity.",
    "work": "A buyer pays $4.80 per pound for resin with a $5.00 standard. Purchasing saves $0.20 per pound relative to standard, regardless of how much production consumes.",
    "steps": [
      "Identify actual price and standard price per unit.",
      "Compare actual against standard.",
      "Actual below standard means favorable price variance."
    ],
    "wrong": {
      "B": "Paying above standard is unfavorable.",
      "C": "Equal prices produce zero price variance.",
      "D": "A price below last month can still be unfavorable if it exceeds standard."
    },
    "alternate": "Price is what you paid per pound; usage is how many pounds you consumed. Keep the two comparisons separate."
  },
  "P1-009": {
    "stem": "Actual labor hours are 9,000, standard hours allowed are 8,500, and standard rate is $20. Labor efficiency variance is?",
    "choices": {
      "A": "$10,000 favorable",
      "B": "$10,000 unfavorable",
      "C": "$17,000 unfavorable",
      "D": "$17,000 favorable"
    },
    "answer": "B",
    "domain": "Performance Management",
    "hints": [
      "Efficiency variance isolates hours used, not the hourly pay rate.",
      "Compare actual hours with standard hours allowed for actual output, using the standard rate.",
      "Multiply the 500 extra hours by $20."
    ],
    "plain": "Labor efficiency variance measures the cost of using more or fewer hours than standard for actual output.",
    "work": "A line needed 8,500 standard hours for the month's production but logged 9,000. The extra 500 hours are valued at the $20 standard rate to isolate efficiency.",
    "steps": [
      "Actual hours − standard hours allowed = 9,000 − 8,500 = 500 extra hours.",
      "Value the difference at $20 per hour: $10,000.",
      "Extra hours at a positive standard rate mean unfavorable."
    ],
    "wrong": {
      "A": "Extra hours are unfavorable, not favorable.",
      "C": "$17,000 does not equal the 500-hour difference at the standard rate.",
      "D": "Both the amount and favorable direction are inconsistent with the stated hours."
    },
    "alternate": "Efficiency asks how much time was used; rate variance asks what each hour cost."
  },
  "P1-010": {
    "stem": "A manager controls revenues and costs but not major investment decisions. The center is a?",
    "choices": {
      "A": "Cost center",
      "B": "Revenue center",
      "C": "Profit center",
      "D": "Investment center"
    },
    "answer": "C",
    "domain": "Performance Management",
    "hints": [
      "Responsibility centers differ according to what the manager controls.",
      "Revenue minus costs is profit; asset investment is a separate responsibility."
    ],
    "plain": "A profit-center manager is responsible for revenues and costs but not major asset investment decisions.",
    "work": "A business unit manager controls pricing, sales and operating expenses, while corporate approves capital equipment purchases. Evaluate that manager on profit, not investment returns.",
    "steps": [
      "List the manager's controllable items: revenue and cost.",
      "Revenue less cost determines profit.",
      "Major investment authority is absent, so this is not an investment center."
    ],
    "wrong": {
      "A": "A cost center is primarily accountable for costs.",
      "B": "A revenue center is primarily accountable for revenue.",
      "D": "An investment center also has responsibility for invested assets."
    },
    "alternate": "Think of three expanding responsibilities: cost or revenue, both together, then both plus investment."
  },
  "P1X-037": {
    "stem": "Which cost is normally classified as a product cost under absorption costing?",
    "choices": {
      "A": "Sales commission",
      "B": "Corporate legal expense",
      "C": "Factory supervisor salary",
      "D": "Advertising"
    },
    "answer": "C",
    "domain": "Cost Management",
    "hints": [
      "Absorption costing includes direct manufacturing costs and manufacturing overhead in inventory.",
      "Separate factory production costs from selling and corporate administrative expenses."
    ],
    "plain": "A factory supervisor's salary is manufacturing overhead, so it is a product cost under absorption costing.",
    "work": "A plant allocates the production supervisor's salary to units manufactured. Unsold units carry a share in inventory; the share on sold units becomes COGS.",
    "steps": [
      "Identify which expense supports manufacturing.",
      "Classify factory supervision as manufacturing overhead.",
      "Include manufacturing overhead in product cost under absorption costing."
    ],
    "wrong": {
      "A": "Sales commissions are selling costs, not manufacturing inventory costs.",
      "B": "Corporate legal expense is generally administrative.",
      "D": "Advertising is a selling expense."
    },
    "alternate": "Ask whether the cost supports making the product or selling/administering the business."
  },
  "P1X-041": {
    "stem": "Activity-based costing assigns overhead primarily using?",
    "choices": {
      "A": "A single overhead rate regardless of activity consumption",
      "B": "Equal overhead allocations to products regardless of resource use",
      "C": "Activities and cost drivers that cause costs",
      "D": "Only sales revenue to allocate manufacturing overhead"
    },
    "answer": "C",
    "domain": "Cost Management",
    "hints": [
      "ABC stands for activity-based costing.",
      "Overhead is traced through activities such as setups, inspections and material moves."
    ],
    "plain": "Activity-based costing assigns overhead based on the activities products consume, using appropriate cost drivers.",
    "work": "Two product lines use the same machine hours, but one requires 40 setups and the other only 5. A setup cost pool allocated by setup count captures that difference.",
    "steps": [
      "Group overhead into activity cost pools.",
      "Choose a driver that reflects consumption of each activity.",
      "Allocate the pool based on each product's driver usage."
    ],
    "wrong": {
      "A": "One blanket rate is traditional allocation, not the defining feature of ABC.",
      "B": "Equal allocation ignores differences in activity usage.",
      "D": "Sales revenue alone does not reflect the activities that cause manufacturing overhead."
    },
    "alternate": "ABC asks what work caused the overhead, then charges products according to how much of that work they required."
  },
  "P1-015": {
    "stem": "Which assignment allows a cash custodian to conceal theft through the reconciliation process?",
    "choices": {
      "A": "Preparing a cash budget and comparing actual cash flows with budget",
      "B": "Holding cash and independently preparing the bank reconciliation",
      "C": "Approving a sales forecast and reviewing sales trends",
      "D": "Preparing deposit slips while another employee reconciles the bank account"
    },
    "answer": "B",
    "domain": "Internal Controls",
    "hints": [
      "Segregation of duties separates custody of assets from independent verification.",
      "A person who handles cash should not be able to independently approve or conceal discrepancies in its records."
    ],
    "plain": "Giving one person custody of cash and control of the bank reconciliation allows that person to hide missing cash.",
    "work": "An employee collects deposits and also reconciles the bank account. They could conceal a missing deposit by manipulating the reconciliation; an independent reviewer would be more likely to detect it.",
    "steps": [
      "Identify who physically controls cash.",
      "Identify who independently compares bank and accounting records.",
      "If the same person performs both, the reconciliation is not independent."
    ],
    "wrong": {
      "A": "Budget preparation and variance analysis do not by themselves give custody of cash.",
      "C": "Sales forecasting is unrelated to concealing missing cash through bank reconciliation.",
      "D": "A different employee performs reconciliation, which separates custody from verification."
    },
    "alternate": "The person being checked should not be the only person doing the checking."
  },
  "P1-016": {
    "stem": "A control designed to stop an unauthorized transaction before it occurs is?",
    "choices": {
      "A": "Detective",
      "B": "Corrective",
      "C": "Preventive",
      "D": "Monitoring"
    },
    "answer": "C",
    "domain": "Internal Controls",
    "hints": [
      "Control categories differ by when they act.",
      "A control that blocks an event before it happens is different from one that finds it afterward."
    ],
    "plain": "Preventive controls aim to stop errors or unauthorized transactions before they occur.",
    "work": "An ERP blocks purchase orders above $10,000 until an authorized manager approves them. The order cannot be released first.",
    "steps": [
      "Locate the timing: before the transaction occurs.",
      "The control stops unauthorized activity rather than finding it afterward.",
      "Classify it by its preventive purpose."
    ],
    "wrong": {
      "A": "Detective controls identify problems after they occur.",
      "B": "Corrective controls address problems after discovery.",
      "D": "Monitoring evaluates whether controls continue to work."
    },
    "alternate": "A locked door prevents entry; a security log detects entry; repairing a broken lock is corrective."
  },
  "V3-1-05-010": {
    "stem": "Which COSO component addresses the tone at the top and organizational integrity?",
    "choices": {
      "A": "Information and communication",
      "B": "Monitoring",
      "C": "Control activities",
      "D": "Control environment"
    },
    "answer": "D",
    "domain": "Internal Controls",
    "hints": [
      "COSO separates organizational culture from specific control procedures.",
      "Tone at the top concerns leadership's ethics, expectations and accountability."
    ],
    "plain": "The control environment is the foundation for internal control: leadership's integrity, governance and expectations shape how people behave.",
    "work": "A CFO refuses to pressure analysts to hide unfavorable variances and holds managers accountable for accurate reporting. That leadership behavior supports the control environment.",
    "steps": [
      "Identify the phrase tone at the top.",
      "Distinguish organizational culture from transaction approvals or monitoring.",
      "Connect leadership integrity to the control environment."
    ],
    "wrong": {
      "A": "Information and communication concerns obtaining and sharing relevant information.",
      "B": "Monitoring evaluates whether controls remain effective.",
      "C": "Control activities are specific actions such as approvals and reconciliations."
    },
    "alternate": "Think of the control environment as the culture that makes individual controls credible."
  },
  "P1-017": {
    "stem": "Which process is most directly associated with extracting, transforming, and loading data?",
    "choices": {
      "A": "ETL",
      "B": "Extract, transfer, link",
      "C": "Enter, transform, list",
      "D": "Evaluate, test, load"
    },
    "answer": "A",
    "domain": "Technology and Analytics",
    "hints": [
      "Data preparation often has three stages: obtain data, clean or reshape it, then send it to a destination.",
      "The initials correspond to extracting, transforming and loading."
    ],
    "plain": "ETL is the process of extracting source data, transforming it into a useful form and loading it into a destination.",
    "work": "In Power Query, import ERP exports, standardize account codes and data types, then load the cleaned data into an Excel model.",
    "steps": [
      "Extract the data from the source.",
      "Transform it by cleaning, mapping and reshaping.",
      "Load the result into the destination."
    ],
    "wrong": {
      "B": "Transfer and link are not the standard ETL stages.",
      "C": "Enter and list are not the standard stages.",
      "D": "Evaluate and test may be useful tasks but are not what ETL stands for."
    },
    "alternate": "ETL is a pipeline: source → cleaned data → reporting destination."
  },
  "P1X-067": {
    "stem": "A correlation coefficient close to +1 generally indicates?",
    "choices": {
      "A": "Strong positive linear association",
      "B": "Strong negative linear association",
      "C": "No relationship",
      "D": "Causation"
    },
    "answer": "A",
    "domain": "Technology and Analytics",
    "hints": [
      "Correlation ranges from −1 to +1.",
      "The sign describes direction; closeness to either endpoint describes linear association strength."
    ],
    "plain": "A correlation near +1 means the two variables tend to increase together in a strong linear relationship. It does not prove cause and effect.",
    "work": "Monthly production hours and electricity costs may have a correlation of +0.95. High-hour months tend to have high electricity costs, but other factors may affect both.",
    "steps": [
      "Read the positive sign: the variables tend to move in the same direction.",
      "Read the magnitude near one: strong linear association.",
      "Do not infer causation from correlation alone."
    ],
    "wrong": {
      "B": "A negative relationship would have a coefficient near −1.",
      "C": "A coefficient near zero suggests little linear association.",
      "D": "Correlation alone cannot establish causation."
    },
    "alternate": "Picture a scatter plot with points clustered around an upward-sloping line."
  },
  "P1X-068": {
    "stem": "If two variables are highly correlated, management should conclude that?",
    "choices": {
      "A": "One variable definitely causes the other",
      "B": "They move together statistically, but causation requires additional evidence",
      "C": "The data are invalid",
      "D": "The relationship must be negative"
    },
    "answer": "B",
    "domain": "Technology and Analytics",
    "hints": [
      "Two variables can move together because of a third factor.",
      "A statistical relationship does not establish which variable causes the other."
    ],
    "plain": "Correlation shows association, not necessarily causation.",
    "work": "Overtime and scrap may rise together because both increase when the plant is overloaded. Overtime itself may not be the cause of scrap.",
    "steps": [
      "Identify the evidence: the variables are correlated.",
      "Consider alternative explanations or common drivers.",
      "Require additional evidence before making a causal claim."
    ],
    "wrong": {
      "A": "Correlation alone cannot establish cause.",
      "C": "A strong correlation does not by itself invalidate data.",
      "D": "High correlation need not be negative."
    },
    "alternate": "Ice cream sales and electricity use can both rise in hot weather; one does not have to cause the other."
  },
  "P2-001": {
    "stem": "Current assets are $600,000 and current liabilities are $300,000. Current ratio is?",
    "choices": {
      "A": "2.0",
      "B": "0.5",
      "C": "1.0",
      "D": "3.0"
    },
    "answer": "A",
    "domain": "Financial Statement Analysis",
    "hints": [
      "Liquidity measures whether near-term assets can cover near-term obligations.",
      "Current ratio compares current assets with current liabilities."
    ],
    "plain": "The current ratio shows how many dollars of current assets exist for each dollar of current liabilities.",
    "work": "A controller reports $600,000 of cash, receivables and other current assets against $300,000 of current liabilities. The company has $2 of current assets per $1 of current liabilities.",
    "steps": [
      "Use current assets as numerator: $600,000.",
      "Use current liabilities as denominator: $300,000.",
      "Divide to get 2.0 times."
    ],
    "wrong": {
      "B": "0.5 reverses the numerator and denominator.",
      "C": "1.0 would mean equal current assets and liabilities.",
      "D": "3.0 would require $900,000 current assets at the stated liabilities."
    },
    "alternate": "For every $1 due soon, how many dollars of current assets are available? The ratio is a coverage measure, not a guarantee of cash."
  },
  "V3-2-07-007": {
    "stem": "Sales are $1,200,000 and gross profit is $360,000. Gross-margin percentage is?",
    "choices": {
      "A": "25%",
      "B": "40%",
      "C": "20%",
      "D": "30%"
    },
    "answer": "D",
    "domain": "Financial Statement Analysis",
    "hints": [
      "Gross profit is sales less cost of goods sold.",
      "Gross-margin percentage expresses gross profit relative to sales."
    ],
    "plain": "Gross margin tells you what share of sales remains after cost of goods sold, before other operating expenses.",
    "work": "A product line sells $1.2 million and has $360,000 gross profit. For every sales dollar, 30 cents remains after COGS.",
    "steps": [
      "Divide gross profit $360,000 by sales $1,200,000.",
      "The result is 0.30.",
      "Convert to 30%."
    ],
    "wrong": {
      "A": "25% would imply $300,000 gross profit.",
      "B": "40% would imply $480,000 gross profit.",
      "C": "20% would imply $240,000 gross profit."
    },
    "alternate": "Ask how many cents of gross profit remain from each dollar of sales."
  },
  "V3-2-07-010": {
    "stem": "COGS is $900,000 and average inventory is $180,000. Inventory turnover is approximately?",
    "choices": {
      "A": "5.0x",
      "B": "4.0x",
      "C": "6.0x",
      "D": "2.0x"
    },
    "answer": "A",
    "domain": "Financial Statement Analysis",
    "hints": [
      "Inventory turnover compares annual cost flowing out of inventory with average inventory held.",
      "Use COGS rather than sales because inventory is measured at cost."
    ],
    "plain": "Inventory turnover measures how many times average inventory is sold or consumed through COGS over the period.",
    "work": "A plant records $900,000 annual COGS and holds $180,000 average inventory. Its average inventory turns five times during the year.",
    "steps": [
      "Use COGS $900,000 as numerator.",
      "Use average inventory $180,000 as denominator.",
      "Divide: 5.0 times."
    ],
    "wrong": {
      "B": "Four turns would imply $720,000 COGS at this inventory level.",
      "C": "Six turns would imply $1,080,000 COGS.",
      "D": "Two turns would imply $360,000 COGS."
    },
    "alternate": "Think of a $180,000 average stock balance being cycled through COGS five times."
  },
  "P2-004": {
    "stem": "The primary objective of working-capital management is to?",
    "choices": {
      "A": "Balance liquidity and profitability",
      "B": "Maximize liquidity regardless of the cost of idle resources",
      "C": "Maximize profit by minimizing all current assets",
      "D": "Match each current asset exclusively with equity financing"
    },
    "answer": "A",
    "domain": "Corporate Finance",
    "hints": [
      "Working capital supports day-to-day operations but also ties up money.",
      "Too little liquidity risks missed payments; too much idle inventory or cash can reduce returns."
    ],
    "plain": "Working-capital management balances the ability to pay near-term obligations with efficient use of resources.",
    "work": "A plant can stock extra inventory to avoid shortages, but excess stock ties up cash and incurs carrying costs. Finance weighs service levels against cash and cost.",
    "steps": [
      "Identify the liquidity benefit of current assets.",
      "Identify the opportunity and carrying costs of excess resources.",
      "Choose a policy that balances both rather than maximizing one blindly."
    ],
    "wrong": {
      "B": "Maximum liquidity can be expensive and inefficient.",
      "C": "Minimizing all current assets can disrupt operations or payments.",
      "D": "Exclusive equity financing is not the objective of working-capital management."
    },
    "alternate": "Keep enough fuel in the tank to operate, but don't pay to carry unnecessary fuel everywhere."
  },
  "V3-2-08-022": {
    "stem": "A firm's cash conversion cycle generally equals?",
    "choices": {
      "A": "Days inventory outstanding + days sales outstanding + days payables outstanding",
      "B": "Days sales outstanding - days inventory outstanding - days payables outstanding",
      "C": "Days inventory outstanding - days sales outstanding + days payables outstanding",
      "D": "Days inventory outstanding + days sales outstanding − days payables outstanding"
    },
    "answer": "D",
    "domain": "Corporate Finance",
    "hints": [
      "The cash cycle includes time inventory waits and time receivables wait.",
      "Supplier credit delays the cash payment, so payable days reduce the time cash is tied up."
    ],
    "plain": "The cash conversion cycle is inventory days plus receivable days minus payable days.",
    "work": "Inventory sits 40 days, customers pay 30 days after sale, and suppliers allow 25 days to pay. Cash is tied up for 40 + 30 − 25 = 45 days.",
    "steps": [
      "Add inventory days to receivable days: time from inventory acquisition to collection.",
      "Subtract payable days: supplier financing delays cash outflow.",
      "The result is the net cash conversion cycle."
    ],
    "wrong": {
      "A": "Adding payable days treats supplier credit as an additional delay in collection.",
      "B": "Inventory days increase, not decrease, cash tied up.",
      "C": "Receivable days increase cash tied up and payable days reduce it."
    },
    "alternate": "Follow the cash timeline: stock arrives, you pay suppliers, sell stock, and collect from customers. Measure the gap between payment and collection."
  },
  "V3-2-08-010": {
    "stem": "For an investment with risk comparable to the firm's existing operations and a stable target financing mix, what is an appropriate use of WACC?",
    "choices": {
      "A": "The appropriate discount rate for every project regardless of risk",
      "B": "The required rate on debt financing alone",
      "C": "A historical accounting return on total assets",
      "D": "A discount rate or benchmark for evaluating financing and investment decisions"
    },
    "answer": "D",
    "domain": "Corporate Finance",
    "hints": [
      "WACC combines the required returns of debt and equity providers.",
      "A discount rate should match the risk and financing assumptions of the cash flows being valued."
    ],
    "plain": "WACC is an appropriate investment hurdle for cash flows to all capital providers when project risk and financing assumptions are comparable to the firm's.",
    "work": "A manufacturer uses its 9% WACC to evaluate a replacement machine with normal operating risk. A speculative new business line may require a different risk-adjusted rate.",
    "steps": [
      "Identify the cash flows and whose capital they serve.",
      "Check that project risk and financing assumptions match the WACC estimate.",
      "Use WACC as a discount rate or benchmark when those conditions hold."
    ],
    "wrong": {
      "A": "Different project risks may require different discount rates.",
      "B": "WACC includes equity as well as debt.",
      "C": "WACC is a required financing return, not a historical accounting return."
    },
    "alternate": "Think of WACC as the blended price of capital for a particular risk and financing mix."
  },
  "P1-005": {
    "stem": "A product sells for $80 and has variable cost of $50. Contribution margin per unit is?",
    "choices": {
      "A": "$30",
      "B": "$20",
      "C": "$50",
      "D": "$80"
    },
    "answer": "A",
    "domain": "Business Decision Analysis",
    "hints": [
      "Contribution margin is what remains after variable costs.",
      "Fixed costs are covered from contribution margin; they are not subtracted to calculate unit contribution."
    ],
    "plain": "Each unit contributes selling price minus variable cost toward fixed costs and profit.",
    "work": "A plant sells a caster for $80 and incurs $50 variable cost per unit. Each sale contributes $30 toward fixed factory costs and profit.",
    "steps": [
      "Start with $80 sales per unit.",
      "Subtract $50 variable cost per unit.",
      "Contribution margin = $30 per unit."
    ],
    "wrong": {
      "B": "$20 does not equal the price less variable cost.",
      "C": "$50 is the variable cost, not contribution.",
      "D": "$80 is revenue before subtracting variable cost."
    },
    "alternate": "For every extra sale, ask how much money remains after the costs that rise with that sale."
  },
  "P2-007": {
    "stem": "Which cost is relevant to a make-or-buy decision?",
    "choices": {
      "A": "Avoidable future cost",
      "B": "Sunk cost",
      "C": "Unavoidable allocation",
      "D": "Historical cost"
    },
    "answer": "A",
    "domain": "Business Decision Analysis",
    "hints": [
      "Relevant costs must occur in the future and differ between alternatives.",
      "An existing cost that continues regardless of the decision does not change the comparison."
    ],
    "plain": "A make-or-buy decision compares future costs that change if the company switches from making to buying.",
    "work": "A plant can avoid $12 per unit of materials and labor by buying a component. Allocated headquarters expense continues either way, so it does not belong in the incremental comparison.",
    "steps": [
      "Compare the future make and buy alternatives.",
      "Identify costs that disappear or arise because of the decision.",
      "Exclude sunk costs and unchanged allocations."
    ],
    "wrong": {
      "B": "Sunk costs have already occurred.",
      "C": "An unavoidable allocation remains under either alternative.",
      "D": "Historical costs are not future differences."
    },
    "alternate": "Build two columns: make and buy. Cross out every cost that is identical in both columns."
  },
  "P2-008": {
    "stem": "A special order sells for $25, variable cost is $18, and there is idle capacity. Incremental contribution is?",
    "choices": {
      "A": "$18",
      "B": "$7",
      "C": "$25",
      "D": "$43"
    },
    "answer": "B",
    "domain": "Business Decision Analysis",
    "hints": [
      "Idle capacity means the order does not displace normal production under the stated assumptions.",
      "Incremental contribution equals the special price minus incremental variable cost."
    ],
    "plain": "The extra order contributes $7 per unit before any additional order-specific fixed costs.",
    "work": "A plant has spare capacity and can sell an extra component for $25 with $18 variable cost. Each extra unit adds $7 of contribution if no other incremental costs or lost sales apply.",
    "steps": [
      "Incremental revenue = $25 per unit.",
      "Incremental variable cost = $18 per unit.",
      "Subtract: $25 − $18 = $7 per unit."
    ],
    "wrong": {
      "A": "$18 is incremental cost, not contribution.",
      "C": "$25 ignores the incremental cost.",
      "D": "Adding revenue and cost does not measure contribution."
    },
    "alternate": "Compare accepting one extra unit versus doing nothing: $25 comes in, $18 goes out."
  },
  "P2-010": {
    "stem": "Reducing the likelihood or impact of a risk is called?",
    "choices": {
      "A": "Mitigation",
      "B": "Acceptance",
      "C": "Transfer",
      "D": "Avoidance"
    },
    "answer": "A",
    "domain": "Enterprise Risk Management",
    "hints": [
      "Risk responses include avoiding, accepting, transferring and reducing risk.",
      "Reducing probability or severity changes the risk without necessarily eliminating the activity."
    ],
    "plain": "Mitigation reduces the likelihood or impact of a risk.",
    "work": "A plant adds preventive maintenance to reduce the chance of equipment failure and stocks critical spare parts to reduce downtime if failure occurs.",
    "steps": [
      "Identify the risk response's objective: lower probability or impact.",
      "The activity continues but its exposure is reduced.",
      "Classify the response as mitigation."
    ],
    "wrong": {
      "B": "Acceptance retains the risk without further treatment.",
      "C": "Transfer shifts specified consequences to another party.",
      "D": "Avoidance stops the activity that creates the risk."
    },
    "alternate": "A seat belt reduces the impact of a crash; it does not eliminate driving or transfer the crash risk."
  },
  "P2-011": {
    "stem": "Buying insurance to shift specified financial consequences is primarily?",
    "choices": {
      "A": "Avoidance",
      "B": "Transfer",
      "C": "Acceptance",
      "D": "Elimination"
    },
    "answer": "B",
    "domain": "Enterprise Risk Management",
    "hints": [
      "Insurance does not usually stop the insured event from happening.",
      "It shifts specified financial losses to an insurer under the policy terms."
    ],
    "plain": "Risk transfer shifts specified consequences to another party, often through insurance or a contract.",
    "work": "A manufacturer buys property insurance. A fire could still happen, but covered financial losses are shifted to the insurer subject to limits and deductibles.",
    "steps": [
      "Identify what changes: who bears covered losses.",
      "The underlying event can still occur.",
      "Classify the financial shift as risk transfer."
    ],
    "wrong": {
      "A": "Avoidance would stop the risky activity.",
      "C": "Acceptance would retain the exposure rather than insure it.",
      "D": "Insurance does not eliminate the underlying risk."
    },
    "alternate": "Think of paying a premium to have another party bear defined losses."
  },
  "P2-012": {
    "stem": "A risk heat map typically combines?",
    "choices": {
      "A": "Risk owner and control frequency",
      "B": "Risk appetite and budget variance",
      "C": "Likelihood and impact",
      "D": "Historical loss and insurance premium"
    },
    "answer": "C",
    "domain": "Enterprise Risk Management",
    "hints": [
      "Risk prioritization considers how likely an event is and how serious its consequences would be.",
      "A heat map plots two dimensions of exposure."
    ],
    "plain": "A risk heat map combines likelihood and impact to help prioritize risks.",
    "work": "A plant rates equipment failure as likely with high financial impact, and minor office supply loss as likely with low impact. The map helps prioritize the former.",
    "steps": [
      "Estimate the probability or likelihood of each event.",
      "Estimate its potential impact.",
      "Plot both dimensions to compare relative priority."
    ],
    "wrong": {
      "A": "Risk owner and control frequency are useful metadata, not the standard axes.",
      "B": "Appetite and budget variance are not the usual heat-map dimensions.",
      "D": "Historical losses and premiums may inform risk estimates but are not the standard axes."
    },
    "alternate": "Imagine a grid: probability on one axis, severity on the other."
  },
  "P2-005": {
    "stem": "A project requires $100,000 and pays $60,000 at each year-end for two years. At 10%, NPV is closest to?",
    "choices": {
      "A": "$4,132",
      "B": "$8,264",
      "C": "$20,000",
      "D": "$104,132"
    },
    "answer": "A",
    "domain": "Capital Investment Decisions",
    "hints": [
      "NPV compares today's value of future cash inflows with the initial outlay.",
      "Discount each year-end cash flow separately at 10%.",
      "Use $60,000/1.10 + $60,000/1.10², then subtract $100,000."
    ],
    "plain": "The future cash receipts are worth less than their face value today. NPV is the discounted receipts less the initial investment.",
    "work": "A plant spends $100,000 on equipment that saves $60,000 at each of the next two year-ends. At a 10% hurdle, the savings are worth about $104,132 today, adding about $4,132 of value.",
    "steps": [
      "Year 1 PV = $60,000 ÷ 1.10 ≈ $54,545.",
      "Year 2 PV = $60,000 ÷ 1.10² ≈ $49,587.",
      "Total PV ≈ $104,132.",
      "Subtract $100,000 initial cost: NPV ≈ $4,132."
    ],
    "wrong": {
      "B": "$8,264 does not equal the discounted inflows less the investment.",
      "C": "$20,000 is the undiscounted excess of cash receipts over cost.",
      "D": "$104,132 is the present value of inflows before subtracting initial cost."
    },
    "alternate": "Convert both future payments into today's dollars before comparing them with the money spent today."
  },
  "P2-015": {
    "stem": "Initial investment is $150,000 and annual cash inflows are $50,000. Simple payback is?",
    "choices": {
      "A": "2 years",
      "B": "4 years",
      "C": "5 years",
      "D": "3 years"
    },
    "answer": "D",
    "domain": "Capital Investment Decisions",
    "hints": [
      "Simple payback measures time to recover the original cash investment.",
      "With equal annual inflows, divide initial investment by annual cash inflow."
    ],
    "plain": "Simple payback tells you how long it takes to recover the original investment without discounting cash flows.",
    "work": "A $150,000 machine generates $50,000 annual cash savings. After three years the cumulative savings equal its cost.",
    "steps": [
      "Start with the $150,000 investment.",
      "Each year recovers $50,000.",
      "$150,000 ÷ $50,000 = 3 years."
    ],
    "wrong": {
      "A": "Two years recover only $100,000.",
      "B": "Four years recover $200,000, more than needed.",
      "C": "Five years recover $250,000, more than needed."
    },
    "alternate": "Track the unrecovered balance: $150,000 → $100,000 → $50,000 → zero."
  },
  "V3-2-11-013": {
    "stem": "IRR is the discount rate that makes?",
    "choices": {
      "A": "Revenue equal expenses",
      "B": "Accounting income zero",
      "C": "NPV equal to zero",
      "D": "Payback equal to one year"
    },
    "answer": "C",
    "domain": "Capital Investment Decisions",
    "hints": [
      "IRR is a rate, not a dollar amount or a number of years.",
      "It is the discount rate at which discounted cash inflows and outflows balance."
    ],
    "plain": "Internal rate of return is the discount rate that makes a project's net present value zero.",
    "work": "A plant invests $100,000 and receives $110,000 one year later. At 10%, the future receipt is worth $100,000 today, so NPV is zero and IRR is 10%.",
    "steps": [
      "Discount the project cash flows at a trial rate.",
      "Find the rate at which present value of net future cash flows equals the initial outlay.",
      "At that rate NPV is zero."
    ],
    "wrong": {
      "A": "Revenue and expenses measure accounting performance, not discounted cash flows.",
      "B": "Zero accounting income is not the IRR condition.",
      "D": "Payback measures recovery time, not a discount rate."
    },
    "alternate": "IRR is the break-even discount rate in present-value terms."
  },
  "P2-016": {
    "stem": "Which IMA ethical standard requires protecting confidential information unless disclosure is authorized or legally required?",
    "choices": {
      "A": "Confidentiality",
      "B": "Credibility",
      "C": "Competence",
      "D": "Integrity"
    },
    "answer": "A",
    "domain": "Professional Ethics",
    "hints": [
      "IMA ethical standards distinguish protecting information from accurate reporting and professional skill.",
      "The question concerns who may receive sensitive information."
    ],
    "plain": "Confidentiality means protecting sensitive information and disclosing it only when authorized or legally required.",
    "work": "A finance analyst has access to employee salaries and supplier pricing. They do not share these with unauthorized colleagues or use the information for personal gain.",
    "steps": [
      "Identify the ethical issue: sensitive information.",
      "Determine whether disclosure is authorized or legally required.",
      "Protect the information otherwise."
    ],
    "wrong": {
      "B": "Credibility concerns fair and objective communication.",
      "C": "Competence concerns knowledge, skills and professional performance.",
      "D": "Integrity concerns conflicts and ethical conduct; confidentiality directly addresses protection of information."
    },
    "alternate": "Ask whether the recipient is entitled to receive the information, not whether sharing it is convenient."
  },
  "P2-017": {
    "stem": "A manager asks an analyst to omit material unfavorable results from a report to authorized decision-makers. Which IMA ethical standard most directly requires fair and objective reporting?",
    "choices": {
      "A": "Confidentiality",
      "B": "Credibility",
      "C": "Competence",
      "D": "Integrity only when the omission violates a criminal statute"
    },
    "answer": "B",
    "domain": "Professional Ethics",
    "hints": [
      "The issue is whether authorized decision-makers receive a fair, complete picture.",
      "IMA credibility includes objective communication and disclosure of relevant information."
    ],
    "plain": "Credibility requires fair and objective reporting. Omitting material unfavorable results can mislead even when the remaining figures are technically correct.",
    "work": "A plant's monthly report shows favorable purchase prices but intentionally hides material unfavorable scrap costs. Management cannot fairly evaluate performance from that report.",
    "steps": [
      "Identify the omitted information as material.",
      "Recognize that authorized users need it to understand results.",
      "Connect fair and objective disclosure to credibility; other ethical duties may also apply."
    ],
    "wrong": {
      "A": "Confidentiality concerns unauthorized disclosure, not withholding material facts from authorized users.",
      "C": "Competence concerns professional skills and standards, but credibility directly addresses this reporting issue.",
      "D": "Ethical integrity is not limited to criminal conduct; credibility is the most direct standard here."
    },
    "alternate": "A report can be misleading by omission even when every number it contains is correct."
  },
  "P2-018": {
    "stem": "If an ethical conflict cannot be resolved through normal channels, an appropriate next step is generally to?",
    "choices": {
      "A": "Report directly to external media before reviewing organizational policy",
      "B": "Follow the involved supervisor's instructions without documenting the concern",
      "C": "Follow escalation procedures and professional guidance",
      "D": "Consult legal counsel only after disclosing confidential records publicly"
    },
    "answer": "C",
    "domain": "Professional Ethics",
    "hints": [
      "Ethical conflicts should be addressed using established organizational procedures.",
      "If ordinary channels fail, escalation and professional guidance are appropriate; confidentiality still matters."
    ],
    "plain": "When an ethical conflict remains unresolved, follow applicable escalation procedures and seek professional guidance rather than ignoring it or disclosing information indiscriminately.",
    "work": "An analyst is pressured to misstate results. If the normal reporting channel cannot resolve the issue, the analyst uses the appropriate higher-level or ethics channel and seeks guidance as needed.",
    "steps": [
      "Identify that normal resolution channels have failed.",
      "Review applicable escalation policy and professional guidance.",
      "Escalate appropriately while protecting confidential information and considering legal advice when needed."
    ],
    "wrong": {
      "A": "Public disclosure before reviewing policy is not the general next step.",
      "B": "Following improper instructions does not resolve the ethical issue.",
      "D": "Publicly disclosing confidential records before seeking counsel is inappropriate as a general rule."
    },
    "alternate": "Use the established escalation ladder; do not jump from an unresolved internal concern straight to public disclosure."
  }
};
export function teachingFor(q) {
 const t=teachingContent[q?.id];
 if(!t || q.question!==t.stem || Object.keys(t.choices).some(k=>q.choices?.[k]!==t.choices[k]) || (q.answer && q.answer!==t.answer)) return null;
 return t;
}
