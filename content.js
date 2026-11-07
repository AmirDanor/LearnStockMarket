/* =========================================================
   Content for "Stock Market 0→100" — bilingual [he, en]
   ========================================================= */
const Q = (q, o, c, e) => ({ q, o, c, e });

const CHAPTERS = [
/* ---------------------------------------------------- 1 */
{
  id: 1, icon: '🌍',
  title: [`מהו שוק ההון?`, `What Is the Capital Market?`],
  sub: [`הרעיון הגדול, ולמה בכלל להשקיע`, `The big idea, and why invest at all`],
  mins: 6,
  body: [`
<h3>הרעיון בשתי שורות</h3>
<p><b>שוק ההון</b> הוא המקום שבו חברות וממשלות <b>מגייסות כסף</b> מהציבור, ומשקיעים <b>מקבלים תמורה</b> על כך: חלק מהרווחים של העסק (<b>מניות</b>) או ריבית על הלוואה (<b>אג"ח</b>).</p>
<div class="grid g3">
  <div class="card"><div class="ico">🏭</div><h4>חברה צריכה כסף</h4><p>כדי לבנות מפעל, לפתח מוצר או לגדול, היא מוכרת לציבור חלקים קטנים מעצמה.</p></div>
  <div class="card"><div class="ico">🧑‍💼</div><h4>משקיע קונה חלק</h4><p>הוא הופך לבעלים (קטן) בחברה, ומרוויח אם היא צומחת ומרוויחה.</p></div>
  <div class="card"><div class="ico">🔁</div><h4>אפשר למכור בכל רגע</h4><p>הבורסה מאפשרת לקנות ולמכור את החלקים האלה מהר, בין אנשים.</p></div>
</div>
<h3>שוק ראשוני ושוק שני</h3>
<ul>
<li><b>שוק ראשוני:</b> חברה מנפיקה מניות חדשות ומקבלת את הכסף (למשל הנפקה ראשונה לציבור – IPO).</li>
<li><b>שוק שני:</b> משקיעים קונים ומוכרים זה לזה מניות קיימות. זה מה שרואים בחדשות מדי יום, והכסף עובר בין משקיעים, לא לחברה.</li>
</ul>
<h3>למה להשקיע ולא להשאיר בבנק?</h3>
<p><b>אינפלציה</b> שוחקת את כוח הקנייה של כסף שעומד. בקצב אינפלציה של 3% בשנה, 100,000 ₪ יקנו בעוד 10 שנים רק כמו ~74,000 ₪ של היום. כסף שמושקע היטב יכול לצמוח מהר יותר מהאינפלציה.</p>
<div class="callout info"><b>לתשומת לב:</b> לאורך עשרות שנים, מדד S&amp;P 500 האמריקאי הניב בממוצע כ-10% בשנה (נומינלי), אבל <b>עם ירידות חדות בדרך</b>. תשואות עבר אינן מבטיחות תשואות עתיד.</div>
<h3>מי משחק בשוק?</h3>
<p>משקיעים פרטיים (כמוני וכמוך), קרנות פנסיה וקרנות נאמנות, בנקים, קרנות גידור, וחברות. הגדולים ("המוסדיים") מזיזים את השוק, אבל גם משקיע קטן יכול להצליח – בעיקר בעזרת סבלנות ופיזור.</p>
<div class="takeaway"><b>בשורה התחתונה:</b> שוק ההון מחבר בין מי שיש לו כסף למי שצריך כסף. השקעה היא דרך לתת לכסף שלך לעבוד, תמורת סיכון.</div>
`, `
<h3>The idea in two lines</h3>
<p>The <b>capital market</b> is where companies and governments <b>raise money</b> from the public, and investors <b>get something in return</b>: a share of the business's profits (<b>stocks</b>) or interest on a loan (<b>bonds</b>).</p>
<div class="grid g3">
  <div class="card"><div class="ico">🏭</div><h4>A company needs cash</h4><p>To build a factory, develop a product or expand, it sells small slices of itself to the public.</p></div>
  <div class="card"><div class="ico">🧑‍💼</div><h4>An investor buys a slice</h4><p>They become a (small) owner, and gain if the company grows and earns money.</p></div>
  <div class="card"><div class="ico">🔁</div><h4>Sell anytime</h4><p>The exchange lets people buy and sell those slices quickly, to each other.</p></div>
</div>
<h3>Primary vs. secondary market</h3>
<ul>
<li><b>Primary market:</b> a company issues new shares and receives the money (e.g. an Initial Public Offering – IPO).</li>
<li><b>Secondary market:</b> investors trade existing shares with each other. This is what you see in the news daily; money moves between investors, not to the company.</li>
</ul>
<h3>Why invest instead of keeping cash in the bank?</h3>
<p><b>Inflation</b> erodes the purchasing power of idle money. At 3% annual inflation, $100,000 will only buy what ~$74,000 buys today in 10 years. Well-invested money can grow faster than inflation.</p>
<div class="callout info"><b>Note:</b> Over several decades the US S&amp;P 500 index returned roughly 10% a year on average (nominal), but <b>with sharp drops along the way</b>. Past performance does not guarantee future results.</div>
<h3>Who plays in the market?</h3>
<p>Individual investors (you and me), pension funds and mutual funds, banks, hedge funds, and corporations. The big "institutions" move the market, but a small investor can succeed too, mainly through patience and diversification.</p>
<div class="takeaway"><b>Bottom line:</b> the capital market connects those who have money with those who need money. Investing lets your money work for you, in exchange for taking risk.</div>
`],
  quiz: [
    Q([`מה קורה בשוק השני?`, `What happens in the secondary market?`],
      [[`החברה מקבלת כסף ממכירת מניות חדשות`, `The company receives money from new shares`], [`משקיעים קונים ומוכרים זה לזה מניות קיימות`, `Investors trade existing shares with each other`], [`הממשלה מדפיסה כסף`, `The government prints money`]], 1,
      [`בשוק השני הכסף עובר בין משקיעים. הנפקה חדשה היא שוק ראשוני.`, `In the secondary market money moves between investors. A new issue is the primary market.`]),
    Q([`מדוע כסף שעומד בחשבון לאורך שנים "מפסיד"?`, `Why does idle cash lose value over the years?`],
      [[`בגלל אינפלציה שמורידה את כוח הקנייה`, `Because inflation reduces purchasing power`], [`כי הבנק גובה עליו מס מיוחד`, `Because the bank taxes it specially`], [`הוא לא מפסיד, זו אשליה`, `It doesn't, that's an illusion`]], 0,
      [`מחירים עולים, ולכן אותו סכום קונה פחות.`, `Prices rise, so the same amount buys less.`]),
    Q([`נכון או לא: תשואות העבר מבטיחות תשואות עתיד.`, `True or false: Past returns guarantee future returns.`],
      [[`נכון`, `True`], [`לא נכון`, `False`]], 1,
      [`אין שום הבטחה. העבר הוא רק רמז, לא ערובה.`, `There is no guarantee. The past is a hint, not a promise.`]),
  ]
},
/* ---------------------------------------------------- 2 */
{
  id: 2, icon: '🧱',
  title: [`מושגי יסוד`, `Core Concepts`],
  sub: [`המילים שחייבים להכיר לפני שמתחילים`, `The words you must know before starting`],
  mins: 7,
  body: [`
<p>אל תילחצו מהז'רגון. עם 10 מושגים תבינו 90% ממה שאומרים בחדשות הכלכליות.</p>
<div class="grid g2">
  <div class="card"><h4>📄 מניה (Stock / Share)</h4><p>יחידת בעלות קטנה בחברה. מחזיקי מניות זכאים לחלק מהרווחים ולהצביע באסיפה (בדרך כלל).</p></div>
  <div class="card"><h4>🏛️ בורסה (Exchange)</h4><p>"השוק" שבו נסחרות המניות. בישראל: <b>בורסה לניירות ערך בתל אביב (TASE)</b>. בארה"ב: NYSE ו-NASDAQ.</p></div>
  <div class="card"><h4>🧾 ברוקר / בנק</h4><p>הגוף המורשה שדרכו אתם קונים ומוכרים. אי אפשר לקנות מניה ישירות מהבורסה כאדם פרטי.</p></div>
  <div class="card"><h4>🏷️ סימול (Ticker)</h4><p>קוד קצר לכל נייר: AAPL = אפל, MSFT = מיקרוסופט. בישראל יש גם מספר נייר.</p></div>
  <div class="card"><h4>💰 דיבידנד</h4><p>חלק מהרווח שחברה מחלקת לבעלי המניות במזומן, בדרך כלל כל רבעון.</p></div>
  <div class="card"><h4>📈 תשואה (Return)</h4><p>כמה הרווחת באחוזים. קנית ב-100, שווה 110 ← תשואה של 10%.</p></div>
  <div class="card"><h4>🌊 תנודתיות (Volatility)</h4><p>כמה המחיר "קופץ" למעלה ולמטה. תנודתיות גבוהה = סיכון גבוה יותר.</p></div>
  <div class="card"><h4>💧 נזילות (Liquidity)</h4><p>כמה קל למכור מהר במחיר הוגן. מניה גדולה = נזילה. מניה זעירה = קשה למכור.</p></div>
  <div class="card"><h4>🏢 שווי שוק (Market Cap)</h4><p>מחיר מניה × מספר המניות. מה "שווה" החברה כולה בשוק.</p></div>
  <div class="card"><h4>📊 מדד (Index)</h4><p>סל של מניות שמודד שוק שלם: S&amp;P 500 (500 חברות גדולות בארה"ב), ת"א-125, NASDAQ-100.</p></div>
</div>
<h3>שוק שורי ושוק דובי</h3>
<div class="grid g2">
  <div class="card good"><h4>🐂 שוק שורי (Bull)</h4><p>מגמת עלייה ממושכת, אופטימיות. מקובל לומר ששוק הוא "שורי" כשהוא עולה 20%+ מהשפל.</p></div>
  <div class="card bad"><h4>🐻 שוק דובי (Bear)</h4><p>ירידה של 20%+ מהשיא, פסימיות. הם חלק רגיל מהמחזור, ואחריהם תמיד (עד היום) הגיעה התאוששות.</p></div>
</div>
<h3>מניה מול חברה</h3>
<p>מניה היא לא "כרטיס הגרלה". מאחוריה עסק אמיתי עם הכנסות, עובדים ורווחים. המחיר בטווח הקצר משקף רגשות, ובטווח הארוך – את <b>הרווחים של העסק</b>.</p>
<div class="takeaway"><b>בשורה התחתונה:</b> מניה = בעלות בעסק, בורסה = השוק, ברוקר = השער, מדד = תמונה של שוק שלם.</div>
`, `
<p>Don't be scared of jargon. With 10 terms you'll understand 90% of financial news.</p>
<div class="grid g2">
  <div class="card"><h4>📄 Stock / Share</h4><p>A small unit of ownership in a company. Shareholders are entitled to a part of profits and usually to vote.</p></div>
  <div class="card"><h4>🏛️ Exchange</h4><p>The "marketplace" where stocks trade. In Israel: the <b>Tel Aviv Stock Exchange (TASE)</b>. In the US: NYSE and NASDAQ.</p></div>
  <div class="card"><h4>🧾 Broker / Bank</h4><p>The licensed entity through which you buy and sell. Individuals can't buy directly from an exchange.</p></div>
  <div class="card"><h4>🏷️ Ticker</h4><p>A short code for each security: AAPL = Apple, MSFT = Microsoft.</p></div>
  <div class="card"><h4>💰 Dividend</h4><p>Part of profit a company pays to shareholders in cash, usually every quarter.</p></div>
  <div class="card"><h4>📈 Return</h4><p>How much you gained in percent. Bought at 100, now worth 110 → 10% return.</p></div>
  <div class="card"><h4>🌊 Volatility</h4><p>How much the price jumps up and down. Higher volatility = higher risk.</p></div>
  <div class="card"><h4>💧 Liquidity</h4><p>How easily you can sell quickly at a fair price. Large stock = liquid. Tiny stock = hard to sell.</p></div>
  <div class="card"><h4>🏢 Market Cap</h4><p>Share price × number of shares. What the whole company is "worth" in the market.</p></div>
  <div class="card"><h4>📊 Index</h4><p>A basket of stocks measuring a whole market: S&amp;P 500 (500 large US companies), TA-125, NASDAQ-100.</p></div>
</div>
<h3>Bull and bear markets</h3>
<div class="grid g2">
  <div class="card good"><h4>🐂 Bull market</h4><p>A prolonged uptrend with optimism. Commonly, a bull market is defined as a 20%+ rise from the low.</p></div>
  <div class="card bad"><h4>🐻 Bear market</h4><p>A 20%+ fall from the peak, with pessimism. A normal part of the cycle, and so far always followed by recovery.</p></div>
</div>
<h3>Stock vs. company</h3>
<p>A stock is not a lottery ticket. Behind it is a real business with revenue, employees and profits. In the short run the price reflects emotion; in the long run, it follows <b>the business's earnings</b>.</p>
<div class="takeaway"><b>Bottom line:</b> stock = ownership of a business, exchange = the market, broker = the gateway, index = a snapshot of a whole market.</div>
`],
  quiz: [
    Q([`מהו שווי שוק של חברה?`, `What is a company's market cap?`],
      [[`הרווח השנתי שלה`, `Its annual profit`], [`מחיר המניה × מספר המניות`, `Share price × number of shares`], [`סכום החובות שלה`, `The sum of its debts`]], 1,
      [`שווי שוק = מחיר × כמות מניות.`, `Market cap = price × share count.`]),
    Q([`"שוק דובי" פירושו…`, `A "bear market" means…`],
      [[`ירידה של כ-20% ויותר מהשיא`, `A drop of ~20%+ from the peak`], [`עלייה מהירה`, `A rapid rise`], [`שוק סגור בחגים`, `A market closed for holidays`]], 0,
      [`דוב תוקף מלמעלה למטה – ירידות.`, `A bear swipes downward – declines.`]),
    Q([`מה זה מדד S&P 500?`, `What is the S&P 500?`],
      [[`חברה אחת גדולה`, `One big company`], [`סל של 500 חברות גדולות בארה"ב`, `A basket of 500 large US companies`], [`ברוקר אמריקאי`, `An American broker`]], 1,
      [`מדד = סל שמייצג שוק שלם.`, `An index = a basket representing a whole market.`]),
    Q([`נזילות גבוהה אומרת ש…`, `High liquidity means…`],
      [[`קל למכור מהר במחיר הוגן`, `It's easy to sell fast at a fair price`], [`המניה תמיד עולה`, `The stock always rises`], [`אין סיכון`, `There is no risk`]], 0,
      [`נזילות = קלות המימוש.`, `Liquidity = ease of cashing out.`]),
  ]
},
/* ---------------------------------------------------- 3 */
{
  id: 3, icon: '🧺',
  title: [`סוגי השקעות`, `Types of Investments`],
  sub: [`מניות, אג"ח, קרנות סל ועוד – מה ההבדל?`, `Stocks, bonds, ETFs and more – what's the difference?`],
  mins: 8,
  body: [`
<p>כל השקעה נמצאת איפשהו על ציר <b>סיכון ↔ תשואה פוטנציאלית</b>. אין "חינם": יותר תשואה אפשרית = יותר סיכון.</p>
<div class="tablewrap"><table>
<thead><tr><th>סוג</th><th>מה זה?</th><th>סיכון</th><th>פוטנציאל</th></tr></thead>
<tbody>
<tr><td>💵 פיקדון / מק"מ</td><td>הלוואה לבנק / למדינה לתקופה קצרה</td><td><span class="pill low">נמוך</span></td><td>נמוך</td></tr>
<tr><td>📜 אג"ח</td><td>הלוואה לממשלה/חברה בריבית קבועה</td><td><span class="pill mid">נמוך-בינוני</span></td><td>בינוני-נמוך</td></tr>
<tr><td>📈 מניות</td><td>בעלות בחברה</td><td><span class="pill high">גבוה</span></td><td>גבוה</td></tr>
<tr><td>🧺 קרן סל (ETF)</td><td>סל מניות/אג"ח שנסחר כמו מניה</td><td><span class="pill mid">תלוי בסל</span></td><td>תלוי בסל</td></tr>
<tr><td>🤝 קרן נאמנות</td><td>קרן מנוהלת ע"י גוף מקצועי</td><td><span class="pill mid">תלוי</span></td><td>תלוי, בניכוי דמי ניהול</td></tr>
<tr><td>🏢 REIT / נדל"ן</td><td>הכנסה משכירות, גם דרך מניות</td><td><span class="pill mid">בינוני</span></td><td>בינוני</td></tr>
<tr><td>🥇 סחורות (זהב, נפט)</td><td>נכסים פיזיים</td><td><span class="pill high">בינוני-גבוה</span></td><td>משתנה</td></tr>
<tr><td>🪙 קריפטו</td><td>נכס דיגיטלי ספקולטיבי</td><td><span class="pill vhigh">גבוה מאוד</span></td><td>גבוה מאוד (ושוב – גם הפסד מוחלט)</td></tr>
</tbody></table></div>
<h3>מניות</h3>
<p>רווח משני מקורות: <b>עליית מחיר</b> ו<b>דיבידנדים</b>. לאורך זמן היו נכס עם התשואה הגבוהה ביותר מבין הנכסים הנזילים, אבל עם ירידות חדות.</p>
<h3>אג"ח (איגרות חוב)</h3>
<p>אתם מלווים כסף ומקבלים ריבית (<b>קופון</b>) ואת הקרן בסוף התקופה. סיכון: החברה לא תחזיר (<b>סיכון אשראי</b>), או שהריבית בשוק תעלה והמחיר ירד. אג"ח ממשלתי בטוח יחסית; אג"ח של חברות מסוכן יותר ומשלם יותר.</p>
<h3>קרן סל (ETF) – החבר הכי טוב של מתחילים</h3>
<p>קניה אחת = חשיפה לעשרות/מאות/אלפי חברות. עלות נמוכה, פיזור מיידי, נסחרת כמו מניה. למשל קרן שעוקבת אחרי S&amp;P 500 או מדד ת"א-125.</p>
<div class="callout tip"><b>טיפ:</b> מחקרים רבים מראים שרוב מנהלי ההשקעות הפעילים <b>לא מנצחים</b> את המדד לאורך שנים אחרי עלויות. לכן השקעה פסיבית במדדים היא בחירה מצוינת למתחילים.</div>
<h3>קרן נאמנות מול ETF</h3>
<ul>
<li><b>ETF:</b> בדרך כלל פסיבי, זול, נסחר כל היום.</li>
<li><b>קרן נאמנות:</b> לרוב מנוהלת פעיל, דמי ניהול גבוהים יותר, נקנית פעם ביום.</li>
</ul>
<div class="callout warn"><b>זהירות:</b> קריפטו, אופציות, חוזים עתידיים ומינוף הם כלים למנוסים. הם לא מקום להתחיל.</div>
<div class="takeaway"><b>בשורה התחתונה:</b> למתחילים: ETF רחב על מדדים (מניות) + קצת אג"ח + כרית מזומן. פשוט, זול ומפוזר.</div>
`, `
<p>Every investment sits somewhere on the <b>risk ↔ potential return</b> spectrum. There's no free lunch: more potential return = more risk.</p>
<div class="tablewrap"><table>
<thead><tr><th>Type</th><th>What is it?</th><th>Risk</th><th>Potential</th></tr></thead>
<tbody>
<tr><td>💵 Savings / T-bills</td><td>A short-term loan to a bank / government</td><td><span class="pill low">Low</span></td><td>Low</td></tr>
<tr><td>📜 Bonds</td><td>A loan to a government/company at fixed interest</td><td><span class="pill mid">Low-medium</span></td><td>Low-medium</td></tr>
<tr><td>📈 Stocks</td><td>Ownership in a company</td><td><span class="pill high">High</span></td><td>High</td></tr>
<tr><td>🧺 ETF</td><td>A basket of stocks/bonds traded like a stock</td><td><span class="pill mid">Depends</span></td><td>Depends on basket</td></tr>
<tr><td>🤝 Mutual fund</td><td>A fund run by professionals</td><td><span class="pill mid">Depends</span></td><td>Depends, minus fees</td></tr>
<tr><td>🏢 REIT / Real estate</td><td>Rental income, also through stocks</td><td><span class="pill mid">Medium</span></td><td>Medium</td></tr>
<tr><td>🥇 Commodities (gold, oil)</td><td>Physical assets</td><td><span class="pill high">Medium-high</span></td><td>Varies</td></tr>
<tr><td>🪙 Crypto</td><td>Speculative digital asset</td><td><span class="pill vhigh">Very high</span></td><td>Very high (and total loss possible)</td></tr>
</tbody></table></div>
<h3>Stocks</h3>
<p>Profit from two sources: <b>price appreciation</b> and <b>dividends</b>. Over long periods they've had the highest return among liquid assets, but with sharp drops.</p>
<h3>Bonds</h3>
<p>You lend money and receive interest (the <b>coupon</b>) plus your principal back at maturity. Risks: the issuer defaults (<b>credit risk</b>), or market rates rise and the bond's price falls. Government bonds are relatively safe; corporate bonds are riskier and pay more.</p>
<h3>ETF – a beginner's best friend</h3>
<p>One purchase = exposure to dozens/hundreds/thousands of companies. Low cost, instant diversification, trades like a stock. For example a fund tracking the S&amp;P 500 or the TA-125.</p>
<div class="callout tip"><b>Tip:</b> Many studies show most active fund managers <b>fail to beat the index</b> over years after fees. That's why passive index investing is a great choice for beginners.</div>
<h3>Mutual fund vs. ETF</h3>
<ul>
<li><b>ETF:</b> usually passive, cheap, trades all day.</li>
<li><b>Mutual fund:</b> usually actively managed, higher fees, priced once a day.</li>
</ul>
<div class="callout warn"><b>Careful:</b> crypto, options, futures and leverage are tools for experienced people. Not a place to start.</div>
<div class="takeaway"><b>Bottom line:</b> for beginners: a broad index ETF (stocks) + some bonds + a cash cushion. Simple, cheap and diversified.</div>
`],
  quiz: [
    Q([`איזה נכס מספק "הלוואה בריבית קבועה"?`, `Which asset is a "loan at fixed interest"?`],
      [[`מניה`, `Stock`], [`אג"ח`, `Bond`], [`זהב`, `Gold`]], 1, [`אג"ח הוא הלוואה שמחזירים עם ריבית (קופון).`, `A bond is a loan repaid with interest (coupon).`]),
    Q([`מה היתרון המרכזי של קרן סל (ETF) למתחיל?`, `What is the main advantage of an ETF for a beginner?`],
      [[`הבטחת רווח`, `A guaranteed profit`], [`פיזור מיידי בעלות נמוכה`, `Instant diversification at low cost`], [`אין בה סיכון`, `It has no risk`]], 1, [`ETF נותן פיזור וזול, אבל עדיין יש סיכון שוק.`, `An ETF gives diversification cheaply, but market risk remains.`]),
    Q([`איזו השקעה נחשבת הסיכונית ביותר?`, `Which investment is the riskiest?`],
      [[`פיקדון בנקאי`, `Bank deposit`], [`אג"ח ממשלתי`, `Government bond`], [`קריפטו ספקולטיבי`, `Speculative crypto`]], 2, [`קריפטו תנודתי מאוד ועלול ללכת לאפס.`, `Crypto is extremely volatile and can go to zero.`]),
    Q([`נכון או לא: אפשר להרוויח ממניה גם בלי שהמחיר עלה.`, `True or false: You can profit from a stock even if its price didn't rise.`],
      [[`נכון (דיבידנד)`, `True (dividends)`], [`לא נכון`, `False`]], 0, [`דיבידנדים הם הכנסה נוספת מעבר לעליית המחיר.`, `Dividends are income beyond price appreciation.`]),
  ]
},
/* ---------------------------------------------------- 4 */
{
  id: 4, icon: '⚙️',
  title: [`איך מסחר עובד בפועל`, `How Trading Actually Works`],
  sub: [`מחיר, פקודות, מרווחים ושעות מסחר`, `Price, orders, spreads and trading hours`],
  mins: 7,
  body: [`
<h3>איך נקבע מחיר?</h3>
<p>פשוט <b>היצע וביקוש</b>. אם יותר אנשים רוצים לקנות ממה שרוצים למכור – המחיר עולה. ולהפך. אין "מחיר אמיתי" – רק המחיר שבו קונה ומוכר הסכימו.</p>
<h3>ספר פקודות: Bid ו-Ask</h3>
<ul>
<li><b>Bid:</b> המחיר הגבוה ביותר שקונים מוכנים לשלם.</li>
<li><b>Ask:</b> המחיר הנמוך ביותר שמוכרים מוכנים לקבל.</li>
<li><b>Spread (מרווח):</b> ההפרש ביניהם – עלות סמויה. במניות נזילות הוא זעיר, במניות קטנות גדול.</li>
</ul>
<div class="widget" data-w="orderbook"></div>
<h3>סוגי פקודות – חשוב מאוד</h3>
<div class="grid g3">
  <div class="card"><h4>⚡ Market</h4><p>קנה/מכור <b>עכשיו</b> במחיר השוק. מהיר, אבל אין שליטה במחיר – מסוכן בנייר לא נזיל.</p></div>
  <div class="card"><h4>🎯 Limit</h4><p>קנה/מכור <b>רק במחיר שלי או טוב יותר</b>. שליטה מלאה, אבל אולי לא תתבצע.</p></div>
  <div class="card"><h4>🛑 Stop</h4><p>מופעלת כשהמחיר מגיע לרמה מסוימת, למשל למכור אם יורד ל-90, כדי להגביל הפסד.</p></div>
</div>
<div class="callout tip"><b>טיפ:</b> מתחילים – השתמשו ב-<b>Limit</b> כדי לא להיות מופתעים במחיר.</div>
<h3>עוד מושגים שתראו על המסך</h3>
<ul>
<li><b>נפח מסחר (Volume):</b> כמה מניות עברו ידיים. נפח גבוה = עניין.</li>
<li><b>מחיר פתיחה / סגירה / גבוה / נמוך:</b> ארבעת הנתונים של כל יום.</li>
<li><b>עמלה:</b> מה שהברוקר גובה. בדקו – הן יכולות לאכול תשואה, בעיקר בסכומים קטנים.</li>
<li><b>סליקה:</b> אחרי הקנייה, העברת הבעלות לוקחת יום-יומיים (בארה"ב T+1).</li>
</ul>
<h3>שעות מסחר</h3>
<p>כל בורסה והשעות שלה. הבורסה האמריקאית פעילה 9:30–16:00 שעון ניו יורק (ובישראל – בערב ולפנות ערב). בישראל יש אזור זמן שונה, ובדקו את לוח המסחר הנוכחי של הבורסה בתל אביב באתר הבורסה.</p>
<div class="takeaway"><b>בשורה התחתונה:</b> השתמשו בפקודות Limit, בדקו עמלות ומרווחים, ואל תמהרו.</div>
`, `
<h3>How is price set?</h3>
<p>Simply <b>supply and demand</b>. If more people want to buy than sell, the price rises, and vice versa. There is no "true price", only the price at which a buyer and seller agreed.</p>
<h3>The order book: Bid and Ask</h3>
<ul>
<li><b>Bid:</b> the highest price buyers are willing to pay.</li>
<li><b>Ask:</b> the lowest price sellers are willing to accept.</li>
<li><b>Spread:</b> the gap between them – a hidden cost. Tiny in liquid stocks, large in small ones.</li>
</ul>
<div class="widget" data-w="orderbook"></div>
<h3>Order types – very important</h3>
<div class="grid g3">
  <div class="card"><h4>⚡ Market</h4><p>Buy/sell <b>now</b> at the market price. Fast, but no price control – risky in illiquid securities.</p></div>
  <div class="card"><h4>🎯 Limit</h4><p>Buy/sell <b>only at my price or better</b>. Full control, but it may not execute.</p></div>
  <div class="card"><h4>🛑 Stop</h4><p>Triggers when price hits a level, e.g. sell if it falls to 90, to cap losses.</p></div>
</div>
<div class="callout tip"><b>Tip:</b> beginners – use <b>Limit</b> orders to avoid price surprises.</div>
<h3>Other things you'll see on screen</h3>
<ul>
<li><b>Volume:</b> how many shares changed hands. High volume = interest.</li>
<li><b>Open / Close / High / Low:</b> the four data points of each day.</li>
<li><b>Commission:</b> what the broker charges. Check it – fees can eat returns, especially on small amounts.</li>
<li><b>Settlement:</b> after a buy, ownership transfer takes a day or two (US: T+1).</li>
</ul>
<h3>Trading hours</h3>
<p>Each exchange has its own hours. The US market runs 9:30–16:00 New York time (afternoon/evening in Israel). Check the current trading calendar on the Tel Aviv exchange's website.</p>
<div class="takeaway"><b>Bottom line:</b> use Limit orders, check fees and spreads, and don't rush.</div>
`],
  quiz: [
    Q([`מהו ה-Spread?`, `What is the spread?`],
      [[`ההפרש בין מחיר הקנייה (Bid) למחיר המכירה (Ask)`, `The gap between Bid and Ask`], [`הדיבידנד השנתי`, `The annual dividend`], [`עמלת הברוקר`, `The broker fee`]], 0, [`המרווח הוא עלות סמויה בכל עסקה.`, `The spread is a hidden cost of each trade.`]),
    Q([`איזו פקודה מבטיחה שלא תשלמו יותר ממחיר שקבעתם?`, `Which order ensures you won't pay more than your set price?`],
      [[`Market`, `Market`], [`Limit`, `Limit`], [`אף אחת`, `None`]], 1, [`ב-Limit אתם קובעים תקרת מחיר לקנייה.`, `With Limit you set a price cap for buying.`]),
    Q([`מה קובע את מחיר המניה?`, `What determines a stock's price?`],
      [[`היצע וביקוש`, `Supply and demand`], [`החלטת הבורסה`, `The exchange's decision`], [`הברוקר שלכם`, `Your broker`]], 0, [`המחיר הוא נקודת המפגש בין קונים למוכרים.`, `Price is where buyers and sellers meet.`]),
  ]
},
/* ---------------------------------------------------- 5 */
{
  id: 5, icon: '🔍',
  title: [`איך מנתחים מניה`, `How to Analyze a Stock`],
  sub: [`ניתוח פונדמנטלי: האם החברה טובה והמחיר סביר?`, `Fundamental analysis: is the company good and the price fair?`],
  mins: 9,
  body: [`
<p>השאלה: <b>האם אני קונה עסק טוב במחיר הוגן?</b> ניתוח פונדמנטלי בודק את העסק עצמו.</p>
<h3>המדדים החשובים</h3>
<div class="tablewrap"><table>
<thead><tr><th>מדד</th><th>מה הוא אומר</th><th>כלל אצבע</th></tr></thead><tbody>
<tr><td><b>EPS</b> – רווח למניה</td><td>רווח נקי ÷ מספר מניות</td><td>רצוי שיעלה משנה לשנה</td></tr>
<tr><td><b>P/E</b> – מכפיל רווח</td><td>מחיר ÷ EPS. כמה משלמים על ₪1 רווח</td><td>השוו לענף ולהיסטוריה; גבוה = ציפיות גבוהות</td></tr>
<tr><td><b>P/S</b> – מכפיל מכירות</td><td>שווי שוק ÷ הכנסות</td><td>שימושי לחברות שעוד לא רווחיות</td></tr>
<tr><td><b>ROE</b> – תשואה על ההון</td><td>רווח ÷ הון עצמי</td><td>גבוה ויציב (למשל 15%+) – סימן טוב</td></tr>
<tr><td><b>חוב / הון</b></td><td>כמה החברה ממונפת</td><td>חוב גבוה = סיכון בימים רעים</td></tr>
<tr><td><b>שולי רווח</b></td><td>רווח ÷ הכנסות</td><td>יציב או גדל</td></tr>
<tr><td><b>תזרים חופשי (FCF)</b></td><td>מזומן אמיתי שנשאר אחרי השקעות</td><td>חיובי וגדל</td></tr>
<tr><td><b>תשואת דיבידנד</b></td><td>דיבידנד שנתי ÷ מחיר</td><td>גבוה מאוד = לפעמים אזהרה</td></tr>
</tbody></table></div>
<div class="widget" data-w="pe"></div>
<h3>"חפיר" כלכלי (Moat)</h3>
<p>האם לחברה יתרון שקשה להעתיק? מותג חזק, מונופול טבעי, עלות מעבר גבוהה ללקוח, יתרון בעלות. חברות עם חפיר שומרות על רווחים לאורך שנים.</p>
<h3>איפה מוצאים מידע?</h3>
<ul>
<li><b>דוחות החברה:</b> רבעוניים ושנתיים. בארה"ב ב-SEC (טפסים 10-K ו-10-Q), בישראל במערכת המגנ"א של רשות ניירות ערך.</li>
<li><b>אתרי מידע:</b> Yahoo Finance, Google Finance, Finviz, TradingView – חינמיים.</li>
<li><b>עונת דוחות:</b> כל רבעון החברות מפרסמות. מחירים יכולים לזוז בחדות על תוצאות מול ציפיות.</li>
</ul>
<h3>ניתוח טכני בקצרה</h3>
<p>במקום לבחון את העסק, בוחנים את <b>גרף המחיר והנפח</b> כדי להבין מגמה ורגש בשוק. שימושי לתזמון וניהול עסקאות, אבל לא נבואה. נעסוק בזה בפרק הבא.</p>
<div class="callout warn"><b>אל תתאהבו במכפיל נמוך:</b> מניה "זולה" יכולה להיות זולה מסיבה טובה. תמיד שאלו למה.</div>
<div class="takeaway"><b>בשורה התחתונה:</b> חפשו עסק רווחי, צומח, עם חוב סביר ויתרון תחרותי, ואל תשלמו עליו מחיר מופרז.</div>
`, `
<p>The question: <b>am I buying a good business at a fair price?</b> Fundamental analysis examines the business itself.</p>
<h3>The key metrics</h3>
<div class="tablewrap"><table>
<thead><tr><th>Metric</th><th>What it says</th><th>Rule of thumb</th></tr></thead><tbody>
<tr><td><b>EPS</b> – earnings per share</td><td>Net income ÷ shares outstanding</td><td>Ideally growing year over year</td></tr>
<tr><td><b>P/E</b> – price/earnings</td><td>Price ÷ EPS. What you pay per $1 of earnings</td><td>Compare to sector &amp; history; high = high expectations</td></tr>
<tr><td><b>P/S</b> – price/sales</td><td>Market cap ÷ revenue</td><td>Useful for not-yet-profitable firms</td></tr>
<tr><td><b>ROE</b> – return on equity</td><td>Profit ÷ shareholders' equity</td><td>High and stable (e.g. 15%+) is a good sign</td></tr>
<tr><td><b>Debt / Equity</b></td><td>How leveraged the company is</td><td>High debt = risk in bad times</td></tr>
<tr><td><b>Profit margin</b></td><td>Profit ÷ revenue</td><td>Stable or growing</td></tr>
<tr><td><b>Free cash flow (FCF)</b></td><td>Real cash left after investments</td><td>Positive and growing</td></tr>
<tr><td><b>Dividend yield</b></td><td>Annual dividend ÷ price</td><td>Very high is sometimes a warning</td></tr>
</tbody></table></div>
<div class="widget" data-w="pe"></div>
<h3>Economic "moat"</h3>
<p>Does the company have an advantage that's hard to copy? Strong brand, natural monopoly, high switching costs, cost advantage. Moat companies keep their profits for years.</p>
<h3>Where to find information</h3>
<ul>
<li><b>Company filings:</b> quarterly and annual. In the US at the SEC (forms 10-K and 10-Q); in Israel via the Magna system of the Israel Securities Authority.</li>
<li><b>Info sites:</b> Yahoo Finance, Google Finance, Finviz, TradingView – free.</li>
<li><b>Earnings season:</b> every quarter companies report. Prices can move sharply on results versus expectations.</li>
</ul>
<h3>Technical analysis in brief</h3>
<p>Instead of studying the business, you study the <b>price and volume chart</b> to understand trend and market sentiment. Useful for timing and trade management, but not a crystal ball. More in the next chapter.</p>
<div class="callout warn"><b>Don't fall for a low multiple:</b> a "cheap" stock may be cheap for a good reason. Always ask why.</div>
<div class="takeaway"><b>Bottom line:</b> look for a profitable, growing business with reasonable debt and a competitive edge, and don't overpay for it.</div>
`],
  quiz: [
    Q([`חברה במחיר מניה 50 ורווח למניה (EPS) של 5. מהו ה-P/E?`, `A stock trades at 50 with EPS of 5. What's the P/E?`],
      [[`5`, `5`], [`10`, `10`], [`250`, `250`]], 1, [`P/E = 50 ÷ 5 = 10.`, `P/E = 50 ÷ 5 = 10.`]),
    Q([`איפה אפשר לראות דוחות רשמיים של חברה בישראל?`, `Where can you see an Israeli company's official reports?`],
      [[`מערכת המגנ"א / אתר הבורסה`, `The Magna system / TASE site`], [`בקבוצות ווטסאפ`, `WhatsApp groups`], [`בפרסומות`, `In ads`]], 0, [`מקורות רשמיים בלבד – לא שמועות.`, `Official sources only – not rumors.`]),
    Q([`מה זה "חפיר" כלכלי?`, `What is an economic "moat"?`],
      [[`חוב גדול`, `Large debt`], [`יתרון תחרותי שקשה להעתיק`, `A hard-to-copy competitive advantage`], [`דיבידנד גבוה`, `A high dividend`]], 1, [`חפיר מגן על הרווחים מפני מתחרים.`, `A moat protects profits from competitors.`]),
    Q([`מכפיל רווח נמוך מאוד תמיד אומר שהמניה הזדמנות. נכון?`, `A very low P/E always means a bargain. True?`],
      [[`נכון`, `True`], [`לא – ייתכן שיש סיבה טובה לזול`, `No – there may be a good reason it's cheap`]], 1, [`לפעמים זו "מלכודת ערך" – עסק בירידה.`, `Sometimes it's a "value trap" – a declining business.`]),
  ]
},
/* ---------------------------------------------------- 6 */
{
  id: 6, icon: '🕯️',
  title: [`קריאת גרפים`, `Reading Charts`],
  sub: [`נרות, מגמות, תמיכה והתנגדות, ממוצעים נעים`, `Candles, trends, support/resistance, moving averages`],
  mins: 9,
  body: [`
<h3>סוגי גרפים</h3>
<ul>
<li><b>גרף קו:</b> מחברים מחירי סגירה. נקי ופשוט לתמונה כללית.</li>
<li><b>גרף נרות (Candlestick):</b> מציג 4 נתונים בכל תקופה – פתיחה, סגירה, גבוה, נמוך. הכי נפוץ.</li>
</ul>
<h3>אנטומיה של נר</h3>
<div class="widget" data-w="anatomy"></div>
<ul>
<li><b>גוף ירוק:</b> הסגירה גבוהה מהפתיחה (עלייה). <b>גוף אדום:</b> סגירה נמוכה מהפתיחה (ירידה).</li>
<li><b>הצלליות (הקווים הדקים):</b> הגבוה והנמוך שהיו במהלך התקופה.</li>
<li>גוף ארוך = כוח; גוף קטן עם צללית ארוכה = היסוס.</li>
</ul>
<h3>גרף אינטראקטיבי – תרגלו</h3>
<p>העבירו עכבר (או געו) על נר כדי לראות את הנתונים. הפעילו ממוצעים נעים וצפו איך הם מחליקים את הרעש.</p>
<div class="widget" data-w="candles"></div>
<h3>המושגים החשובים</h3>
<div class="grid g2">
  <div class="card"><h4>📐 מגמה (Trend)</h4><p><b>עולה:</b> שיאים וקרקעיות גבוהים יותר ויותר. <b>יורדת:</b> שפלים ושיאים נמוכים יותר. <b>צדדית:</b> תנועה בטווח. "המגמה היא חברך".</p></div>
  <div class="card"><h4>🧱 תמיכה והתנגדות</h4><p><b>תמיכה:</b> רמה שבה מחיר נעצר בירידה (קונים נכנסים). <b>התנגדות:</b> רמה שבה נעצר בעלייה (מוכרים נכנסים). פריצה שלהן – אות משמעותי.</p></div>
  <div class="card"><h4>📉 ממוצע נע (MA)</h4><p>ממוצע המחיר ב-N ימים אחרונים. נפוצים: 50 ו-200 יום. מחיר מעל ה-200 = מגמה חיובית לטווח ארוך.</p></div>
  <div class="card"><h4>📊 נפח (Volume)</h4><p>תנועה עם נפח גבוה אמינה יותר. פריצה בלי נפח – חשודה.</p></div>
</div>
<h3>דפוסים נפוצים (בקצרה)</h3>
<ul>
<li><b>שיא כפול / שפל כפול:</b> המחיר נכשל פעמיים לעבור רמה – אפשרי היפוך.</li>
<li><b>פריצה (Breakout):</b> יציאה מטווח עם נפח – לעיתים תחילת מגמה.</li>
<li><b>Golden Cross / Death Cross:</b> ממוצע 50 חוצה את 200 מעלה/מטה.</li>
<li><b>RSI:</b> מדד שמעריך אם מניה "חמה מדי" (מעל 70) או "קרה" (מתחת ל-30).</li>
</ul>
<div class="callout warn"><b>חשוב להיות הוגנים:</b> אין אינדיקטור שחוזה בוודאות. גרפים עוזרים לקרוא את מצב השוק ולנהל סיכון, לא לדעת את העתיד. השתמשו בהם כמשלים לניתוח פונדמנטלי.</div>
<div class="takeaway"><b>בשורה התחתונה:</b> למדו לזהות מגמה, תמיכה/התנגדות ונפח. לא צריך יותר מזה כדי להתחיל.</div>
`, `
<h3>Chart types</h3>
<ul>
<li><b>Line chart:</b> connects closing prices. Clean and simple for the big picture.</li>
<li><b>Candlestick chart:</b> shows 4 data points per period – open, close, high, low. The most common.</li>
</ul>
<h3>Anatomy of a candle</h3>
<div class="widget" data-w="anatomy"></div>
<ul>
<li><b>Green body:</b> close above open (rise). <b>Red body:</b> close below open (fall).</li>
<li><b>Wicks (thin lines):</b> the high and low during the period.</li>
<li>Long body = strength; small body with long wick = indecision.</li>
</ul>
<h3>Interactive chart – practice</h3>
<p>Hover (or tap) a candle to see its data. Toggle moving averages and watch how they smooth out the noise.</p>
<div class="widget" data-w="candles"></div>
<h3>Key concepts</h3>
<div class="grid g2">
  <div class="card"><h4>📐 Trend</h4><p><b>Up:</b> higher highs and higher lows. <b>Down:</b> lower lows and lower highs. <b>Sideways:</b> range-bound. "The trend is your friend".</p></div>
  <div class="card"><h4>🧱 Support &amp; resistance</h4><p><b>Support:</b> a level where price stops falling (buyers step in). <b>Resistance:</b> where it stops rising (sellers step in). Breaking them is a meaningful signal.</p></div>
  <div class="card"><h4>📉 Moving average (MA)</h4><p>Average price over the last N days. Common: 50 and 200 days. Price above the 200 = positive long-term trend.</p></div>
  <div class="card"><h4>📊 Volume</h4><p>A move on high volume is more reliable. A breakout without volume is suspicious.</p></div>
</div>
<h3>Common patterns (briefly)</h3>
<ul>
<li><b>Double top / bottom:</b> price fails twice to pass a level – possible reversal.</li>
<li><b>Breakout:</b> leaving a range with volume – sometimes a trend's start.</li>
<li><b>Golden Cross / Death Cross:</b> the 50-day MA crosses the 200-day up/down.</li>
<li><b>RSI:</b> an indicator estimating if a stock is "overheated" (above 70) or "cold" (below 30).</li>
</ul>
<div class="callout warn"><b>Let's be honest:</b> no indicator predicts with certainty. Charts help read market conditions and manage risk, not know the future. Use them to complement fundamental analysis.</div>
<div class="takeaway"><b>Bottom line:</b> learn to spot trend, support/resistance and volume. That's enough to start.</div>
`],
  quiz: [
    Q([`נר ירוק אומר ש…`, `A green candle means…`],
      [[`הסגירה גבוהה מהפתיחה`, `Close is above open`], [`הסגירה נמוכה מהפתיחה`, `Close is below open`], [`אין מסחר`, `No trading`]], 0, [`ירוק = עלייה בתקופה.`, `Green = a rise in that period.`]),
    Q([`מהי "תמיכה"?`, `What is "support"?`],
      [[`רמת מחיר שבה ירידה נוטה להיעצר`, `A price level where a decline tends to stop`], [`שירות לקוחות של הברוקר`, `Broker customer service`], [`דיבידנד`, `A dividend`]], 0, [`בתמיכה קונים נכנסים ועוצרים את הירידה.`, `At support buyers step in and halt the fall.`]),
    Q([`ממוצע נע של 200 יום משמש בעיקר ל…`, `The 200-day moving average mostly serves to…`],
      [[`זיהוי מגמה לטווח ארוך`, `Identify the long-term trend`], [`חישוב מס`, `Calculate tax`], [`למדוד דיבידנד`, `Measure dividends`]], 0, [`הוא מחליק רעש ומראה כיוון כללי.`, `It smooths noise and shows general direction.`]),
    Q([`נכון או לא: תבנית גרף מבטיחה מה יקרה.`, `True or false: A chart pattern guarantees what will happen.`],
      [[`נכון`, `True`], [`לא נכון – זו הסתברות בלבד`, `False – it's only probability`]], 1, [`אין ודאות בשווקים.`, `There's no certainty in markets.`]),
  ]
},
/* ---------------------------------------------------- 7 */
{
  id: 7, icon: '🛡️',
  title: [`סיכון, פיזור וריבית דריבית`, `Risk, Diversification & Compounding`],
  sub: [`הכוח הגדול ביותר של משקיע: זמן ופיזור`, `An investor's greatest power: time and diversification`],
  mins: 9,
  body: [`
<h3>סוגי סיכון</h3>
<ul>
<li><b>סיכון שוק:</b> כל השוק יורד (למשל משבר).</li>
<li><b>סיכון חברה:</b> חברה ספציפית נכשלת.</li>
<li><b>סיכון מטבע:</b> אם משקיעים בדולר – שער הדולר/שקל משפיע.</li>
<li><b>סיכון אינפלציה וריבית</b> ו<b>סיכון נזילות</b>.</li>
</ul>
<h3>פיזור – "אל תשים את כל הביצים בסל אחד"</h3>
<p>פיזור מוריד את סיכון החברה: אם חברה אחת קורסת, היא רק חלק קטן מהתיק. פזרו בין <b>חברות, ענפים, מדינות וסוגי נכסים</b>. ETF רחב נותן את זה בלחיצה אחת.</p>
<div class="callout info">פיזור לא מבטל סיכון שוק – כשכל השוק יורד, גם תיק מפוזר יורד. אבל הוא מגן מפני אסון בחברה אחת.</div>
<h3>הקצאת נכסים (Asset Allocation)</h3>
<p>ההחלטה החשובה ביותר: איזה חלק במניות ואיזה באג"ח/מזומן. תלוי ב<b>אופק ההשקעה</b> (כמה זמן לא תצטרכו את הכסף) וב<b>יכולת להכיל ירידות</b>, כולל הרגשית.</p>
<div class="widget" data-w="profile"></div>
<h3>איזון מחדש (Rebalancing)</h3>
<p>אחרי זמן, ההקצאה משתנה כי חלק עלה יותר. פעם בשנה מחזירים את התיק ליחסים שתכננתם: מוכרים מעט ממה שעלה ומוסיפים למה שפיגר.</p>
<h3>הכוח של ריבית דריבית</h3>
<p>רווחים שמרוויחים רווחים. בהתחלה זה איטי, ואז מתפוצץ. <b>כלל 72:</b> חלקו 72 בתשואה השנתית, ותקבלו את מספר השנים להכפלת הכסף (ב-8% – כל ~9 שנים).</p>
<div class="widget" data-w="compound"></div>
<div class="callout warn"><b>דמי ניהול הורסים:</b> ההבדל בין 0.1% ל-1.5% בשנה נראה קטן, אבל לאורך 30 שנה הוא יכול לאכול עשרות אחוזים מהתיק הסופי. נסו במחשבון למעלה!</div>
<h3>קרן חירום קודם</h3>
<p>לפני שמשקיעים: צריך מזומן ל-3 עד 6 חודשי הוצאות, ללא חובות יקרים (כרטיס אשראי!). כסף שאולי תצטרכו בשנתיים הקרובות – לא שייך לשוק המניות.</p>
<div class="takeaway"><b>בשורה התחתונה:</b> פזרו, השקיעו לטווח ארוך, שמרו על עלויות נמוכות, ותנו לזמן לעבוד בשבילכם.</div>
`, `
<h3>Types of risk</h3>
<ul>
<li><b>Market risk:</b> the whole market falls (e.g. a crisis).</li>
<li><b>Company risk:</b> a specific company fails.</li>
<li><b>Currency risk:</b> if you invest in dollars, the USD/ILS rate matters.</li>
<li><b>Inflation &amp; interest-rate risk</b> and <b>liquidity risk</b>.</li>
</ul>
<h3>Diversification – "don't put all eggs in one basket"</h3>
<p>Diversification reduces company risk: if one company collapses, it's only a small part of the portfolio. Spread across <b>companies, sectors, countries and asset types</b>. A broad ETF gives you this in one click.</p>
<div class="callout info">Diversification doesn't remove market risk – when the whole market drops, a diversified portfolio drops too. But it protects you from a single-company disaster.</div>
<h3>Asset allocation</h3>
<p>The most important decision: what share in stocks vs. bonds/cash. It depends on your <b>investment horizon</b> (how long you won't need the money) and your <b>ability to withstand drops</b>, emotionally too.</p>
<div class="widget" data-w="profile"></div>
<h3>Rebalancing</h3>
<p>Over time the allocation drifts since some assets rose more. Once a year bring the portfolio back to your plan: sell a bit of what rose and add to what lagged.</p>
<h3>The power of compounding</h3>
<p>Profits that earn profits. Slow at first, then explosive. <b>Rule of 72:</b> divide 72 by the annual return to get years to double your money (at 8% – every ~9 years).</p>
<div class="widget" data-w="compound"></div>
<div class="callout warn"><b>Fees are destructive:</b> the difference between 0.1% and 1.5% a year seems small, but over 30 years it can eat tens of percent of the final portfolio. Try it in the calculator above!</div>
<h3>Emergency fund first</h3>
<p>Before investing: have cash for 3–6 months of expenses and no expensive debt (credit card!). Money you may need within two years doesn't belong in the stock market.</p>
<div class="takeaway"><b>Bottom line:</b> diversify, invest long-term, keep costs low, and let time work for you.</div>
`],
  quiz: [
    Q([`איזה סיכון מפחית פיזור?`, `Which risk does diversification reduce?`],
      [[`סיכון של חברה בודדת`, `Single-company risk`], [`ירידה של כל השוק`, `A fall of the whole market`], [`אינפלציה`, `Inflation`]], 0, [`פיזור מגן מפני כישלון חברה ספציפית.`, `It protects against one specific company failing.`]),
    Q([`לפי כלל 72, ב-6% תשואה שנתית הכסף יוכפל תוך בערך…`, `By the rule of 72, at 6% annual return money doubles in about…`],
      [[`6 שנים`, `6 years`], [`12 שנים`, `12 years`], [`72 שנים`, `72 years`]], 1, [`72 ÷ 6 = 12.`, `72 ÷ 6 = 12.`]),
    Q([`מה צריך לפני שמתחילים להשקיע?`, `What should come before you start investing?`],
      [[`קרן חירום ופירעון חובות יקרים`, `An emergency fund and paying expensive debt`], [`הלוואה להשקעה`, `A loan to invest`], [`טיפ מחבר`, `A friend's tip`]], 0, [`בסיס פיננסי יציב מונע מכירה בפאניקה.`, `A stable base prevents panic selling.`]),
    Q([`למה דמי ניהול חשובים?`, `Why do management fees matter?`],
      [[`הם נצברים ומקטינים את התוצאה בטווח ארוך`, `They compound and shrink long-term results`], [`הם לא חשובים`, `They don't`], [`רק לעשירים`, `Only for the rich`]], 0, [`אחוז קטן בשנה = הפרש גדול אחרי עשרות שנים.`, `A small % a year = a big gap after decades.`]),
  ]
},
/* ---------------------------------------------------- 8 */
{
  id: 8, icon: '🧭',
  title: [`אסטרטגיות והמלצות כלליות`, `Strategies & General Guidelines`],
  sub: [`גישות להשקעה, ועשרת הכללים של משקיע חכם`, `Investing approaches and ten rules of a smart investor`],
  mins: 8,
  body: [`
<div class="callout info">התוכן באתר חינוכי בלבד ואינו ייעוץ השקעות אישי. אלה עקרונות כלליים שמקובלים בעולם ההשקעות.</div>
<h3>גישות מרכזיות</h3>
<div class="grid g2">
  <div class="card"><h4>🪨 קנה והחזק (Buy &amp; Hold)</h4><p>קונים נכסים איכותיים ומחזיקים שנים. פשוט, זול במיסים ובעמלות.</p></div>
  <div class="card"><h4>🗓️ הוראת קבע (DCA)</h4><p>משקיעים סכום קבוע כל חודש בלי קשר למחיר. מוריד את הלחץ של "מתי להיכנס" וממצע מחירים.</p></div>
  <div class="card"><h4>🧺 השקעה פסיבית במדדים</h4><p>קונים ETF על מדד רחב. עלות נמוכה, פיזור, ועוקף את רוב המנהלים הפעילים.</p></div>
  <div class="card"><h4>💎 השקעת ערך (Value)</h4><p>מחפשים חברות טובות שנסחרות מתחת לשווין. דורש סבלנות וניתוח (בסגנון בפט).</p></div>
  <div class="card"><h4>🚀 השקעת צמיחה (Growth)</h4><p>חברות שגדלות מהר. מכפילים גבוהים, תנודתיות גבוהה.</p></div>
  <div class="card"><h4>💸 השקעת דיבידנד</h4><p>חברות יציבות שמחלקות רווחים. הכנסה שוטפת, פחות תנודתיות.</p></div>
</div>
<h3>השקעה מול מסחר (Trading)</h3>
<p><b>משקיע:</b> חושב בשנים, מתמקד בעסק. <b>סוחר:</b> חושב בימים/שעות, מתמקד בגרף. רוב הסוחרים הקצרי טווח <b>מפסידים</b> אחרי עלויות. אם רוצים לנסות – עם סכום קטן שאפשר להפסיד.</p>
<h3>ניהול סיכון בעסקה – מחשבון</h3>
<p>סוחרים מקצועיים מגבילים את ההפסד לאחוז קטן מהתיק בעסקה (למשל 1%). המחשבון יראה כמה מניות לקנות:</p>
<div class="widget" data-w="risk"></div>
<h3>🔟 עשרת הכללים</h3>
<ol class="rules">
<li><b>קרן חירום קודם</b> ופרעו חובות יקרים.</li>
<li><b>השקיעו רק כסף שלא תצטרכו</b> ב-5 השנים הקרובות לפחות.</li>
<li><b>התחילו מוקדם</b> – הזמן הוא הנכס החזק ביותר.</li>
<li><b>פזרו</b>: מדדים רחבים לפני מניות בודדות.</li>
<li><b>עלויות נמוכות</b>: עמלות ודמי ניהול נמוכים.</li>
<li><b>השקיעו קבוע</b> (DCA) ואל תנסו לתזמן את השוק.</li>
<li><b>הבינו במה אתם משקיעים</b>. אם אינכם יכולים להסביר – אל תקנו.</li>
<li><b>הגדירו תוכנית</b> מראש: יעדים, הקצאה, מתי מוכרים.</li>
<li><b>שלטו ברגשות</b>: אל תמכרו בפאניקה, אל תקנו באופוריה.</li>
<li><b>המשיכו ללמוד</b> ובדקו את התיק פעם ברבעון/שנה, לא כל יום.</li>
</ol>
<div class="callout tip"><b>דוגמה לתיק מתחילים (להמחשה בלבד):</b> חלק גדול ב-ETF מניות גלובלי/S&amp;P 500, חלק קטן באג"ח, ו"כרית" מזומן. מי שרוצה – עד 5–10% לבחירה אישית של מניות לצורך למידה.</div>
<div class="takeaway"><b>בשורה התחתונה:</b> אסטרטגיה פשוטה, עקבית וזולה מנצחת בדרך כלל אסטרטגיה מורכבת ורגשית.</div>
`, `
<div class="callout info">This site's content is educational only and is not personal investment advice. These are general principles widely accepted in investing.</div>
<h3>Main approaches</h3>
<div class="grid g2">
  <div class="card"><h4>🪨 Buy &amp; Hold</h4><p>Buy quality assets and hold for years. Simple, tax- and fee-efficient.</p></div>
  <div class="card"><h4>🗓️ Dollar-Cost Averaging (DCA)</h4><p>Invest a fixed amount every month regardless of price. Removes the "when to enter" stress and averages prices.</p></div>
  <div class="card"><h4>🧺 Passive index investing</h4><p>Buy an ETF on a broad index. Low cost, diversified, and beats most active managers.</p></div>
  <div class="card"><h4>💎 Value investing</h4><p>Find good companies trading below their worth. Requires patience and analysis (Buffett-style).</p></div>
  <div class="card"><h4>🚀 Growth investing</h4><p>Fast-growing companies. High multiples, high volatility.</p></div>
  <div class="card"><h4>💸 Dividend investing</h4><p>Stable companies that distribute profits. Ongoing income, less volatility.</p></div>
</div>
<h3>Investing vs. trading</h3>
<p><b>Investor:</b> thinks in years, focuses on the business. <b>Trader:</b> thinks in days/hours, focuses on the chart. Most short-term traders <b>lose money</b> after costs. If you want to try – use a small amount you can afford to lose.</p>
<h3>Per-trade risk management – calculator</h3>
<p>Professional traders cap the loss per trade at a small % of the account (e.g. 1%). The calculator shows how many shares to buy:</p>
<div class="widget" data-w="risk"></div>
<h3>🔟 The ten rules</h3>
<ol class="rules">
<li><b>Emergency fund first</b>, and pay off expensive debt.</li>
<li><b>Invest only money you won't need</b> for at least 5 years.</li>
<li><b>Start early</b> – time is the strongest asset.</li>
<li><b>Diversify</b>: broad indexes before single stocks.</li>
<li><b>Low costs</b>: low commissions and management fees.</li>
<li><b>Invest regularly</b> (DCA) and don't try to time the market.</li>
<li><b>Understand what you own.</b> If you can't explain it, don't buy it.</li>
<li><b>Set a plan</b> in advance: goals, allocation, when to sell.</li>
<li><b>Control emotions:</b> don't panic-sell, don't buy in euphoria.</li>
<li><b>Keep learning</b>, and check the portfolio quarterly/yearly, not daily.</li>
</ol>
<div class="callout tip"><b>An example beginner portfolio (illustration only):</b> a large share in a global/S&amp;P 500 stock ETF, a smaller share in bonds, and a cash cushion. If you wish – up to 5–10% for personal stock picks, for learning.</div>
<div class="takeaway"><b>Bottom line:</b> a simple, consistent and cheap strategy usually beats a complex, emotional one.</div>
`],
  quiz: [
    Q([`מהי הוראת קבע חודשית (DCA)?`, `What is monthly DCA?`],
      [[`השקעת סכום קבוע בכל חודש`, `Investing a fixed amount every month`], [`השקעה חד-פעמית`, `A one-time investment`], [`מכירה כל חודש`, `Selling every month`]], 0, [`DCA ממצע מחירים ומפחית את הצורך בתזמון.`, `DCA averages prices and removes timing pressure.`]),
    Q([`חשבון של 20,000, סיכון 1% לעסקה, כניסה 50, סטופ 48. כמה מניות?`, `Account 20,000, 1% risk, entry 50, stop 48. How many shares?`],
      [[`100`, `100`], [`400`, `400`], [`200`, `200`]], 0, [`סיכון = 200; הפסד למניה = 2; 200 ÷ 2 = 100.`, `Risk = 200; loss per share = 2; 200 ÷ 2 = 100.`]),
    Q([`איזה כלל מופיע ברשימת הכללים?`, `Which rule is on the list?`],
      [[`השקיעו כסף שאתם צריכים לשכר דירה`, `Invest your rent money`], [`פזרו והשקיעו קבוע`, `Diversify and invest regularly`], [`תתעלמו מעמלות`, `Ignore fees`]], 1, [`פיזור והשקעה קבועה הם עקרונות יסוד.`, `Diversification and regular investing are foundations.`]),
  ]
},
/* ---------------------------------------------------- 9 */
{
  id: 9, icon: '🧠',
  title: [`פסיכולוגיה וטעויות נפוצות`, `Psychology & Common Mistakes`],
  sub: [`האויב הגדול של המשקיע הוא… המראה`, `The investor's biggest enemy is… the mirror`],
  mins: 7,
  body: [`
<h3>הטיות שמפילות משקיעים</h3>
<div class="grid g2">
  <div class="card"><h4>😱 שנאת הפסד</h4><p>הפסד כואב פי ~2 מרווח זהה. לכן מחזיקים מפסידות יותר מדי וממהרים למכור מרוויחות.</p></div>
  <div class="card"><h4>🏃 FOMO – פחד להחמיץ</h4><p>קונים אחרי שהמחיר כבר קפץ כי "כולם מרוויחים".</p></div>
  <div class="card"><h4>🐑 התנהגות עדר</h4><p>קונים בשיא ומוכרים בשפל, כי כולם עושים כך.</p></div>
  <div class="card"><h4>🦸 ביטחון יתר</h4><p>שתי הצלחות ואנחנו "מומחים". סימן להגדלת סיכון.</p></div>
  <div class="card"><h4>⚓ עיגון</h4><p>"קניתי ב-100, אמכור כשיחזור ל-100" – השוק לא יודע מה קניתם.</p></div>
  <div class="card"><h4>🔎 הטיית אישוש</h4><p>קוראים רק מה שמסכים איתנו.</p></div>
</div>
<h3>הטעויות הנפוצות ביותר</h3>
<ul>
<li>🚫 <b>תזמון שוק:</b> ניסיון לקנות בשפל ולמכור בשיא. כמעט אף אחד לא מצליח קבוע. הימים הטובים ביותר מגיעים לרוב קרוב לימים הגרועים.</li>
<li>🚫 <b>מכירה בפאניקה</b> בירידה – והחמצת ההתאוששות.</li>
<li>🚫 <b>מינוף</b> (הלוואה להשקעה) – מכפיל גם הפסדים, ויכול למחוק הכל.</li>
<li>🚫 <b>מניות פני (Penny)</b> וטיפים מחברים/רשתות חברתיות.</li>
<li>🚫 <b>ריכוז</b> בחברה אחת (למשל מניית המעסיק).</li>
<li>🚫 <b>התעלמות מעלויות ומסים.</b></li>
<li>🚫 <b>מסחר יתר:</b> הרבה עסקאות = הרבה עמלות ופחות תשואה.</li>
</ul>
<h3>🚨 הונאות – איך מזהים</h3>
<div class="callout warn">
<ul>
<li>"תשואה מובטחת" או "רווח בטוח" – <b>אין כזה</b>.</li>
<li>לחץ זמן: "ההזדמנות נגמרת היום".</li>
<li>אפליקציה/גורם <b>ללא רישיון</b>. בדקו ברשות ניירות ערך (ישראל) או SEC/FINRA (ארה"ב).</li>
<li>אופציות בינאריות, פורקס עם מינוף מטורף, "מנהל השקעות" ברשת.</li>
<li>Pump &amp; Dump: קבוצה מנפחת מניה זעירה ומוכרת עליכם.</li>
<li>בקשה להעביר כסף לארנק קריפטו או לחשבון פרטי.</li>
</ul></div>
<h3>איך נשארים רציונליים?</h3>
<ul>
<li>כתבו <b>תוכנית השקעה</b> לפני שהשוק יורד – ופעלו לפיה.</li>
<li>הפכו את ההשקעה לאוטומטית (הוראת קבע).</li>
<li>אל תבדקו את התיק כל שעה.</li>
<li>זכרו: ירידות הן "מחיר הכניסה" לתשואה גבוהה.</li>
</ul>
<div class="takeaway"><b>בשורה התחתונה:</b> הסיכון הגדול ביותר הוא ההתנהגות שלכם. תוכנית ומשמעת מנצחות תחושות בטן.</div>
`, `
<h3>Biases that sink investors</h3>
<div class="grid g2">
  <div class="card"><h4>😱 Loss aversion</h4><p>A loss hurts ~2× as much as an equal gain feels good. So people hold losers too long and sell winners too fast.</p></div>
  <div class="card"><h4>🏃 FOMO – fear of missing out</h4><p>Buying after the price already jumped because "everyone is making money".</p></div>
  <div class="card"><h4>🐑 Herd behavior</h4><p>Buying at peaks and selling at lows because everyone does.</p></div>
  <div class="card"><h4>🦸 Overconfidence</h4><p>Two wins and we're "experts". A sign of rising risk-taking.</p></div>
  <div class="card"><h4>⚓ Anchoring</h4><p>"I bought at 100, I'll sell when it's back to 100" – the market doesn't know what you paid.</p></div>
  <div class="card"><h4>🔎 Confirmation bias</h4><p>Reading only what agrees with us.</p></div>
</div>
<h3>The most common mistakes</h3>
<ul>
<li>🚫 <b>Market timing:</b> trying to buy lows and sell highs. Almost nobody does it consistently. The best days often come close to the worst days.</li>
<li>🚫 <b>Panic selling</b> in a drop – and missing the recovery.</li>
<li>🚫 <b>Leverage</b> (borrowing to invest) – multiplies losses too and can wipe you out.</li>
<li>🚫 <b>Penny stocks</b> and tips from friends/social media.</li>
<li>🚫 <b>Concentration</b> in one company (e.g. your employer's stock).</li>
<li>🚫 <b>Ignoring costs and taxes.</b></li>
<li>🚫 <b>Overtrading:</b> many trades = many fees and lower returns.</li>
</ul>
<h3>🚨 Scams – how to spot them</h3>
<div class="callout warn">
<ul>
<li>"Guaranteed return" or "sure profit" – <b>there's no such thing</b>.</li>
<li>Time pressure: "the opportunity ends today".</li>
<li>An app/entity <b>without a license</b>. Check with the Israel Securities Authority or SEC/FINRA (US).</li>
<li>Binary options, crazy-leveraged forex, an online "investment manager".</li>
<li>Pump &amp; Dump: a group inflates a tiny stock and sells to you.</li>
<li>A request to send money to a crypto wallet or private account.</li>
</ul></div>
<h3>How to stay rational?</h3>
<ul>
<li>Write an <b>investment plan</b> before the market falls – and follow it.</li>
<li>Automate investing (standing order).</li>
<li>Don't check the portfolio hourly.</li>
<li>Remember: drops are "the entry price" for higher returns.</li>
</ul>
<div class="takeaway"><b>Bottom line:</b> the biggest risk is your own behavior. A plan and discipline beat gut feelings.</div>
`],
  quiz: [
    Q([`מה זה FOMO?`, `What is FOMO?`],
      [[`פחד להחמיץ רווח שגורם לקנות באיחור`, `Fear of missing out, causing late buying`], [`סוג של אג"ח`, `A type of bond`], [`עמלת ברוקר`, `A broker fee`]], 0, [`FOMO דוחף לקנות בשיא.`, `FOMO pushes people to buy at the top.`]),
    Q([`איזה סימן מעיד על הונאה?`, `Which is a sign of a scam?`],
      [[`ברוקר מורשה ברשות`, `A licensed broker`], [`"רווח מובטח" ולחץ זמן`, `"Guaranteed profit" and time pressure`], [`דוחות רשמיים`, `Official reports`]], 1, [`אין רווח מובטח בהשקעות.`, `No investment has guaranteed profit.`]),
    Q([`מה הסכנה העיקרית של מינוף?`, `What is the main danger of leverage?`],
      [[`מכפיל גם הפסדים`, `It multiplies losses too`], [`מקטין תשואה`, `It reduces returns`], [`אין סכנה`, `No danger`]], 0, [`אפשר להפסיד יותר מהסכום שהשקעתם.`, `You can lose more than you invested.`]),
  ]
},
/* ---------------------------------------------------- 10 */
{
  id: 10, icon: '📚',
  title: [`מקרים מפורסמים מההיסטוריה`, `Famous Cases from History`],
  sub: [`בועות, קריסות והתאוששויות – ומה למדנו מהן`, `Bubbles, crashes and recoveries – and what we learned`],
  mins: 8,
  body: [`
<p>ההיסטוריה לא חוזרת בדיוק, אבל היא מתחרזת. כך נראים הדפוסים הנצחיים: <b>התלהבות ← בועה ← קריסה ← התאוששות</b>.</p>
<div class="timeline">
<div class="tl"><span class="yr">1637</span><div><h4>בועת הצבעונים 🌷</h4><p>בהולנד, מחירי פקעות צבעונים זינקו לסכומים מטורפים ואז קרסו תוך חודשים.<br><b>לקח:</b> מחיר שמנותק מערך אמיתי נשען רק על "מישהו יקנה ממני ביוקר יותר".</p></div></div>
<div class="tl"><span class="yr">1929</span><div><h4>הקריסה הגדולה 📉</h4><p>הדאו ג'ונס נפל כ-89% עד 1932 והיה צורך כ-25 שנה לחזור לשיא. רכישות במינוף חזק החריפו את הנפילה והובילו למשבר כלכלי עולמי.<br><b>לקח:</b> מינוף הורס; פיזור וסבלנות הכרחיים.</p></div></div>
<div class="tl"><span class="yr">1983</span><div><h4>משבר מניות הבנקים 🇮🇱</h4><p>בישראל, הבנקים "ויסתו" את מחיר מניותיהם, מה שהביא לקריסה בשוק והתערבות המדינה (הסדר ההתייצבות).<br><b>לקח:</b> סיכון מערכתי, והצורך בפיקוח ושקיפות. מאז הוקמה רשות ניירות ערך חזקה יותר.</p></div></div>
<div class="tl"><span class="yr">1987</span><div><h4>יום שני השחור ⚫</h4><p>ב-19 באוקטובר הדאו נפל כ-22.6% ביום אחד – הנפילה היומית הגדולה בהיסטוריה. תוך שנתיים השוק התאושש.<br><b>לקח:</b> גם ירידה קיצונית בטווח קצר יכולה להפוך לנקודת קנייה לטווח ארוך.</p></div></div>
<div class="tl"><span class="yr">2000</span><div><h4>בועת הדוט-קום 💻</h4><p>כל חברה עם ".com" זינקה, גם בלי רווחים. הנאסד"ק נפל כ-78% עד 2002, ולקח כ-15 שנה לחזור לשיא. אבל חברות איכותיות כמו אמזון שרדו וצמחו.<br><b>לקח:</b> טכנולוגיה מצוינת ≠ מניה מצוינת במחיר מופרז.</p></div></div>
<div class="tl"><span class="yr">2001</span><div><h4>אנרון 🏢</h4><p>ענקית אנרגיה שהסתירה חובות במניפולציות חשבונאיות קרסה לפשיטת רגל. עובדים איבדו גם משכורת וגם חיסכון פנסיוני במניית המעסיק.<br><b>לקח:</b> אל תרכזו חיסכון במניה אחת, בטח לא של המעסיק.</p></div></div>
<div class="tl"><span class="yr">2008</span><div><h4>המשבר הפיננסי העולמי 🏦</h4><p>קריסת שוק המשכנתאות בארה"ב, פשיטת הרגל של ליהמן ברדרס. מדד S&amp;P 500 ירד כ-57% בין 2007 ל-2009, ושוב עלה לשיאים חדשים כמה שנים אחר כך.<br><b>לקח:</b> שווקים מתאוששים; מי שמכר בשפל נעל את ההפסד.</p></div></div>
<div class="tl"><span class="yr">2020</span><div><h4>קורונה 🦠</h4><p>במרץ 2020 ה-S&amp;P 500 נפל כ-34% בתוך כחודש – הירידה המהירה בהיסטוריה לשוק דובי – ואז התאושש תוך כחצי שנה בעזרת תמריצים.<br><b>לקח:</b> פאניקה יכולה להיות יקרה; ההתאוששות לפעמים מהירה מהצפוי.</p></div></div>
<div class="tl"><span class="yr">2021</span><div><h4>גיים-סטופ 🎮</h4><p>משקיעים קטנים ברשתות חברתיות קנו בכמויות מניה שרבים מכרו בחסר, והמחיר זינק פי עשרות ואז ירד חזרה.<br><b>לקח:</b> רוב מי שנכנס באמצע המהומה הפסיד. תנודתיות קיצונית אינה "השקעה".</p></div></div>
<div class="tl"><span class="yr">2022</span><div><h4>קריסת FTX 🪙</h4><p>בורסת קריפטו ענקית קרסה כשהתברר ששימשה כספי לקוחות לא כדין.<br><b>לקח:</b> סיכון צד נגדי: בדקו למי אתם מפקידים את הכסף ומה הרגולציה.</p></div></div>
</div>
<h3>המשותף לכולם</h3>
<ul>
<li>בועות מתנפחות עם <b>מינוף, אופוריה ותחושת "הפעם זה שונה"</b>.</li>
<li>קריסות נראות סוף העולם בזמן אמת, ובדיעבד היו הזדמנות.</li>
<li>מי ששרד: <b>מפוזר, ללא מינוף, ובעל סבלנות</b>.</li>
</ul>
<div class="callout info"><b>הערה:</b> המספרים מעוגלים ומיועדים להמחשה. לפרטים מדויקים בדקו מקורות היסטוריים.</div>
<div class="takeaway"><b>בשורה התחתונה:</b> כל משבר בהיסטוריה (עד היום) הסתיים בהתאוששות. מי שנשאר בשוק עם תוכנית – הצליח.</div>
`, `
<p>History doesn't repeat exactly, but it rhymes. Here are the timeless patterns: <b>enthusiasm → bubble → crash → recovery</b>.</p>
<div class="timeline">
<div class="tl"><span class="yr">1637</span><div><h4>Tulip Mania 🌷</h4><p>In the Netherlands, tulip bulb prices soared to absurd levels, then collapsed within months.<br><b>Lesson:</b> a price detached from real value relies only on "someone will buy it from me for more".</p></div></div>
<div class="tl"><span class="yr">1929</span><div><h4>The Great Crash 📉</h4><p>The Dow fell ~89% by 1932 and took ~25 years to regain its peak. Heavy leveraged buying worsened the fall and led to a global economic crisis.<br><b>Lesson:</b> leverage destroys; diversification and patience are essential.</p></div></div>
<div class="tl"><span class="yr">1983</span><div><h4>Israeli Bank Shares Crisis 🇮🇱</h4><p>In Israel, banks "propped up" their own share prices, leading to a market collapse and state intervention (a stabilization arrangement).<br><b>Lesson:</b> systemic risk, and the need for regulation and transparency. A stronger Securities Authority followed.</p></div></div>
<div class="tl"><span class="yr">1987</span><div><h4>Black Monday ⚫</h4><p>On Oct 19 the Dow fell ~22.6% in one day – the largest one-day fall in history. Within two years the market recovered.<br><b>Lesson:</b> even an extreme short-term fall can become a long-term buying point.</p></div></div>
<div class="tl"><span class="yr">2000</span><div><h4>The Dot-com Bubble 💻</h4><p>Every ".com" soared, even without profits. The Nasdaq fell ~78% by 2002 and took ~15 years to regain its peak. But quality firms like Amazon survived and thrived.<br><b>Lesson:</b> great technology ≠ great stock at an inflated price.</p></div></div>
<div class="tl"><span class="yr">2001</span><div><h4>Enron 🏢</h4><p>An energy giant that hid debts through accounting tricks collapsed into bankruptcy. Employees lost both salary and retirement savings held in employer stock.<br><b>Lesson:</b> don't concentrate savings in one stock, certainly not your employer's.</p></div></div>
<div class="tl"><span class="yr">2008</span><div><h4>Global Financial Crisis 🏦</h4><p>The US mortgage market collapsed and Lehman Brothers went bankrupt. The S&amp;P 500 fell ~57% from 2007 to 2009, then reached new highs a few years later.<br><b>Lesson:</b> markets recover; those who sold at the bottom locked in the loss.</p></div></div>
<div class="tl"><span class="yr">2020</span><div><h4>COVID-19 🦠</h4><p>In March 2020 the S&amp;P 500 dropped ~34% within about a month – the fastest descent into a bear market ever – then recovered within ~half a year with stimulus.<br><b>Lesson:</b> panic can be costly; recovery is sometimes faster than expected.</p></div></div>
<div class="tl"><span class="yr">2021</span><div><h4>GameStop 🎮</h4><p>Retail investors on social media bought heavily a stock many had shorted; its price soared dozens of times then fell back.<br><b>Lesson:</b> most who jumped in mid-frenzy lost. Extreme volatility isn't "investing".</p></div></div>
<div class="tl"><span class="yr">2022</span><div><h4>FTX Collapse 🪙</h4><p>A giant crypto exchange collapsed when it emerged it had improperly used customer funds.<br><b>Lesson:</b> counterparty risk: check where you deposit your money and what regulation covers it.</p></div></div>
</div>
<h3>What they all share</h3>
<ul>
<li>Bubbles inflate with <b>leverage, euphoria and "this time is different"</b>.</li>
<li>Crashes feel like the end of the world in real time, and in hindsight were opportunities.</li>
<li>Survivors were <b>diversified, unleveraged, and patient</b>.</li>
</ul>
<div class="callout info"><b>Note:</b> Figures are rounded and for illustration. For precise details, consult historical sources.</div>
<div class="takeaway"><b>Bottom line:</b> every crisis in history (so far) ended in recovery. Those who stayed in the market with a plan came out ahead.</div>
`],
  quiz: [
    Q([`מה הלקח העיקרי ממשבר 2008 למשקיע לטווח ארוך?`, `What's the main 2008 lesson for a long-term investor?`],
      [[`למכור הכל בפאניקה`, `Sell everything in panic`], [`שווקים התאוששו, ומכירה בשפל נועלת הפסד`, `Markets recovered; selling at the bottom locks the loss`], [`להשקיע רק בקריפטו`, `Invest only in crypto`]], 1, [`ההתאוששות הגיעה, אבל רק למי שנשאר.`, `Recovery came, but only to those who stayed.`]),
    Q([`מה לימדה אנרון?`, `What did Enron teach?`],
      [[`לא לרכז חיסכון בחברה אחת`, `Don't concentrate savings in one company`], [`שאנרגיה תמיד מצליחה`, `Energy always succeeds`], [`שאין צורך בדוחות`, `Reports don't matter`]], 0, [`ריכוז בחברה אחת הוא סיכון קיצוני.`, `Concentration in one company is extreme risk.`]),
    Q([`בועת הדוט-קום הראתה ש…`, `The dot-com bubble showed that…`],
      [[`כל מניית טכנולוגיה מצליחה`, `Every tech stock succeeds`], [`טכנולוגיה טובה במחיר מופרז עדיין מסוכנת`, `Good tech at an inflated price is still risky`], [`הנאסד"ק נעלם`, `The Nasdaq disappeared`]], 1, [`המחיר שמשלמים קובע את התשואה העתידית.`, `The price you pay determines future return.`]),
    Q([`מה היה המשותף לבועות?`, `What did bubbles have in common?`],
      [[`אופוריה ומינוף`, `Euphoria and leverage`], [`ריבית אפס`, `Zero interest`], [`דוחות מדויקים`, `Accurate reports`]], 0, [`אופוריה + מינוף = בועה.`, `Euphoria + leverage = bubble.`]),
  ]
},
/* ---------------------------------------------------- 11 */
{
  id: 11, icon: '🚀',
  title: [`איך מתחילים בפועל`, `How to Actually Start`],
  sub: [`מפת דרכים, בחירת ברוקר, מסים וצ'ק-ליסט`, `Roadmap, choosing a broker, taxes and a checklist`],
  mins: 8,
  body: [`
<div class="callout info">אין כאן המלצה על ברוקר או נייר ספציפי, ומידע על מסים משתנה – בדקו מול רואה חשבון או באתר רשות המסים.</div>
<h3>מפת הדרכים ב-8 צעדים</h3>
<div class="steps">
<div class="step"><b>1</b><div><h4>הגדירו מטרה ואופק</h4><p>דירה בעוד 10 שנים? פרישה בעוד 30? מטרה קובעת סיכון.</p></div></div>
<div class="step"><b>2</b><div><h4>סדרו בסיס</h4><p>קרן חירום 3–6 חודשים, ללא חובות יקרים.</p></div></div>
<div class="step"><b>3</b><div><h4>בחרו ערוץ</h4><p>חשבון מסחר עצמאי בברוקר, בבנק, או במסגרת פנסיונית/קרן השתלמות.</p></div></div>
<div class="step"><b>4</b><div><h4>בחרו ברוקר</h4><p>רישיון תקף, עמלות נמוכות, ממשק נוח, שירות בעברית, גישה לשווקים שרציתם (ת"א / ארה"ב), ביטחון בנכסים.</p></div></div>
<div class="step"><b>5</b><div><h4>פתחו חשבון</h4><p>זיהוי, שאלון התאמה, העברת כסף מחשבון בנק על שמכם.</p></div></div>
<div class="step"><b>6</b><div><h4>התחילו בקטן</h4><p>עסקה ראשונה בסכום זניח, כדי להכיר את המערכת ופקודות Limit.</p></div></div>
<div class="step"><b>7</b><div><h4>הפעילו הוראת קבע</h4><p>סכום חודשי קבוע ל-ETF מפוזר. אוטומציה = משמעת.</p></div></div>
<div class="step"><b>8</b><div><h4>עקבו ושפרו</h4><p>פעם ברבעון/שנה: איזון מחדש, בדיקת עלויות, המשך למידה.</p></div></div>
</div>
<h3>מסים בישראל (בקצרה)</h3>
<ul>
<li><b>מס רווחי הון:</b> בדרך כלל 25% על הרווח הריאלי (מעל האינפלציה) ממכירת ניירות ערך. ייתכן מס נוסף ("מס יסף") להכנסות גבוהות.</li>
<li><b>דיבידנד:</b> בדרך כלל 25% (30% לבעל מניות מהותי).</li>
<li><b>מניות אמריקאיות:</b> נוסף על כך ניכוי מס במקור על דיבידנד בארה"ב (טופס W-8BEN מסדיר זאת).</li>
<li>הברוקר בישראל מנכה בדרך כלל את המס אוטומטית; ייתכן שתצטרכו להגיש דוח שנתי.</li>
<li><b>קרן השתלמות:</b> אפיק חיסכון עם הטבת מס משמעותית לאחר 6 שנים (לשכירים) – כדאי לבדוק!</li>
</ul>
<h3>ברוקר זר מול ישראלי</h3>
<div class="grid g2">
  <div class="card"><h4>🇮🇱 ישראלי</h4><p>שירות בעברית, ניכוי מס אוטומטי, פשטות. לעיתים עמלות גבוהות יותר.</p></div>
  <div class="card"><h4>🌐 זר (למשל Interactive Brokers)</h4><p>עמלות נמוכות ומגוון עצום, אבל אחריות על דיווח והמרות מטבע.</p></div>
</div>
<h3>✅ צ'ק-ליסט הכנה (נשמר בדפדפן)</h3>
<div class="widget" data-w="checklist"></div>
<div class="callout tip"><b>תמונה סופית:</b> אחרי שעברתם את הפרקים, עשו את המבחן הסופי שבתפריט – ותקבלו הערכה אם אתם מוכנים להתחיל.</div>
<div class="takeaway"><b>בשורה התחתונה:</b> בסיס יציב, ברוקר מורשה, ETF מפוזר, הוראת קבע וסבלנות. זה הכל.</div>
`, `
<div class="callout info">There's no recommendation of a specific broker or security here, and tax information changes – check with an accountant or your tax authority.</div>
<h3>The 8-step roadmap</h3>
<div class="steps">
<div class="step"><b>1</b><div><h4>Define goal &amp; horizon</h4><p>A home in 10 years? Retirement in 30? The goal sets the risk.</p></div></div>
<div class="step"><b>2</b><div><h4>Secure the basics</h4><p>3–6 months emergency fund, no expensive debt.</p></div></div>
<div class="step"><b>3</b><div><h4>Pick a channel</h4><p>A self-directed brokerage account, a bank, or via a pension/long-term savings plan.</p></div></div>
<div class="step"><b>4</b><div><h4>Choose a broker</h4><p>Valid license, low fees, easy interface, your language, access to the markets you want (TASE / US), safety of assets.</p></div></div>
<div class="step"><b>5</b><div><h4>Open an account</h4><p>ID verification, suitability questionnaire, transfer money from a bank account in your name.</p></div></div>
<div class="step"><b>6</b><div><h4>Start small</h4><p>A first trade of a trivial amount to learn the platform and Limit orders.</p></div></div>
<div class="step"><b>7</b><div><h4>Set a standing order</h4><p>A fixed monthly amount into a diversified ETF. Automation = discipline.</p></div></div>
<div class="step"><b>8</b><div><h4>Track &amp; improve</h4><p>Quarterly/yearly: rebalance, check costs, keep learning.</p></div></div>
</div>
<h3>Taxes in Israel (briefly)</h3>
<ul>
<li><b>Capital gains tax:</b> usually 25% on the real gain (above inflation) from selling securities. An additional surtax may apply to high incomes.</li>
<li><b>Dividends:</b> usually 25% (30% for a substantial shareholder).</li>
<li><b>US stocks:</b> additionally, US withholding tax on dividends (form W-8BEN handles this).</li>
<li>An Israeli broker usually withholds tax automatically; you may still need to file an annual return.</li>
<li><b>Keren Hishtalmut</b> (study fund): a savings vehicle with a major tax benefit after 6 years (for employees) – worth checking!</li>
</ul>
<h3>Foreign vs. Israeli broker</h3>
<div class="grid g2">
  <div class="card"><h4>🇮🇱 Israeli</h4><p>Hebrew service, automatic tax withholding, simplicity. Sometimes higher fees.</p></div>
  <div class="card"><h4>🌐 Foreign (e.g. Interactive Brokers)</h4><p>Low fees and huge variety, but you're responsible for reporting and currency conversion.</p></div>
</div>
<h3>✅ Preparation checklist (saved in your browser)</h3>
<div class="widget" data-w="checklist"></div>
<div class="callout tip"><b>Final picture:</b> after finishing the chapters, take the final exam in the menu – you'll get an estimate of whether you're ready to start.</div>
<div class="takeaway"><b>Bottom line:</b> a stable base, a licensed broker, a diversified ETF, a standing order and patience. That's all.</div>
`],
  quiz: [
    Q([`מה הצעד הראשון לפני פתיחת חשבון מסחר?`, `What's the first step before opening a trading account?`],
      [[`הגדרת מטרה, קרן חירום וסילוק חובות יקרים`, `Define goals, build an emergency fund, clear expensive debt`], [`לקנות מניה חמה`, `Buy a hot stock`], [`לקחת הלוואה`, `Take a loan`]], 0, [`בסיס יציב קודם.`, `A stable base first.`]),
    Q([`מה בדרך כלל שיעור מס רווחי הון בישראל על רווח ריאלי?`, `What's the typical capital gains tax in Israel on real gains?`],
      [[`5%`, `5%`], [`25%`, `25%`], [`60%`, `60%`]], 1, [`כ-25% (ובנסיבות מסוימות 30% או נוסף מס יסף).`, `~25% (in some cases 30% or a surtax).`]),
    Q([`מה חשוב לבדוק אצל ברוקר?`, `What should you check about a broker?`],
      [[`רישיון תקף ועמלות`, `Valid license and fees`], [`רק את צבע האפליקציה`, `Just the app color`], [`אם מבטיח רווח`, `If it promises profit`]], 0, [`רישיון ורגולציה = ביטחון לכסף שלכם.`, `License and regulation = safety for your money.`]),
  ]
},
];

/* ---------------------------------------------------- Checklist */
const CHECKLIST = [
  [`הגדרתי מטרה ואופק זמן להשקעה`, `I defined an investment goal and time horizon`],
  [`יש לי קרן חירום של 3–6 חודשי הוצאות`, `I have a 3–6 month emergency fund`],
  [`אין לי חובות יקרים (כרטיס אשראי / הלוואות)`, `I have no expensive debt (credit card / loans)`],
  [`הבנתי את ההבדל בין מניה, אג"ח ו-ETF`, `I understand stock vs. bond vs. ETF`],
  [`בחרתי ברוקר בעל רישיון ובדקתי עמלות`, `I chose a licensed broker and checked fees`],
  [`פתחתי חשבון והעברתי סכום התחלתי`, `I opened an account and funded it`],
  [`הגדרתי הוראת קבע חודשית`, `I set up a monthly standing order`],
  [`כתבתי תוכנית השקעה (הקצאה, מתי מוכרים)`, `I wrote an investment plan (allocation, when to sell)`],
  [`אני יודע/ת על מסים ודיווח`, `I know about taxes and reporting`],
  [`אני מוכן/ה לראות ירידה של 30% בלי למכור בפאניקה`, `I'm ready to see a 30% drop without panic-selling`],
];

/* ---------------------------------------------------- Glossary [term-he, term-en, def-he, def-en] */
const GLOSSARY = [
  [`אג"ח`, `Bond`, `הלוואה לממשלה או חברה בריבית.`, `A loan to a government or company at interest.`],
  [`אינפלציה`, `Inflation`, `עליית מחירים כללית ושחיקת כוח הקנייה.`, `General price rises that erode purchasing power.`],
  [`ברוקר`, `Broker`, `גוף מורשה שמבצע עבורכם עסקאות.`, `A licensed entity executing trades for you.`],
  [`בורסה`, `Exchange`, `שוק מאורגן למסחר בניירות ערך.`, `An organized market for trading securities.`],
  [`דיבידנד`, `Dividend`, `חלוקת רווחים לבעלי המניות.`, `A distribution of profits to shareholders.`],
  [`הנפקה (IPO)`, `IPO`, `הצעה ראשונה של מניות החברה לציבור.`, `A company's first offering of shares to the public.`],
  [`הוראת קבע (DCA)`, `Dollar-Cost Averaging`, `השקעת סכום קבוע במרווחים קבועים.`, `Investing a fixed amount at regular intervals.`],
  [`היצע וביקוש`, `Supply & Demand`, `הכוחות שקובעים מחיר.`, `The forces that set price.`],
  [`מדד`, `Index`, `סל ניירות שמודד שוק.`, `A basket of securities measuring a market.`],
  [`ETF (קרן סל)`, `ETF`, `קרן שנסחרת כמו מניה ועוקבת אחרי מדד/סל.`, `A fund trading like a stock tracking an index/basket.`],
  [`קרן נאמנות`, `Mutual Fund`, `קרן משותפת שמנוהלת מקצועית.`, `A pooled fund managed by professionals.`],
  [`מניה`, `Stock / Share`, `יחידת בעלות בחברה.`, `A unit of ownership in a company.`],
  [`שווי שוק`, `Market Cap`, `מחיר מניה × מספר מניות.`, `Share price × number of shares.`],
  [`סימול`, `Ticker`, `קוד קצר המזהה נייר ערך.`, `A short code identifying a security.`],
  [`תנודתיות`, `Volatility`, `עוצמת תנועות המחיר.`, `The magnitude of price swings.`],
  [`נזילות`, `Liquidity`, `קלות המימוש במחיר הוגן.`, `Ease of converting to cash at a fair price.`],
  [`תשואה`, `Return`, `אחוז הרווח או ההפסד על השקעה.`, `The percentage gain or loss on an investment.`],
  [`פיזור`, `Diversification`, `פיזור סיכון בין נכסים רבים.`, `Spreading risk across many assets.`],
  [`הקצאת נכסים`, `Asset Allocation`, `חלוקת התיק בין סוגי נכסים.`, `Dividing a portfolio among asset types.`],
  [`איזון מחדש`, `Rebalancing`, `החזרת התיק ליחסים המתוכננים.`, `Restoring a portfolio to its planned proportions.`],
  [`ריבית דריבית`, `Compound Interest`, `רווח על הרווחים שנצברו.`, `Earning returns on accumulated returns.`],
  [`מינוף`, `Leverage`, `השקעה בכסף מושאל; מגדיל רווח והפסד.`, `Investing with borrowed money; magnifies gains and losses.`],
  [`מכירה בחסר`, `Short Selling`, `הימור על ירידת מחיר באמצעות הלוואת נייר.`, `Betting on a price drop by borrowing a security.`],
  [`Bid`, `Bid`, `המחיר הגבוה ביותר שקונה מוכן לשלם.`, `Highest price a buyer will pay.`],
  [`Ask`, `Ask`, `המחיר הנמוך ביותר שמוכר מוכן לקבל.`, `Lowest price a seller will accept.`],
  [`Spread (מרווח)`, `Spread`, `ההפרש בין Bid ל-Ask.`, `The gap between Bid and Ask.`],
  [`פקודת Limit`, `Limit Order`, `הוראה לבצע רק במחיר מוגדר או טוב ממנו.`, `An order executing only at a set price or better.`],
  [`פקודת Market`, `Market Order`, `הוראה לבצע מיד במחיר השוק.`, `An order to execute immediately at market price.`],
  [`Stop Loss`, `Stop Loss`, `פקודה שמוכרת אוטומטית בהגיע המחיר לרמה כדי להגביל הפסד.`, `An order that sells automatically at a level to cap loss.`],
  [`נפח מסחר`, `Volume`, `כמות המניות שנסחרה.`, `Number of shares traded.`],
  [`EPS`, `EPS`, `רווח למניה.`, `Earnings per share.`],
  [`P/E (מכפיל רווח)`, `P/E Ratio`, `מחיר המניה חלקי הרווח למניה.`, `Share price divided by earnings per share.`],
  [`ROE`, `ROE`, `תשואה על ההון העצמי.`, `Return on equity.`],
  [`תזרים חופשי`, `Free Cash Flow`, `המזומן שנותר אחרי השקעות הכרחיות.`, `Cash left after necessary investments.`],
  [`חפיר כלכלי`, `Economic Moat`, `יתרון תחרותי לטווח ארוך.`, `A durable competitive advantage.`],
  [`שוק שורי`, `Bull Market`, `מגמת עלייה ממושכת.`, `A prolonged uptrend.`],
  [`שוק דובי`, `Bear Market`, `ירידה של 20%+ מהשיא.`, `A decline of 20%+ from the peak.`],
  [`תמיכה`, `Support`, `רמת מחיר שבה ירידה נוטה להיעצר.`, `A level where declines tend to stop.`],
  [`התנגדות`, `Resistance`, `רמת מחיר שבה עלייה נוטה להיעצר.`, `A level where rises tend to stop.`],
  [`ממוצע נע`, `Moving Average`, `ממוצע מחיר על פני N תקופות אחרונות.`, `Average price over the last N periods.`],
  [`RSI`, `RSI`, `מדד תנופה בין 0 ל-100.`, `A momentum indicator from 0 to 100.`],
  [`FOMO`, `FOMO`, `פחד להחמיץ הזדמנות.`, `Fear of missing out.`],
  [`רשות ניירות ערך`, `Securities Authority`, `הרגולטור על שוק ההון (בישראל – רנ"ע; בארה"ב – SEC).`, `The capital-market regulator (Israel ISA; US SEC).`],
  [`מס רווחי הון`, `Capital Gains Tax`, `מס על רווח ממכירת נכס.`, `Tax on profit from selling an asset.`],
  [`קרן חירום`, `Emergency Fund`, `מזומן לחודשי הוצאות במקרה צורך.`, `Cash for months of expenses in case of need.`],
];
