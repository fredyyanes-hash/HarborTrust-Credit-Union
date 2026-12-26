/* HarborTrust Comparison Tool - SAMPLE DATA for a class prototype.
   Figures are illustrative, modeled on typical credit-union disclosures. They are not real HarborTrust products, rates or fees.
   Cell format: "text" or ["text", number]. number is used for "best value" (row.best = "low" | "high"). */
window.CMP_DATA = {
  checking:{label:'Checking Account',noun:'checking',cta:['Open an Account','personal-checking.html'],
    rows:[['Minimum Opening Deposit','low'],['Monthly Maintenance Fee','low'],['Minimum Balance','low'],['APY (Annual Percentage Yield)','high'],['ATM / Debit Benefits',0],['Overdraft Options',0],['Additional Account Perks',0]],
    products:[
      {n:'Harbor Checking',pitch:'no monthly maintenance fee and free HarborTrust ATM access',c:[['$25',25],['$0',0],['None',0],['0.00%',0],'Free HarborTrust ATMs; nationwide refunds up to $10/mo','Overdraft transfer from savings; standard overdraft fee applies','Online bill pay and mobile deposit']},
      {n:'Harbor Rewards Checking',pitch:'rewards on everyday debit purchases and a fee that is waived with direct deposit',c:[['$50',50],['$8 (waived with direct deposit)',8],['None',0],['Up to 0.25%',0.25],'Free HarborTrust ATMs; nationwide refunds up to $20/mo','Overdraft transfer from savings; standard overdraft fee applies','Debit rewards points and cell phone protection']},
      {n:'Harbor Premier Checking',pitch:'interest earnings, unlimited ATM refunds, and premium perks for higher balances',c:[['$500',500],['$12 (waived with $5,000 in combined balances)',12],['$5,000',5000],['Up to 1.00%',1],'Free HarborTrust ATMs; unlimited nationwide ATM refunds','Overdraft protection line of credit available','Free checks, travel notifications, and a dedicated advisor']},
      {n:'Harbor Second Chance Checking',pitch:'a simple, low-risk way to rebuild banking history with no overdraft fees',c:[['$25',25],['$10',10],['None',0],['0.00%',0],'Free HarborTrust ATMs; no nationwide refunds','No overdraft fees; transactions are declined if funds are insufficient','Financial coaching and upgrade review after 12 months']}]},
  savings:{label:'Savings Account',noun:'savings',cta:['Open an Account','personal-savings.html'],
    rows:[['Minimum Opening Deposit','low'],['Monthly Maintenance Fee','low'],['Minimum Balance','low'],['APY (Annual Percentage Yield)','high'],['Access & Withdrawals',0],['Rate Type',0],['Additional Account Perks',0]],
    products:[
      {n:'Harbor Savings',pitch:'a low minimum balance and easy automatic saving',c:[['$50',50],['$0',0],['$100',100],['0.50%',0.5],'Online, mobile, ATM and branch access; 6 free withdrawals per month','Variable','Automatic transfers and savings goals']},
      {n:'Harbor Money Market',pitch:'a higher yield with flexible access to your money',c:[['$1,000',1000],['$10 (waived with $2,500 minimum balance)',10],['$2,500',2500],['Up to 2.25%',2.25],'Check-writing and debit access; 6 free withdrawals per month','Variable, tiered by balance','Tiered rates that reward higher balances']},
      {n:'Harbor 12-Month Certificate',pitch:'a guaranteed fixed rate for savers who can set money aside',c:[['$500',500],['$0',0],['$500',500],['4.00%',4],'No withdrawals until maturity; early withdrawal penalty applies','Fixed for the 12-month term','Rate locked in; automatic renewal options']},
      {n:'Harbor Kids Savings',pitch:'a low-cost way to start a savings habit early',c:[['$5',5],['$0',0],['$5',5],['0.50%',0.5],'Online, mobile and branch access; 6 free withdrawals per month','Variable','Deposit rewards and financial literacy tools']}]},
  loan:{label:'Loan',noun:'personal loan',cta:['Apply for a Loan','apply-personal-loan.html'],
    rows:[['APR Range (Fixed)','low'],['Loan Amounts',0],['Loan Terms',0],['Origination Fee','low'],['Prepayment Penalty',0],['Collateral',0],['Typical Funding Time',0]],
    products:[
      {n:'Harbor Personal Loan',pitch:'flexible, unsecured borrowing with no origination fee',c:[['8.99% - 17.99%',8.99],'$1,000 - $35,000','12 - 60 months',['$0',0],'None','Unsecured','As soon as the next business day']},
      {n:'Harbor Debt Consolidation Loan',pitch:'one predictable payment to simplify existing balances',c:[['8.49% - 16.99%',8.49],'$2,500 - $40,000','24 - 72 months',['$0',0],'None','Unsecured','1 - 2 business days; direct payoff to creditors available']},
      {n:'Harbor Share-Secured Loan',pitch:'a low rate while you build or rebuild credit',c:[['3.99% - 5.99%',3.99],'$500 - $25,000','6 - 60 months',['$0',0],'None','Secured by your HarborTrust savings or certificate','Same business day']},
      {n:'Harbor Auto Loan',pitch:'competitive vehicle financing with long repayment options',c:[['5.74% - 9.99%',5.74],'$5,000 - $100,000','36 - 84 months',['$0',0],'None','Secured by the vehicle','At closing']}]},
  credit:{label:'Credit Card',noun:'credit card',cta:['Explore Credit Cards','personal-banking.html'],
    rows:[['Purchase APR (Variable)','low'],['Annual Fee','low'],['Rewards',0],['Intro Offer',0],['Balance Transfer Fee','low'],['Foreign Transaction Fee','low'],['Credit Needed',0]],
    products:[
      {n:'Harbor Cash Back Visa',pitch:'simple, unlimited cash back with no annual fee',c:[['15.99% - 25.99%',15.99],['$0',0],'1.5% cash back on every purchase','$200 bonus after $1,000 in purchases within 3 months',['3%',3],['1%',1],'Good to excellent']},
      {n:'Harbor Rewards Visa Signature',pitch:'bonus points on dining and travel with no foreign transaction fees',c:[['16.99% - 26.99%',16.99],['$49',49],'2x points on dining and travel; 1x on everything else','25,000 bonus points after $3,000 in purchases within 3 months',['3%',3],['0%',0],'Good to excellent']},
      {n:'Harbor Low Rate Visa',pitch:'a lower ongoing APR and an intro offer on balance transfers',c:[['11.99% - 19.99%',11.99],['$0',0],'No rewards program','0% intro APR on balance transfers for 15 months',['3%',3],['1%',1],'Good']},
      {n:'Harbor Secured Visa',pitch:'a way to build or rebuild credit with a refundable deposit',c:[['17.99% (Fixed)',17.99],['$0',0],'No rewards program','$200 minimum refundable security deposit',['3%',3],['1%',1],'Building or rebuilding credit']}]},
  debit:{label:'Debit Card',noun:'debit card',cta:['Open an Account','personal-checking.html'],
    rows:[['Required Account',0],['Daily ATM Withdrawal Limit','high'],['Daily Purchase Limit','high'],['Card Rewards',0],['ATM Fee Refunds',0],['Foreign Transaction Fee','low'],['Replacement Card Fee','low'],['Security Features',0]],
    products:[
      {n:'Harbor Classic Debit',pitch:'everyday purchases and cash access at no extra cost',c:['Harbor Checking',['$500',500],['$2,500',2500],'No rewards program','Up to $10 per month',['1%',1],['$5',5],'EMV chip, contactless, card lock, zero-liability fraud protection']},
      {n:'Harbor Rewards Debit',pitch:'points on everyday purchases and higher limits',c:['Harbor Rewards Checking',['$750',750],['$3,500',3500],'1 point per $2 spent','Up to $20 per month',['1%',1],['$0',0],'EMV chip, contactless, card lock, zero-liability fraud protection']},
      {n:'Harbor Premier Debit',pitch:'the highest limits, unlimited ATM refunds, and no foreign transaction fees',c:['Harbor Premier Checking',['$1,000',1000],['$5,000',5000],'1.5 points per $2 spent','Unlimited',['0%',0],['$0',0],'EMV chip, contactless, card lock, travel notifications, zero-liability fraud protection']}]},
  personal:{label:'Personal Account',noun:'personal account package',cta:['Open an Account','personal-banking.html'],
    rows:[['Included Accounts',0],['Monthly Package Fee','low'],['Minimum Combined Balance','low'],['Fee Waivers',0],['Loan Rate Discount','high'],['Savings Rate Bonus','high'],['Member Perks',0]],
    products:[
      {n:'Harbor Essentials Package',pitch:'everyday banking with no package fee and no minimum balance',c:['Checking + Savings',['$0',0],['None',0],'Monthly maintenance fee on checking',['None',0],['None',0],'Online and mobile banking, bill pay']},
      {n:'Harbor Plus Package',pitch:'rate discounts and extra perks for members who bank with us regularly',c:['Rewards Checking + Savings + Debit Rewards',['$5 (waived with $2,500 combined)',5],['$2,500',2500],'Checking and savings maintenance fees',['0.25% off loan APR',0.25],['+0.10% APY',0.1],'ATM refunds up to $20/mo; 1 free cashier\u2019s check per month']},
      {n:'Harbor Premier Package',pitch:'the best rate discounts and a dedicated advisor for larger relationships',c:['Premier Checking + Money Market + Certificate options',['$15 (waived with $15,000 combined)',15],['$15,000',15000],'All account maintenance and incoming wire fees',['0.50% off loan APR',0.5],['+0.25% APY',0.25],'Unlimited ATM refunds, free checks, dedicated advisor']}]},
  business:{label:'Business Account',noun:'business account',cta:['Open an Account','business-banking.html'],
    rows:[['Minimum Opening Deposit','low'],['Monthly Maintenance Fee','low'],['Minimum Balance','low'],['Monthly Transactions Included','high'],['Free Cash Deposits per Month','high'],['APY (Annual Percentage Yield)','high'],['Additional Business Perks',0]],
    products:[
      {n:'Harbor Business Checking',pitch:'a straightforward account for small businesses with a low opening deposit',href:'business-checking.html',c:[['$100',100],['$10 (waived with $1,500 minimum balance)',10],['$1,500',1500],['200 items',200],['$5,000',5000],['0.00%',0],'Online bill pay, mobile deposit, and ACH payments']},
      {n:'Harbor Business Plus Checking',pitch:'higher transaction and cash limits for growing businesses',href:'business-checking.html',c:[['$250',250],['$25 (waived with $10,000 combined balances)',25],['$10,000',10000],['500 items',500],['$25,000',25000],['Up to 0.30%',0.3],'2 free wires per month, remote deposit capture, payroll integrations']},
      {n:'Harbor Business Savings',pitch:'a place to earn dividends on cash reserves',href:'business-savings.html',c:[['$100',100],['$5 (waived with $500 minimum balance)',5],['$500',500],['Up to 6 withdrawals',6],['Not applicable',null],['Up to 1.25%',1.25],'Automatic sweep from Business Checking']},
      {n:'Harbor Nonprofit Checking',pitch:'no monthly fee and supportive limits for community organizations',href:'business-checking.html',c:[['$50',50],['$0',0],['None',0],['250 items',250],['$10,000',10000],['0.00%',0],'Free online banking and deposit supplies']}]},
  student:{label:'Student Loan',noun:'student loan',cta:['Apply for a Student Loan','apply-student-loan.html'],
    rows:[['APR Range (Fixed)','low'],['Loan Amounts',0],['Repayment Options',0],['Repayment Term',0],['Origination Fee','low'],['Cosigner',0],['Grace Period',0],['Prepayment Penalty',0]],
    products:[
      {n:'Harbor Undergraduate Loan',pitch:'flexible in-school payment choices and no fees',c:[['5.49% - 12.99%',5.49],'$1,000 up to the school-certified cost of attendance','In school: full deferment, interest-only, or fixed $25 payments','10 - 15 years',['$0',0],'Recommended','6 months after leaving school','None']},
      {n:'Harbor Graduate Loan',pitch:'higher borrowing limits and longer terms for graduate study',c:[['5.99% - 13.49%',5.99],'$1,000 up to the school-certified cost of attendance','In school: full deferment or interest-only payments','10 - 20 years',['$0',0],'Optional','6 months after leaving school','None']},
      {n:'Harbor Parent Loan',pitch:'a way for parents to help pay for a student\u2019s education',c:[['6.24% - 12.49%',6.24],'$1,000 up to the school-certified cost of attendance','Full deferment, interest-only, or immediate repayment','10 - 15 years',['$0',0],'Optional','Flexible; deferral until after graduation available','None']},
      {n:'Harbor Student Loan Refinance',pitch:'the chance to lower your rate by refinancing existing student loans',c:[['4.99% - 11.99%',4.99],'$10,000 - $150,000','Immediate repayment','5 - 20 years',['$0',0],'Optional','Not applicable','None']}]}
};
window.CMP_ORDER=['checking','savings','loan','credit','debit','personal','business','student'];
window.CMP_NOTE={
  checking:'APY = Annual Percentage Yield. Rates on interest-bearing accounts are variable and may change after account opening.',
  savings:'APY = Annual Percentage Yield. Rates are variable except on certificates; fees may reduce earnings. Early withdrawal penalties apply to certificates.',
  loan:'APR = Annual Percentage Rate. Actual rate, amount and term depend on creditworthiness and are subject to approval.',
  credit:'APR is variable and based on creditworthiness. Subject to credit approval.',
  debit:'Limits may be adjusted for security or at the member\u2019s request. A qualifying HarborTrust checking account is required.',
  personal:'Package benefits require the listed accounts and balances. Rate discounts apply to new loans and are subject to approval.',
  business:'Business accounts require documentation of the business and are subject to approval. Other fees may apply.',
  student:'Private student loans are not federal loans and do not carry federal repayment protections. Rates depend on creditworthiness and are subject to approval.'
};
