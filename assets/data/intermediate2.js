/* שלב בינוני — יחידות 18–20: בניית מילים, אוצר מילים אקדמי, מילות קישור מתקדמות. */
window.UNITS=(window.UNITS||[]).concat([
{
id:'u18',num:18,band:'בינוני',title:'בניית מילים',sub:'קידומות וסיומות: איך מילה אחת נותנת חמש',min:14,
goal:'לזהות קידומות שוללות ומעצימות, להפוך מילה לחלק דיבר אחר, ולפתור שאלות "יצירת מילה".',
lessons:[
{id:'u18l1',t:'קידומות שמשנות משמעות',min:7,
body:`<p>קידומת יושבת לפני השורש ומשנה את המשמעות, לא את חלק הדיבר. מי שמזהה אותן יכול להבין מילה חדשה בלי לפתוח מילון.</p>
<div class="table"><table><thead><tr><th class="en">Prefix</th><th>משמעות</th><th class="en">Examples</th></tr></thead><tbody>
<tr><td class="en">un-</td><td>לא</td><td class="en">unfair, unable, unclear</td></tr>
<tr><td class="en">in- / im- / il- / ir-</td><td>לא</td><td class="en">incorrect, impossible, illegal, irregular</td></tr>
<tr><td class="en">dis-</td><td>הפוך, שלילה</td><td class="en">disagree, disappear, dishonest</td></tr>
<tr><td class="en">non-</td><td>לא, בלי</td><td class="en">nonprofit, nonverbal</td></tr>
<tr><td class="en">mis-</td><td>שגוי</td><td class="en">misunderstand, mistake</td></tr>
<tr><td class="en">over-</td><td>יותר מדי</td><td class="en">overestimate, overcrowded</td></tr>
<tr><td class="en">under-</td><td>פחות מדי</td><td class="en">undervalue, underestimate</td></tr>
<tr><td class="en">pre-</td><td>לפני</td><td class="en">preview, prehistoric</td></tr>
<tr><td class="en">post-</td><td>אחרי</td><td class="en">postgraduate, postwar</td></tr>
<tr><td class="en">re-</td><td>שוב, בחזרה</td><td class="en">rebuild, reconsider</td></tr>
<tr><td class="en">co-</td><td>ביחד</td><td class="en">cooperate, coexist</td></tr>
<tr><td class="en">sub-</td><td>מתחת, תת</td><td class="en">subconscious, subsection</td></tr>
<tr><td class="en">inter-</td><td>בין</td><td class="en">international, interact</td></tr>
<tr><td class="en">trans-</td><td>מעבר</td><td class="en">transport, transform</td></tr>
</tbody></table></div>
<div class="warn"><b>in- או un-?</b>אין כלל אמין. <span class="en">unfair</span> אבל <span class="en">incorrect</span>. הדרך היחידה היא היכרות, ולכן כדאי לזכור זוגות נפוצים: <span class="en">unable, unusual, unknown / incorrect, invisible, informal</span>.</div>
<div class="tip"><strong>בבחינה</strong>בשאלת יצירת מילה, אם השורש מוכר והקידומת לא, חפש את המשמעות לפי ההקשר: "The results were _____" — אם ההמשך אומר "and could not be used", סביר שהמילה שלילית.</div>`,
key:['un/in/im/dis/non = שלילה.','over = יותר מדי, under = פחות מדי.','re = שוב, pre/post = לפני/אחרי.'],
quiz:[
{en:'The data was _____ and could not be used.',q:'',a:['complete','incomplete','completing','completion'],c:1,e:'ההמשך אומר שלא היה אפשר להשתמש: incomplete.'},
{en:'He _____ the instructions and did the opposite.',q:'',a:['understood','misunderstood','understanding','understandable'],c:1,e:'mis- = שגוי: misunderstood.'},
{en:'The government decided to _____ the project after the criticism.',q:'',a:['consider','reconsider','consideration','considerable'],c:1,e:'re- = שוב: reconsider.'},
{en:'The room was _____ with people.',q:'',a:['crowded','overcrowded','crowd','crowding'],c:1,e:'over- = יותר מדי: overcrowded.'}
]},
{id:'u18l2',t:'סיומות שקובעות חלק דיבר',min:7,
body:`<p>כשחסרה מילה במשפט, הדבר הראשון שקובע הוא <b>איזה חלק דיבר צריך</b>. הסיומות מספרות את זה בבירור.</p>
<div class="table"><table><thead><tr><th>חלק דיבר</th><th>סיומות</th><th class="en">Example</th></tr></thead><tbody>
<tr><td>שם עצם</td><td class="en">-tion, -sion, -ment, -ness, -ity, -ance, -ence, -er, -ist, -ism</td><td class="en">decision, movement, happiness, ability</td></tr>
<tr><td>שם תואר</td><td class="en">-ous, -ful, -less, -ive, -al, -ic, -able, -ible, -ary</td><td class="en">dangerous, helpful, creative</td></tr>
<tr><td>פועל</td><td class="en">-ize, -ise, -ify, -en</td><td class="en">organize, simplify, strengthen</td></tr>
<tr><td>תואר הפועל</td><td class="en">-ly</td><td class="en">rapidly</td></tr>
</tbody></table></div>
<h3>איך פותרים שאלת יצירת מילה</h3>
<ol><li>מצא את השורש.</li><li>החלט איזה חלק דיבר המשפט דורש: אחרי the → שם עצם, אחרי is/was → שם תואר או v3, אחרי פועל → תואר הפועל.</li><li>בחר את הסיומת שמתאימה, ובדוק את השלילה אם ההקשר שלילי.</li></ol>
<div class="ex"><b>דוגמה</b><span class="en">The _____ of the results surprised the team. (analyze)</span><span class="he">אחרי the ולפני of צריך שם עצם: analysis. לא analyzation, לא analytic.</span></div>
<div class="ex"><span class="en">Her argument was extremely _____. (persuade)</span><span class="he">אחרי was + extremely צריך שם תואר: persuasive.</span></div>
<div class="warn"><b>חריגים שמופיעים</b><span class="en">strong → strength</span>, <span class="en">long → length</span>, <span class="en">high → height</span>, <span class="en">able → ability</span>, <span class="en">explain → explanation</span>, <span class="en">decide → decision</span>.</div>`,
key:['אחרי the או שם תואר שייכות → שם עצם.','אחרי is/was → שם תואר או v3.','תואר הפועל עם ly מתאר פועל.'],
quiz:[
{en:'The _____ of the experiment took two weeks. (prepare)',q:'',a:['prepare','preparation','prepared','preparative'],c:1,e:'אחרי the: שם עצם, preparation.'},
{en:'The results were highly _____. (signify)',q:'',a:['signify','significant','significance','significantly'],c:1,e:'אחרי were + highly: שם תואר, significant.'},
{en:'She spoke _____ about the problem. (clear)',q:'',a:['clear','clarity','clearly','clearness'],c:2,e:'מתאר spoke: clearly.'},
{en:'We need to _____ the process. (simple)',q:'',a:['simple','simplicity','simplify','simply'],c:2,e:'אחרי to: פועל, simplify.'}
]}
]},
{
id:'u19',num:19,band:'בינוני',title:'אוצר מילים אקדמי ושילובי מילים',sub:'המילים שמופיעות בכל קטע קריאה',min:16,
goal:'לזהות את המשפחות המילוניות הנפוצות באמירנט, ולבחור את המילה שמתחברת נכון למילה שלפניה.',
lessons:[
{id:'u19l1',t:'מילים אקדמיות שמופיעות שוב ושוב',min:8,
body:`<p>קטעי הקריאה באמירנט הם טקסטים אקדמיים פופולריים: מחקרים, בריאות, סביבה, טכנולוגיה, חינוך. יש להן אוצר מילים חוזר, וכדאי להכיר אותו.</p>
<h3>פעלים</h3>
<p><span class="en">analyze, assess, assume, conclude, conduct, confirm, consider, demonstrate, determine, establish, estimate, evaluate, examine, identify, illustrate, indicate, interpret, maintain, obtain, occur, predict, propose, provide, reveal, suggest, support, tend to</span></p>
<h3>שמות עצם</h3>
<p><span class="en">approach, aspect, assumption, benefit, consequence, evidence, factor, finding, framework, impact, issue, method, outcome, pattern, process, research, result, significant, source, trend</span></p>
<h3>תארים</h3>
<p><span class="en">significant, substantial, considerable, minor, relevant, consistent, apparent, likely, essential, complex, gradual, rapid</span></p>
<div class="ex"><b>במשפט</b><span class="en">The study found a significant association between the two factors, although the authors note that further research is needed.</span><span class="he">זו התבנית של כמעט כל קטע קריאה באמירנט: ממצא, גורם, הסתייגות.</span></div>
<div class="tip"><strong>מה באמת כדאי לשנן</strong>לא 500 מילים בודדות, אלא את <b>הפעלים שמסמנים עמדה</b>: suggest, indicate, reveal, demonstrate, conclude. הם אלה שקובעים אם השאלה תשאל "מה המחבר טוען" או "מה הוכח".</div>`,
key:['הטקסטים באמירנט אקדמיים ופופולריים.','פעלים של עמדה: suggest, indicate, reveal, conclude.','הסתייגות בסוף פסקה היא רמז לשאלת מסקנה.'],
quiz:[
{en:'The findings _____ that sleep affects memory.',q:'',a:['suggest','suggestion','suggestive','suggesting'],c:0,e:'אחרי נושא ברבים: פועל suggest.'},
{en:'The researchers _____ a survey among 200 students.',q:'',a:['conducted','conduct','conducting','conduction'],c:0,e:'עבר: conducted.'},
{en:'There is _____ evidence that the drug works.',q:'',a:['substantial','substance','substantially','substantiate'],c:0,e:'לפני שם עצם: שם תואר substantial.'},
{en:'The authors _____ that more research is needed.',q:'',a:['conclusion','conclude','conclusive','concluding'],c:1,e:'פועל בצורת בסיס אחרי נושא ברבים: conclude.'}
]},
{id:'u19l2',t:'שילובי מילים: מה שבאמת נבדק',min:8,
body:`<p>בהשלמת משפטים, לא תמיד בודקים אם המילה קיימת. בודקים אם היא <b>מתחברת</b> למילה שלפניה. זה נקרא collocation, וזה הלב של הפרק.</p>
<div class="table"><table><thead><tr><th class="en">Collocation</th><th>עברית</th></tr></thead><tbody>
<tr><td class="en">make a decision</td><td>לקבל החלטה</td></tr>
<tr><td class="en">take responsibility</td><td>לקחת אחריות</td></tr>
<tr><td class="en">draw a conclusion</td><td>להסיק מסקנה</td></tr>
<tr><td class="en">raise awareness</td><td>להעלות מודעות</td></tr>
<tr><td class="en">play a role</td><td>למלא תפקיד</td></tr>
<tr><td class="en">pose a threat</td><td>להוות איום</td></tr>
<tr><td class="en">meet the demand</td><td>לענות לביקוש</td></tr>
<tr><td class="en">reach a conclusion</td><td>להגיע למסקנה</td></tr>
<tr><td class="en">highly likely</td><td>סביר מאוד</td></tr>
<tr><td class="en">widely used</td><td>נפוץ בשימוש</td></tr>
<tr><td class="en">strongly influenced</td><td>מושפע מאוד</td></tr>
<tr><td class="en">closely related</td><td>קשור באופן הדוק</td></tr>
</tbody></table></div>
<div class="ex"><b>דוגמה לשאלה</b><span class="en">The new policy is expected to _____ a significant impact on employment.</span><span class="he">have an impact, לא do impact ולא make impact. מי שיודע את הצירוף עונה בשנייה.</span></div>
<div class="tip"><strong>איך ללמוד</strong>בכל פעם שאתה פוגש צירוף חדש, רשום אותו כיחידה אחת: "draw a conclusion", לא "draw" ו־"conclusion" בנפרד. הצירוף הוא היחידה שנבחנת.</div>`,
key:['collocation = הצירוף הקבוע, לא המילה הבודדת.','make a decision, take responsibility, have an impact.','נרשם תמיד כיחידה אחת.'],
quiz:[
{en:'The campaign aims to _____ awareness of the issue.',q:'',a:['raise','rise','lift','grow'],c:0,e:'raise awareness = להעלות מודעות. rise = לעלות מעצמו.'},
{en:'Climate change _____ a serious threat to coastal cities.',q:'',a:['makes','poses','does','gives'],c:1,e:'pose a threat = להוות איום.'},
{en:'The two variables are closely _____.',q:'',a:['relate','related','relating','relation'],c:1,e:'closely related = קשור הדוקות.'},
{en:'We need to _____ a decision by Friday.',q:'',a:['do','make','take','have'],c:1,e:'make a decision.'}
]}
]},
{
id:'u20',num:20,band:'בינוני',title:'מילות קישור מתקדמות',sub:'however, therefore, whereas, despite — ההיגיון של המשפט',min:14,
goal:'לבחור מילת קישור לפי היחס הלוגי, ולזהות מילות קישור אקדמיות בקטע קריאה.',
lessons:[
{id:'u20l1',t:'המפה המלאה',min:7,
body:`<p>בשאלות השלמת משפטים ובניסוח מחדש, מילות הקישור הן לרוב מה שמכריע. אי אפשר לבחור לפי מה שנשמע טוב, רק לפי היחס בין שני החלקים.</p>
<div class="table"><table><thead><tr><th>יחס</th><th class="en">Connectors</th></tr></thead><tbody>
<tr><td>ניגוד</td><td class="en">however, nevertheless, nonetheless, although, even though, whereas, while, despite, in spite of, on the other hand</td></tr>
<tr><td>סיבה</td><td class="en">because, since, as, due to, owing to, on account of</td></tr>
<tr><td>תוצאה</td><td class="en">therefore, thus, consequently, as a result, hence, accordingly</td></tr>
<tr><td>תוספת</td><td class="en">moreover, furthermore, in addition, additionally, similarly, likewise</td></tr>
<tr><td>דוגמה</td><td class="en">for example, for instance, such as, namely, specifically</td></tr>
<tr><td>הדגשה</td><td class="en">indeed, in fact, particularly, especially</td></tr>
<tr><td>סיכום</td><td class="en">in conclusion, overall, in summary, to sum up</td></tr>
<tr><td>הסתייגות</td><td class="en">although, admittedly, to some extent, in part</td></tr>
</tbody></table></div>
<h3>שלושת הזוגות שמבלבלים</h3>
<div class="ex"><span class="en">because / because of</span><span class="he">because + משפט, because of + שם עצם.</span></div>
<div class="ex"><span class="en">although / despite</span><span class="he">although + משפט, despite + שם עצם (או ing).</span></div>
<div class="ex"><span class="en">so / such</span><span class="he">so + שם תואר (so difficult), such + שם עצם (such a difficult test).</span></div>
<div class="tip"><strong>בבחינה</strong>כשחסרה מילת קישור, כסה אותה וקרא: האם החלק השני מנוגד לראשון, נובע ממנו, או מוסיף לו? התשובה קובעת את המילה, לא ההרגל.</div>`,
key:['בחירה לפי היחס הלוגי, לא לפי צליל.','because/although + משפט, because of/despite + שם עצם.','so + תואר, such + שם עצם.'],
quiz:[
{en:'The sample was small; _____, the conclusions were tentative.',q:'',a:['therefore','however','moreover','similarly'],c:0,e:'המסקנות נבעו מהמדגם הקטן: therefore.'},
{en:'_____ the limited budget, the team completed the project.',q:'',a:['Although','Despite','Because','Whereas'],c:1,e:'despite + שם עצם.'},
{en:'The drug is effective; _____, it has side effects.',q:'',a:['therefore','however','moreover','thus'],c:1,e:'ניגוד בין שני המשפטים: however.'},
{en:'Sales rose sharply. _____, profits increased.',q:'',a:['Nevertheless','Consequently','Although','Whereas'],c:1,e:'תוצאה: Consequently.'}
]},
{id:'u20l2',t:'מבנים אקדמיים שכדאי לזהות',min:7,
body:`<p>יש כמה מבנים תחביריים שמופיעים בטקסטים אקדמיים שוב ושוב, וברגע שמזהים אותם, המשפט מפסיק להיות מאיים.</p>
<h3>הפיכת סדר לניגוד: whereas / while</h3>
<div class="ex"><span class="en">Whereas the first group improved, the second showed no change.</span><span class="he">השוואה בין שני דברים מנוגדים. whereas תמיד מחבר שני משפטים שלמים.</span></div>
<h3>מבנה מודגש: not only ... but also</h3>
<div class="ex"><span class="en">The policy was not only expensive but also ineffective.</span><span class="he">שתי תכונות שליליות, לא ניגוד. טעות נפוצה היא לבחור but also אחרי not only כניגוד.</span></div>
<h3>מבנה של מסקנה: given / considering</h3>
<div class="ex"><span class="en">Given the evidence, the conclusion seems reasonable.</span><span class="he">given = בהינתן. תמיד לפני שם עצם.</span></div>
<h3>שלילה כפולה והסתייגות</h3>
<ul><li><span class="en">It is not unlikely that...</span> = סביר ש...</li><li><span class="en">Few studies have examined...</span> = מעט מאוד מחקרים בדקו (כלומר: יש חוסר)</li><li><span class="en">The evidence is far from conclusive.</span> = הממצאים רחוקים מלהכריע</li><li><span class="en">This does not necessarily mean...</span> = זה לא בהכרח אומר</li></ul>
<div class="tip"><strong>בשאלות מסקנה</strong>הסתייגות בטקסט ("tends to", "in some cases", "may") היא לא רעש. היא בדיוק מה שהופך תשובה למדויקת או לשגויה. תשובה שנשמעת נחרצת מדי לרוב שגויה.</div>`,
key:['whereas/while = ניגוד בין שני משפטים.','not only ... but also = תוספת, לא ניגוד.','הסתייגות (may, tends to) היא מידע, לא רעש.'],
quiz:[
{en:'_____ the first study found a link, the second found none.',q:'',a:['Because','Whereas','Therefore','Moreover'],c:1,e:'ניגוד בין שני ממצאים: Whereas.'},
{en:'The treatment was not only cheap but also _____.',q:'',a:['expensive','effective','costly','unaffordable'],c:1,e:'not only ... but also מוסיף תכונה נוספת, לא מנוגדת.'},
{en:'_____ the data available, the hypothesis cannot be confirmed.',q:'',a:['Given','Although','Despite','Whereas'],c:0,e:'given = בהינתן.'},
{en:'The results are far from _____.',q:'',a:['conclude','conclusive','conclusion','conclusively'],c:1,e:'far from + שם תואר: conclusive.'}
]}
]}
]);
