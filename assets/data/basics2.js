/* שלב בסיס — יחידות 10–12: תארים והשוואה, מילות יחס וקישור, מודאליים. */
window.UNITS=(window.UNITS||[]).concat([
{
id:'u10',num:10,band:'בסיס',title:'תארים, תארי פועל והשוואה',sub:'יותר, פחות, הכי',min:14,
goal:'לתאר דברים, להשוות ביניהם, ולהבדיל בין adjective ל־adverb.',
lessons:[
{id:'u10l1',t:'adjective או adverb',min:7,
body:`<p>שם תואר מתאר שם עצם. תואר הפועל מתאר פועל, שם תואר או משפט שלם. ההבדל הזה הוא אחת השאלות החוזרות ב״דקדוק בהקשר״.</p>
<div class="table"><table><thead><tr><th>תפקיד</th><th class="en">Form</th><th class="en">Example</th></tr></thead><tbody>
<tr><td>מתאר שם עצם</td><td class="en">adjective</td><td class="en">a quick answer</td></tr>
<tr><td>מתאר פועל</td><td class="en">adverb (ly)</td><td class="en">She answered quickly.</td></tr>
</tbody></table></div>
<h3>איך נוצר תואר הפועל</h3>
<ul><li>בדרך כלל: <span class="en">quick → quickly, careful → carefully</span></li><li>y → ily: <span class="en">easy → easily, happy → happily</span></li><li>ble → bly: <span class="en">possible → possibly</span></li></ul>
<h3>תארים שמתנהגים אחרת</h3>
<div class="table"><table><thead><tr><th class="en">Adjective</th><th class="en">Adverb</th><th>הערה</th></tr></thead><tbody>
<tr><td class="en">good</td><td class="en">well</td><td>לא "goodly"</td></tr>
<tr><td class="en">fast</td><td class="en">fast</td><td>אותה צורה</td></tr>
<tr><td class="en">hard</td><td class="en">hard</td><td><span class="en">hardly</span> = בקושי, משמעות אחרת</td></tr>
<tr><td class="en">late</td><td class="en">late</td><td><span class="en">lately</span> = לאחרונה</td></tr>
<tr><td class="en">friendly</td><td class="en">—</td><td>שם תואר, לא תואר הפועל</td></tr>
</tbody></table></div>
<div class="warn"><b>מלכודת</b><span class="en">He works hardly</span> פירושו "הוא בקושי עובד". אם מתכוונים "הוא עובד קשה", זה <span class="en">He works hard</span>.</div>
<h3>סדר התארים</h3>
<p>כמה תארים לפני שם עצם הולכים בסדר: <b>דעה → גודל → גיל → צורה → צבע → מקור → חומר</b>. <span class="en">a beautiful old wooden table</span>.</p>`,
key:['adjective לשם עצם, adverb לפועל.','good → well, hard ו־fast לא משתנים.','hardly = בקושי, לא "קשה".'],
quiz:[
{en:'She speaks English very _____.',q:'',a:['good','well','goodly','better'],c:1,e:'מתאר את הפועל speaks: well.'},
{en:'He _____ works on weekends.',q:'',a:['hard','hardly','hardly ever','harder'],c:0,e:'עובד קשה = works hard. hardly = בקושי.'},
{en:'The instructions were _____.',q:'',a:['clear','clearly','clearness','clearing'],c:0,e:'אחרי were צריך שם תואר: clear.'},
{en:'They answered the question _____.',q:'',a:['easy','easily','easiness','ease'],c:1,e:'מתאר answered: easily.'}
]},
{id:'u10l2',t:'השוואה: er, more, the most',min:7,
body:`<p>השוואה באנגלית בנויה לפי אורך המילה, וזה הכלל שמכשיל הכי הרבה.</p>
<div class="table"><table><thead><tr><th>סוג</th><th>השוואה</th><th>הפלגה</th><th class="en">Example</th></tr></thead><tbody>
<tr><td>קצר (הברה אחת)</td><td class="en">-er</td><td class="en">the -est</td><td class="en">bigger, the biggest</td></tr>
<tr><td>שתי הברות ב־y</td><td class="en">-ier</td><td class="en">the -iest</td><td class="en">easier, the easiest</td></tr>
<tr><td>ארוך</td><td class="en">more</td><td class="en">the most</td><td class="en">more expensive, the most expensive</td></tr>
<tr><td>חריג</td><td class="en">better / worse / further</td><td class="en">the best / the worst</td><td class="en">good, bad, far</td></tr>
</tbody></table></div>
<div class="warn"><b>אסור כפול</b><span class="en">more easier</span> ו־<span class="en">the most biggest</span> שגויים. או er, או more, לא שניהם.</div>
<h3>השוואה בין שניים</h3>
<div class="ex"><span class="en">Tel Aviv is more expensive than Haifa.</span><span class="he">than = מאשר.</span></div>
<div class="ex"><span class="en">This test is not as difficult as the last one.</span><span class="he">as ... as = כמו. not as ... as = פחות.</span></div>
<div class="ex"><span class="en">The more you practice, the better you get.</span><span class="he">ככל ש... כך... — מבנה שמופיע בטקסטים.</span></div>
<h3>הפחתה</h3>
<p><span class="en">less expensive</span>, <span class="en">the least expensive</span>. ולספיר: <span class="en">fewer students</span>.</p>
<div class="tip"><strong>בבחינה</strong>בניסוח מחדש, השוואה היא מקום קלאסי לשינוי מילת יחס: <span class="en">A is bigger than B</span> = <span class="en">B is smaller than A</span> = <span class="en">B is not as big as A</span>. שלוש דרכים לאותו תוכן.</div>`,
key:['קצר: er/est. ארוך: more/most.','לא מכפילים: more easier שגוי.','not as X as = פחות X מ.'],
quiz:[
{en:'This is the _____ film I have ever seen.',q:'',a:['most bad','baddest','worst','worse'],c:2,e:'bad → worse → the worst.'},
{en:'My new phone is _____ than the old one.',q:'',a:['more fast','faster','fastest','most fast'],c:1,e:'fast = הברה אחת: faster.'},
{en:'The exam was not as hard _____ I expected.',q:'',a:['than','as','that','like'],c:1,e:'not as ... as.'},
{en:'There are _____ students this year than last year.',q:'',a:['less','fewer','little','few'],c:1,e:'students ספיר: fewer.'}
]}
]},
{
id:'u11',num:11,band:'בסיס',title:'מילות יחס ומילות קישור',sub:'in, on, at, because, although, however',min:14,
goal:'לבחור מילת יחס נכונה, ולחבר שני רעיונות עם מילת קישור שמתאימה ליחס ביניהם.',
lessons:[
{id:'u11l1',t:'in, on, at ומילות מקום',min:6,
body:`<p>מילות יחס הן מילים קטנות עם השפעה גדולה: הן מופיעות בכל שאלת השלמת משפטים כמעט.</p>
<h3>זמן</h3>
<div class="table"><table><thead><tr><th class="en">Word</th><th>מתי</th><th class="en">Example</th></tr></thead><tbody>
<tr><td class="en">at</td><td>שעה מדויקת, חג</td><td class="en">at 7:00, at night, at Passover</td></tr>
<tr><td class="en">on</td><td>יום, תאריך</td><td class="en">on Monday, on May 3</td></tr>
<tr><td class="en">in</td><td>חודש, שנה, תקופה</td><td class="en">in July, in 2026, in the morning</td></tr>
<tr><td class="en">since</td><td>מנקודה בזמן עד היום</td><td class="en">since 2020</td></tr>
<tr><td class="en">for</td><td>משך</td><td class="en">for three years</td></tr>
<tr><td class="en">during</td><td>במהלך</td><td class="en">during the lesson</td></tr>
</tbody></table></div>
<h3>מקום</h3>
<p><span class="en">in</span> = בתוך (in the box, in Israel), <span class="en">on</span> = על משטח (on the table, on the wall), <span class="en">at</span> = בנקודה (at the door, at work, at the station).</p>
<h3>צירופים שכדאי לזכור</h3>
<p><span class="en">depend on, interested in, good at, afraid of, responsible for, different from, similar to, according to, because of, in order to</span></p>
<div class="tip"><strong>בבחינה</strong>אם חסרה מילת יחס, בדוק את הפועל או התואר שלפניה. <span class="en">interested</span> תמיד עם <span class="en">in</span>, <span class="en">depend</span> תמיד עם <span class="en">on</span>. אלה צירופים קבועים, לא בחירה סגנונית.</div>`,
key:['at לשעה, on ליום, in לתקופה.','since = מנקודה, for = משך.','צירופים קבועים: interested in, depend on, good at.'],
quiz:[
{en:'The meeting is _____ Tuesday morning.',q:'',a:['in','at','on','by'],c:2,e:'יום + חלק יום: on Tuesday morning.'},
{en:'She has worked here _____ 2019.',q:'',a:['for','since','during','from'],c:1,e:'since + נקודת התחלה.'},
{en:'It depends _____ the weather.',q:'',a:['of','in','on','at'],c:2,e:'depend on.'},
{en:'He is very good _____ solving problems.',q:'',a:['in','at','on','for'],c:1,e:'good at.'}
]},
{id:'u11l2',t:'מילות קישור: היחס בין שני הרעיונות',min:8,
body:`<p>מילת קישור היא לא קישוט. היא אומרת מה היחס בין שני חלקי המשפט, וזה מה שנבדק בשאלות.</p>
<div class="table"><table><thead><tr><th>יחס</th><th class="en">Words</th><th class="en">Example</th></tr></thead><tbody>
<tr><td>סיבה</td><td class="en">because, since, as, due to</td><td class="en">He left because he was tired.</td></tr>
<tr><td>תוצאה</td><td class="en">so, therefore, as a result</td><td class="en">It rained, so we stayed home.</td></tr>
<tr><td>ניגוד</td><td class="en">but, although, even though, however, whereas</td><td class="en">Although it rained, we went out.</td></tr>
<tr><td>תוספת</td><td class="en">and, also, moreover, in addition</td><td class="en">Moreover, the results were clear.</td></tr>
<tr><td>תנאי</td><td class="en">if, unless, provided that</td><td class="en">Unless you hurry, you will miss it.</td></tr>
<tr><td>מטרה</td><td class="en">to, in order to, so that</td><td class="en">She left early to catch the bus.</td></tr>
</tbody></table></div>
<h3>ההבדל שמכשיל: although מול however</h3>
<div class="ex"><span class="en">Although it was late, we kept working.</span><span class="he">although מחבר שני חלקים במשפט אחד.</span></div>
<div class="ex"><span class="en">It was late. However, we kept working.</span><span class="he">however פותח משפט חדש, עם פסיק אחריו.</span></div>
<div class="ex"><span class="en">Despite the rain, we went out.</span><span class="he">despite + שם עצם. despite the fact that + משפט.</span></div>
<div class="warn"><b>טעות נפוצה</b><span class="en">Despite it was raining</span> שגוי. <span class="en">Despite the rain</span> או <span class="en">Although it was raining</span> נכונים.</div>
<div class="tip"><strong>בבחינה</strong>בהשלמת משפטים עם מילת קישור חסרה: קרא את שני החלקים, החלט מה היחס (ניגוד? סיבה? תוצאה?), ורק אז בחר מילה. אף פעם לא לפי מה שנשמע טוב.</div>`,
key:['although + משפט, however בין משפטים, despite + שם עצם.','so = תוצאה, because = סיבה.','unless = אם לא.'],
quiz:[
{en:'_____ the high price, the product sold well.',q:'',a:['Although','Despite','However','Because'],c:1,e:'despite + שם עצם (the high price).'},
{en:'It was raining, _____ we cancelled the trip.',q:'',a:['although','because','so','unless'],c:2,e:'תוצאה: so.'},
{en:'_____ you study, you will not pass.',q:'',a:['If','Unless','Although','Because'],c:1,e:'unless = אם לא.'},
{en:'The study was small. _____, its results were significant.',q:'',a:['Although','Because','However','Moreover'],c:2,e:'ניגוד בין שני משפטים: However + פסיק.'}
]}
]},
{
id:'u12',num:12,band:'בסיס',title:'פעלים מודאליים',sub:'can, must, should, may, might, have to',min:14,
goal:'להביע יכולת, חובה, המלצה ואפשרות, ולהבדיל בין must ל־have to.',
lessons:[
{id:'u12l1',t:'can, could, may, might',min:6,
body:`<p>מודאליים הם פעלים עזר שמשנים את המשמעות של הפועל שאחריהם. הכלל החשוב: <b>אחרי מודאלי הפועל תמיד בבסיס, בלי to ובלי s</b>.</p>
<div class="table"><table><thead><tr><th class="en">Modal</th><th>משמעות</th><th class="en">Example</th></tr></thead><tbody>
<tr><td class="en">can</td><td>יכולת, רשות</td><td class="en">I can swim. Can I go?</td></tr>
<tr><td class="en">could</td><td>יכולת בעבר, בקשה מנומסת, אפשרות</td><td class="en">I could read at four. Could you help?</td></tr>
<tr><td class="en">may</td><td>אפשרות, רשות רשמית</td><td class="en">It may rain. May I come in?</td></tr>
<tr><td class="en">might</td><td>אפשרות חלשה יותר</td><td class="en">She might agree.</td></tr>
<tr><td class="en">will / would</td><td>עתיד, בקשה מנומסת</td><td class="en">Would you like tea?</td></tr>
</tbody></table></div>
<div class="warn"><b>טעויות</b><span class="en">He cans swim</span>, <span class="en">She can to swim</span>, <span class="en">I can swimming</span> — כולן שגויות. הנכון: <span class="en">He can swim</span>.</div>
<h3>הסקה: must be, can't be</h3>
<p><span class="en">He must be tired</span> = בטוח שהוא עייף. <span class="en">He can't be serious</span> = לא ייתכן. זו הסקה, לא חובה.</p>`,
key:['אחרי מודאלי: פועל בסיס, בלי to.','may/might = אפשרות.','must be = הסקה בטוחה.'],
quiz:[
{en:'She _____ speak three languages.',q:'',a:['can','cans','can to','is can'],c:0,e:'can + פועל בסיס.'},
{en:'It _____ rain later, but I am not sure.',q:'',a:['must','might','should to','can'],c:1,e:'אפשרות לא בטוחה: might.'},
{en:'He _____ be at home — his car is outside.',q:'',a:['can','must','should','might not'],c:1,e:'הסקה מהראיה: must be.'},
{en:'_____ you open the window, please?',q:'',a:['Could','Are','Do','Have'],c:0,e:'בקשה מנומסת: Could you...?'}
]},
{id:'u12l2',t:'must, have to, should',min:8,
body:`<p>שלושת המודאליים האלה מבטאים דרגות שונות של חובה והמלצה, וההבדל ביניהם נבדק.</p>
<div class="table"><table><thead><tr><th class="en">Form</th><th>משמעות</th><th class="en">Example</th></tr></thead><tbody>
<tr><td class="en">must</td><td>חובה פנימית או כללית חזקה</td><td class="en">You must wear a seatbelt.</td></tr>
<tr><td class="en">have to</td><td>חובה חיצונית, נסיבתית</td><td class="en">I have to work on Sunday.</td></tr>
<tr><td class="en">should</td><td>המלצה</td><td class="en">You should see a doctor.</td></tr>
<tr><td class="en">ought to</td><td>המלצה, קצת יותר רשמית</td><td class="en">You ought to apologize.</td></tr>
<tr><td class="en">don't have to</td><td>לא חייב (אבל מותר)</td><td class="en">You don't have to come.</td></tr>
<tr><td class="en">mustn't</td><td>אסור</td><td class="en">You mustn't smoke here.</td></tr>
</tbody></table></div>
<div class="warn"><b>ההבדל הקריטי</b><span class="en">don't have to</span> = אין חובה. <span class="en">mustn't</span> = אסור. אלה שני הפכים, לא אותו דבר, וזו שאלה חוזרת.</div>
<h3>have to בזמנים אחרים</h3>
<p>ל־must אין עבר ועתיד, ולכן משתמשים ב־have to: <span class="en">I had to leave early. You will have to wait.</span></p>
<div class="tip"><strong>בניסוח מחדש</strong>מודאליים מוחלפים לרוב במודאלי אחר עם אותה משמעות: <span class="en">You must not enter</span> = <span class="en">You are not allowed to enter</span>. <span class="en">You don't have to</span> = <span class="en">It is not necessary</span>. שווה לזכור את הזוגות האלה.</div>`,
key:['mustn\'t = אסור, don\'t have to = לא חייב.','should = המלצה.','must אין לו עבר, משתמשים ב־had to.'],
quiz:[
{en:'You _____ smoke in the hospital. It is forbidden.',q:'',a:["don't have to","mustn't","shouldn't have","needn't"],c:1,e:'אסור = mustn\'t.'},
{en:'It is Saturday, so I _____ get up early.',q:'',a:["mustn't","don't have to",'should not','cannot'],c:1,e:'אין חובה = don\'t have to.'},
{en:'You look tired. You _____ take a break.',q:'',a:['must','should','have to','may'],c:1,e:'המלצה: should.'},
{en:'I _____ leave early yesterday.',q:'',a:['must','had to','have to','should'],c:1,e:'עבר של חובה: had to.'}
]}
]}
]);
