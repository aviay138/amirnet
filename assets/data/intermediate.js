/* שלב בינוני — יחידות 13–17: perfect, סביל, תנאים, זיקות, gerund/infinitive. */
window.UNITS=(window.UNITS||[]).concat([
{
id:'u13',num:13,band:'בינוני',title:'Present perfect ו־past perfect',sub:'מה שקרה בעבר ומשפיע עכשיו',min:16,
goal:'להשתמש ב־have/has + v3, להבדיל בין past simple ל־present perfect, ולהכיר את past perfect.',
lessons:[
{id:'u13l1',t:'have + v3: החיבור בין עבר להווה',min:8,
body:`<p>Present perfect הוא הזמן שמחבר בין מה שקרה לבין המצב עכשיו. המבנה: <span class="en">have/has + past participle (v3)</span>.</p>
<div class="ex"><span class="en">I have lost my keys.</span><span class="he">איבדתי, והתוצאה: אין לי מפתחות עכשיו.</span></div>
<h3>מתי משתמשים</h3>
<div class="table"><table><thead><tr><th>שימוש</th><th class="en">Example</th></tr></thead><tbody>
<tr><td>ניסיון חיים, בלי תאריך</td><td class="en">I have visited Paris twice.</td></tr>
<tr><td>משהו שהתחיל בעבר ונמשך</td><td class="en">She has lived here since 2015.</td></tr>
<tr><td>תוצאה עכשווית</td><td class="en">He has broken his leg. (still broken)</td></tr>
<tr><td>עם just, already, yet, ever, never</td><td class="en">I haven't finished yet.</td></tr>
</tbody></table></div>
<h3>v3: הצורה השלישית</h3>
<p><span class="en">go → went → gone</span>, <span class="en">write → wrote → written</span>, <span class="en">see → saw → seen</span>, <span class="en">take → took → taken</span>, <span class="en">do → did → done</span>, <span class="en">be → was → been</span>, <span class="en">give → gave → given</span>, <span class="en">know → knew → known</span>, <span class="en">begin → began → begun</span>.</p>
<h3>Present perfect מול past simple</h3>
<div class="table"><table><thead><tr><th>Present perfect</th><th>Past simple</th></tr></thead><tbody>
<tr><td>בלי זמן מוגדר: <span class="en">I have seen this film.</span></td><td>עם זמן מוגדר: <span class="en">I saw it last week.</span></td></tr>
<tr><td>רלוונטי עכשיו</td><td>הסתיים ונסגר</td></tr>
<tr><td><span class="en">since, for, ever, never, yet</span></td><td><span class="en">yesterday, ago, in 2019, last month</span></td></tr>
</tbody></table></div>
<div class="warn"><b>הטעות הקלאסית</b><span class="en">I have seen him yesterday</span> שגוי, כי yesterday הוא זמן מוגדר. הנכון: <span class="en">I saw him yesterday</span>.</div>`,
key:['have/has + v3.','בלי זמן מוגדר = present perfect; עם זמן מוגדר = past simple.','since = נקודה, for = משך.'],
quiz:[
{en:'I _____ this film three times.',q:'',a:['saw','have seen','see','am seeing'],c:1,e:'ניסיון חיים בלי תאריך: have seen.'},
{en:'She _____ her keys yesterday.',q:'',a:['has lost','lost','loses','is losing'],c:1,e:'yesterday = זמן מוגדר, ולכן past simple.'},
{en:'They _____ here since 2018.',q:'',a:['live','lived','have lived','are living'],c:2,e:'since 2018 והמצב נמשך: have lived.'},
{en:'He hasn\'t finished the report _____.',q:'',a:['yet','already','ever','just'],c:0,e:'שלילה עם yet בסוף המשפט.'}
]},
{id:'u13l2',t:'Past perfect: מה שקרה קודם',min:8,
body:`<p>כששני אירועים בעבר ואחד קרה לפני השני, הראשון שבהם הוא <span class="en">past perfect</span>: <span class="en">had + v3</span>.</p>
<div class="ex"><span class="en">When I arrived, the film had already started.</span><span class="he">הסרט התחיל לפני שהגעתי. הסדר במשפט לא משקף את הסדר בזמן.</span></div>
<div class="ex"><span class="en">She had never seen the sea before that summer.</span></div>
<h3>מתי עוד</h3>
<ul><li>אחרי <span class="en">before, after, by the time, already, never</span> בטקסטים נרטיביים</li><li>בדיווח עקיף: <span class="en">He said he had finished.</span></li><li>במשפטי תנאי שלישי (יחידה 15): <span class="en">If I had known, I would have come.</span></li></ul>
<h3>עוד זמנים שכדאי לזהות</h3>
<div class="table"><table><thead><tr><th class="en">Form</th><th>משמעות</th><th class="en">Example</th></tr></thead><tbody>
<tr><td class="en">have been doing</td><td>פעולה שנמשכת עד עכשיו</td><td class="en">I have been working since 8.</td></tr>
<tr><td class="en">used to + base</td><td>הרגל בעבר שלא קיים</td><td class="en">I used to smoke.</td></tr>
<tr><td class="en">would + base</td><td>הרגל בעבר בסיפור</td><td class="en">We would walk there every day.</td></tr>
</tbody></table></div>
<div class="tip"><strong>בקטעי קריאה</strong>כשמופיעים שלושה זמנים שונים בפסקה, השאלה עלולה לשאול מה קרה ראשון. סמנו לעצמכם את סדר האירועים בזמן הקריאה.</div>`,
key:['had + v3 = משהו שקרה לפני אירוע עבר אחר.','used to = הרגל בעבר.','have been doing = פעולה שנמשכת.'],
quiz:[
{en:'By the time we got there, the show _____.',q:'',a:['started','has started','had started','was starting'],c:2,e:'ההצגה התחילה לפני שהגענו: had started.'},
{en:'I _____ live in Eilat when I was a child.',q:'',a:['used to','use to','am used to','was used'],c:0,e:'הרגל בעבר: used to.'},
{en:'She has been _____ for the exam all week.',q:'',a:['study','studied','studying','studies'],c:2,e:'have been + ing.'},
{en:'He told me he _____ the email already.',q:'',a:['sent','has sent','had sent','sends'],c:2,e:'בדיווח עקיף: had sent.'}
]}
]},
{
id:'u14',num:14,band:'בינוני',title:'הסביל (passive)',sub:'כשהפעולה חשובה יותר ממי שעשה אותה',min:12,
goal:'להפוך משפט לפעיל, לזהות סביל בכל זמן, ולהשתמש בו בכתיבה אקדמית.',
lessons:[
{id:'u14l1',t:'be + v3 בכל הזמנים',min:7,
body:`<p>בסביל, מי שעשה את הפעולה לא במרכז. המבנה: <span class="en">be (בזמן המתאים) + v3</span>.</p>
<div class="table"><table><thead><tr><th>זמן</th><th class="en">Passive</th><th class="en">Example</th></tr></thead><tbody>
<tr><td>הווה</td><td class="en">am/is/are + v3</td><td class="en">The report is written by Dana.</td></tr>
<tr><td>עבר</td><td class="en">was/were + v3</td><td class="en">The bridge was built in 1990.</td></tr>
<tr><td>עתיד</td><td class="en">will be + v3</td><td class="en">The results will be published.</td></tr>
<tr><td>present perfect</td><td class="en">has/have been + v3</td><td class="en">The data has been collected.</td></tr>
<tr><td>מודאלי</td><td class="en">modal + be + v3</td><td class="en">The form must be signed.</td></tr>
</tbody></table></div>
<h3>פעיל → סביל</h3>
<div class="ex"><span class="en">The researchers collected the data. → The data was collected (by the researchers).</span></div>
<h3>מתי משתמשים</h3>
<ul><li>מי שעשה לא ידוע: <span class="en">My phone was stolen.</span></li><li>לא חשוב: <span class="en">The road is being repaired.</span></li><li>סגנון אקדמי: <span class="en">The study was conducted in three schools.</span></li></ul>
<div class="warn"><b>טעות</b>סביל דורש v3, לא v2: <span class="en">The book was wrote</span> שגוי. הנכון <span class="en">was written</span>.</div>`,
key:['be + v3, כאשר be בזמן המתאים.','הסביל נפוץ מאוד בכתיבה אקדמית.','סביל תמיד עם v3.'],
quiz:[
{en:'The letters _____ yesterday.',q:'',a:['sent','were sent','are sent','have sent'],c:1,e:'עבר סביל: were sent.'},
{en:'English _____ all over the world.',q:'',a:['speaks','is spoken','is speaking','spoke'],c:1,e:'הווה סביל: is spoken.'},
{en:'The results will _____ next week.',q:'',a:['publish','be published','be publishing','published'],c:1,e:'עתיד סביל: will be published.'},
{en:'The problem must _____ immediately.',q:'',a:['solve','be solved','solving','be solving'],c:1,e:'מודאלי סביל: must be solved.'}
]},
{id:'u14l2',t:'סביל בטקסטים: מי עשה מה',min:5,
body:`<p>בקטעי קריאה אקדמיים הסביל הוא ברירת המחדל. הוא מסתיר את מבצע הפעולה, ולכן שאלות על "מי עשה" דורשות קריאה מדויקת.</p>
<div class="ex"><span class="en">The samples were collected over six months and then analyzed in a central laboratory.</span><span class="he">מי אסף? לא כתוב. איפה נותחו? במעבדה מרכזית. אלה בדיוק ההבדלים ששאלת פרט בודקת.</span></div>
<h3>מבנים נלווים</h3>
<ul><li><span class="en">It is believed that...</span> = מאמינים ש...</li><li><span class="en">It has been shown that...</span> = הוכח ש...</li><li><span class="en">X is said to be...</span> = אומרים ש־X הוא...</li><li><span class="en">The findings are consistent with...</span> = הממצאים תואמים...</li></ul>
<div class="tip"><strong>תרגול בפועל</strong>קח משפט סביל כלשהו ושאל: מי עשה? אם התשובה לא כתובה, זה אומר שמטרת המשפט היא הפעולה או התוצאה, לא האדם. שאלות "the author implies" מתבססות על ההבחנה הזו.</div>`,
key:['סביל מסתיר את המבצע.','It is believed / has been shown — מבנים אקדמיים נפוצים.','בשאלת פרט, חפש מי מה איפה ומתי בנפרד.'],
quiz:[
{en:'It _____ that the climate is changing faster than expected.',q:'',a:['believes','is believed','is believing','believed'],c:1,e:'It is believed that — סביל מקובל.'},
{en:'The data _____ by an independent team.',q:'',a:['was analyzed','analyzed','has analyzing','is analyze'],c:0,e:'עבר סביל: was analyzed.'},
{en:'Which sentence is passive?',q:'',a:['The team wrote the report.','The report was written by the team.','The team is writing.','The report will write.'],c:1,e:'be + v3 = סביל.'},
{en:'The experiment _____ twice before the results were accepted.',q:'',a:['repeated','was repeated','was repeating','repeats'],c:1,e:'עבר סביל: was repeated.'}
]}
]},
{
id:'u15',num:15,band:'בינוני',title:'משפטי תנאי',sub:'if, unless, and what would have happened',min:14,
goal:'לבנות תנאי מסוג 0–3, ולזהות איזה תנאי מתאים לאיזה מצב.',
lessons:[
{id:'u15l1',t:'ארבעה סוגי תנאי',min:8,
body:`<p>משפטי תנאי הם הצורה שבה אנגלית מדברת על אפשרויות. ארבעה סוגים, וכל אחד עם מבנה קבוע.</p>
<div class="table"><table><thead><tr><th>סוג</th><th class="en">Form</th><th class="en">Example</th><th>משמעות</th></tr></thead><tbody>
<tr><td>0</td><td class="en">if + present, present</td><td class="en">If you heat ice, it melts.</td><td>אמת כללית</td></tr>
<tr><td>1</td><td class="en">if + present, will</td><td class="en">If it rains, we will stay.</td><td>אפשרי בעתיד</td></tr>
<tr><td>2</td><td class="en">if + past, would</td><td class="en">If I had time, I would travel.</td><td>דמיוני בהווה</td></tr>
<tr><td>3</td><td class="en">if + had v3, would have v3</td><td class="en">If I had studied, I would have passed.</td><td>לא קרה, אי אפשר לשנות</td></tr>
</tbody></table></div>
<div class="warn"><b>כלל ברזל</b>אחרי <span class="en">if</span> לא שמים <span class="en">will</span> ולא <span class="en">would</span>. <span class="en">If it will rain</span> שגוי. <span class="en">If it rains</span> נכון.</div>
<h3>וריאציות</h3>
<ul><li><span class="en">Unless</span> = if not: <span class="en">Unless you hurry, we will be late.</span></li><li><span class="en">Provided that / as long as</span> = בתנאי ש</li><li><span class="en">I wish I had...</span> = הלוואי והיה לי (חרטה)</li><li><span class="en">If I were you</span> = במקומך (were, לא was)</li></ul>
<div class="tip"><strong>בניסוח מחדש</strong>תנאי הוא מקום קלאסי לשאלת שקילות: <span class="en">If I had studied, I would have passed</span> = <span class="en">I did not study, so I did not pass</span>. אותו תוכן, מבנה אחר.</div>`,
key:['0: אמת כללית. 1: will. 2: would. 3: had v3 / would have v3.','בלי will אחרי if.','unless = if not.'],
quiz:[
{en:'If I _____ more time, I would learn another language.',q:'',a:['have','had','will have','have had'],c:1,e:'תנאי 2: if + past, would + base.'},
{en:'If she had left earlier, she _____ the train.',q:'',a:['would catch','would have caught','will catch','catches'],c:1,e:'תנאי 3: would have + v3.'},
{en:'If it _____ tomorrow, the event will be cancelled.',q:'',a:['will rain','rains','rained','would rain'],c:1,e:'תנאי 1: if + present.'},
{en:'_____ you leave now, you will miss the bus.',q:'',a:['If','Unless','Although','Because'],c:1,e:'unless = if not.'}
]},
{id:'u15l2',t:'תנאים בטקסטים: הנחה מול עובדה',min:5,
body:`<p>טקסטים אקדמיים משתמשים בתנאים כדי לדבר על תרחישים שלא קרו, וזה מבלבל כי הם נראים כמו עובדות.</p>
<div class="ex"><span class="en">Had the policy been implemented earlier, thousands of cases could have been prevented.</span><span class="he">זה תנאי 3 בלי if: Had + נושא + v3. המשמעות: המדיניות לא יושמה בזמן, ולכן המקרים לא נמנעו.</span></div>
<h3>מבנים נוספים</h3>
<ul><li><span class="en">Had + subject + v3</span> = תנאי 3 רשמי בלי if</li><li><span class="en">Should you need help</span> = אם תצטרך (רשמי)</li><li><span class="en">Otherwise</span> = אחרת, כתוצאה של תנאי שלא התקיים</li><li><span class="en">In that case</span> = במקרה כזה</li></ul>
<div class="tip"><strong>בשאלות מסקנה</strong>כשהשאלה שואלת "what can be inferred", ומופיע בקטע תנאי שלא התקיים, המסקנה הנכונה היא שהמצב בפועל שונה מהתרחיש. זה לא ניחוש, זה מה שהתנאי אומר.</div>`,
key:['Had + נושא + v3 = תנאי 3 בלי if.','otherwise = אחרת.','תנאי שלא התקיים מסמן מסקנה על המציאות.'],
quiz:[
{en:'_____ the government acted sooner, the crisis would have been smaller.',q:'',a:['If','Had','Should','Unless'],c:1,e:'Had + נושא + v3 = תנאי 3 בלי if.'},
{en:'The plan will fail unless funding _____.',q:'',a:['will increase','increases','increased','would increase'],c:1,e:'unless + present.'},
{en:'You must register today. _____, you cannot take the exam.',q:'',a:['Otherwise','Although','Moreover','Therefore'],c:0,e:'otherwise = אחרת.'},
{en:'If I were you, I _____ apply now.',q:'',a:['will','would','am','have'],c:1,e:'If I were you, I would...'}
]}
]},
{
id:'u16',num:16,band:'בינוני',title:'פסוקיות זיקה',sub:'who, which, that, whose — מי שמתאר מה',min:12,
goal:'לחבר שני משפטים עם who/which/that, ולהבדיל בין זיקה מגדירה ללא מגדירה.',
lessons:[
{id:'u16l1',t:'who, which, that, whose',min:7,
body:`<p>פסוקית זיקה מוסיפה מידע על שם עצם, במקום משפט נוסף. זה הכלי שמאפשר לכתוב משפטים ארוכים בלי לחזור על אותו שם.</p>
<div class="table"><table><thead><tr><th class="en">Relative</th><th>מתי</th><th class="en">Example</th></tr></thead><tbody>
<tr><td class="en">who</td><td>אדם</td><td class="en">The teacher who taught me retired.</td></tr>
<tr><td class="en">which</td><td>דבר</td><td class="en">The book which I bought is here.</td></tr>
<tr><td class="en">that</td><td>אדם או דבר (בזיקה מגדירה)</td><td class="en">The film that we saw was long.</td></tr>
<tr><td class="en">whose</td><td>שייכות</td><td class="en">The student whose phone rang left.</td></tr>
<tr><td class="en">where</td><td>מקום</td><td class="en">The city where I grew up is small.</td></tr>
<tr><td class="en">when</td><td>זמן</td><td class="en">The year when we met was hard.</td></tr>
</tbody></table></div>
<h3>מגדיר או מוסיף מידע</h3>
<div class="ex"><b>מגדיר (בלי פסיקים)</b><span class="en">The students who passed the exam moved on.</span><span class="he">רק אלה שעברו. הפסוקית הכרחית.</span></div>
<div class="ex"><b>מוסיף מידע (עם פסיקים)</b><span class="en">The students, who passed the exam, moved on.</span><span class="he">כולם עברו. המידע נוסף, לא מגדיר. כאן לא משתמשים ב־that.</span></div>
<div class="warn"><b>טעות נפוצה</b>בזיקה מוסיפה מידע אין <span class="en">that</span>, וחייבים פסיקים. ההבדל משנה את המשמעות של המשפט כולו, ולכן הוא מופיע בשאלות.</div>`,
key:['who לאדם, which לדבר, whose לשייכות.','that רק בזיקה מגדירה.','פסיקים = מידע נוסף, לא הגבלה.'],
quiz:[
{en:'The woman _____ lives next door is a doctor.',q:'',a:['which','who','whose','where'],c:1,e:'אדם = who.'},
{en:'This is the house _____ I was born.',q:'',a:['which','that','where','who'],c:2,e:'מקום = where.'},
{en:'The author, _____ books I admire, visited the school.',q:'',a:['who','whose','which','that'],c:1,e:'שייכות = whose.'},
{en:'The report, _____ was published yesterday, shocked everyone.',q:'',a:['that','which','who','whose'],c:1,e:'אחרי פסיק לא משתמשים ב־that: which.'}
]},
{id:'u16l2',t:'קיצור הזיקה והפסוקית המצטמצמת',min:5,
body:`<p>באנגלית אקדמית מקצרים כל הזמן. פסוקית זיקה עם נושא כפול מצטמצמת לביטוי קצר.</p>
<div class="ex"><span class="en">The study which was conducted in 2020 → The study conducted in 2020</span><span class="he">הנושא ופועל הסביל נמחקים, ה־v3 נשאר.</span></div>
<div class="ex"><span class="en">People who live in cities → People living in cities</span></div>
<div class="ex"><span class="en">The results that were obtained → The results obtained</span></div>
<h3>מבנים שכדאי לזהות</h3>
<ul><li><span class="en">a growing number of</span> = מספר גדל של</li><li><span class="en">the factors involved</span> = הגורמים המעורבים</li><li><span class="en">the data collected</span> = הנתונים שנאספו</li><li><span class="en">people living in poverty</span> = אנשים החיים בעוני</li></ul>
<div class="tip"><strong>בקטעי קריאה</strong>ביטויים מצומצמים כאלה נראים כמו שם עצם ארוך, ובגלל זה קשה לפרק את המשפט. מצא את שם העצם הראשי, וכל מה שאחריו הוא תיאור שלו.</div>`,
key:['who/which + be נמחקים בקיצור.','v3 לבד = סביל מקוצר.','ing לבד = פעיל מקוצר.'],
quiz:[
{en:'The data _____ last year showed a clear trend.',q:'',a:['collecting','collected','collect','to collect'],c:1,e:'קיצור סביל: the data collected.'},
{en:'People _____ in cities have less space.',q:'',a:['live','living','lived','who living'],c:1,e:'קיצור פעיל: people living.'},
{en:'The survey, _____ in 2020, included 500 people.',q:'',a:['conducting','conducted','conducts','to conduct'],c:1,e:'קיצור סביל בין פסיקים: conducted.'},
{en:'Which is correct?',q:'',a:['The man who he called me','The man who called me','The man which called me','The man whose called me'],c:1,e:'who + פועל, בלי נושא כפול.'}
]}
]},
{
id:'u17',num:17,band:'בינוני',title:'gerund, infinitive ופעלים צירופיים',sub:'doing or to do — ומה עושים עם phrasal verbs',min:14,
goal:'לדעת מתי פועל שני בא כ־ing ומתי עם to, ולהבין פעלים צירופיים נפוצים.',
lessons:[
{id:'u17l1',t:'doing או to do',min:7,
body:`<p>כששני פעלים נפגשים, השני מקבל צורה: <span class="en">-ing</span> (gerund) או <span class="en">to + base</span> (infinitive). מי שקובע זה הפועל הראשון.</p>
<div class="table"><table><thead><tr><th>ואז ing</th><th>ואז to</th><th>שניהם, משמעות שונה</th></tr></thead><tbody>
<tr><td class="en">enjoy, avoid, finish, suggest, mind, keep, consider, involve</td><td class="en">want, need, decide, hope, plan, try, promise, refuse, manage, afford</td><td class="en">remember, forget, stop</td></tr>
</tbody></table></div>
<div class="ex"><span class="en">I enjoy reading. I want to read.</span></div>
<div class="ex"><b>ההבדל שמשנה משמעות</b><span class="en">I stopped smoking.</span> (הפסקתי לעשן) <span class="en">I stopped to smoke.</span> (עצרתי כדי לעשן)</div>
<div class="ex"><span class="en">I remember locking the door.</span> (זוכר שעשיתי) <span class="en">I remembered to lock the door.</span> (נזכרתי לעשות)</div>
<h3>אחרי מילת יחס — תמיד ing</h3>
<p><span class="en">interested in learning, good at solving, before leaving, after finishing, without asking, instead of waiting</span></p>
<div class="warn"><b>טעות נפוצה</b><span class="en">I look forward to meet you</span> שגוי, כי to כאן היא מילת יחס: <span class="en">I look forward to meeting you</span>.</div>`,
key:['enjoy/avoid/finish + ing.','want/decide/plan + to.','אחרי מילת יחס תמיד ing.'],
quiz:[
{en:'She decided _____ the job.',q:'',a:['taking','to take','take','took'],c:1,e:'decide + to.'},
{en:'They avoided _____ about politics.',q:'',a:['to talk','talking','talk','talked'],c:1,e:'avoid + ing.'},
{en:'I am interested in _____ how this works.',q:'',a:['understand','to understand','understanding','understood'],c:2,e:'אחרי מילת יחס: ing.'},
{en:'He stopped _____ a break at noon.',q:'',a:['working to take','to work take','work','worked'],c:0,e:'stopped working (הפסיק לעבוד) to take a break (כדי לקחת הפסקה).'}
]},
{id:'u17l2',t:'פעלים צירופיים',min:7,
body:`<p>פעל צירופי (phrasal verb) הוא פועל + מילת יחס, והמשמעות שונה מהפועל לבדו. אלה מהביטויים הנפוצים ביותר באנגלית מדוברת ובטקסטים.</p>
<div class="table"><table><thead><tr><th class="en">Phrasal verb</th><th>משמעות</th><th class="en">Example</th></tr></thead><tbody>
<tr><td class="en">find out</td><td>לגלות</td><td class="en">We found out the truth.</td></tr>
<tr><td class="en">carry out</td><td>לבצע (מחקר, תוכנית)</td><td class="en">They carried out a survey.</td></tr>
<tr><td class="en">point out</td><td>להצביע על, לציין</td><td class="en">She pointed out an error.</td></tr>
<tr><td class="en">come up with</td><td>להעלות רעיון</td><td class="en">He came up with a solution.</td></tr>
<tr><td class="en">give up</td><td>לוותר</td><td class="en">Don't give up.</td></tr>
<tr><td class="en">take part in</td><td>לקחת חלק</td><td class="en">She took part in the study.</td></tr>
<tr><td class="en">deal with</td><td>להתמודד עם</td><td class="en">We dealt with the problem.</td></tr>
<tr><td class="en">look into</td><td>לבדוק לעומק</td><td class="en">The team looked into the case.</td></tr>
<tr><td class="en">result in</td><td>לגרום ל</td><td class="en">The delay resulted in losses.</td></tr>
<tr><td class="en">account for</td><td>להסביר, להוות</td><td class="en">This accounts for 30% of cases.</td></tr>
</tbody></table></div>
<div class="tip"><strong>בבחינה</strong>פעלים צירופיים מופיעים הרבה בהשלמת משפטים, כי הם נראים כמו מילה אחת אבל משנים את כל המשמעות. <span class="en">carry out</span> הוא לא "לשאת החוצה".</div>`,
key:['פועל + מילת יחס = משמעות חדשה.','carry out = לבצע, find out = לגלות.','account for = להוות חלק או להסביר.'],
quiz:[
{en:'The researchers _____ a series of interviews.',q:'',a:['carried out','carried on','carried off','carried away'],c:0,e:'carry out = לבצע.'},
{en:'We need to _____ why the system failed.',q:'',a:['find out','find in','find up','find off'],c:0,e:'find out = לגלות.'},
{en:'Exports _____ 40% of the economy.',q:'',a:['account for','account to','account in','account of'],c:0,e:'account for = להוות חלק.'},
{en:'She _____ a brilliant idea.',q:'',a:['came up with','came up','came with','came out'],c:0,e:'come up with = להעלות רעיון.'}
]}
]}
]);
