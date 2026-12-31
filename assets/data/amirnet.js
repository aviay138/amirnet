/* שלב אמירנט — יחידות 21–25: שלושת סוגי השאלות, הפרקים הניסיוניים, אסטרטגיית בחינה. */
window.UNITS=(window.UNITS||[]).concat([
{
id:'u21',num:21,band:'אמירנט',title:'השלמת משפטים',sub:'12 מתוך 23 השאלות בבחינה הן מהסוג הזה',min:18,
goal:'לקרוא משפט עם חוסר, לזהות את הרמז שמכריע, ולבחור בין ארבע אפשרויות דומות.',
lessons:[
{id:'u21l1',t:'איך בנויה השאלה ומה הרמז',min:9,
body:`<p>בכל אחת משתים־עשרה שאלות ההשלמה יש משפט באנגלית עם מילה חסרה, וארבע אפשרויות. לא מחפשים את המילה היפה: מחפשים את המילה שהופכת את המשפט ל<b>הגיוני</b>.</p>
<h3>ארבעה סוגי רמזים</h3>
<div class="ex"><b>1. הגדרה בתוך המשפט</b><span class="en">The scientist was so _____ that she checked every measurement three times.</span><span class="he">החלק שאחרי so מסביר את החסר: מי שבודק שלוש פעמים הוא קפדן. meticulous.</span></div>
<div class="ex"><b>2. ניגוד</b><span class="en">Although the instructions were _____, most students completed the task easily.</span><span class="he">although מבטיח ניגוד: אם הסטודנטים הסתדרו בקלות, ההוראות היו ברורות. clear.</span></div>
<div class="ex"><b>3. סיבה ותוצאה</b><span class="en">The heavy rain _____ the game, so the players went home.</span><span class="he">so = תוצאה. הגשם עצר את המשחק: cancelled.</span></div>
<div class="ex"><b>4. שילוב מילים</b><span class="en">The new law is expected to _____ a major impact on housing prices.</span><span class="he">have an impact. אף אחת מהאפשרויות האחרות לא מתחברת ל־impact.</span></div>
<h3>שיטת העבודה: ארבעה צעדים</h3>
<ol><li>קרא את המשפט עד הסוף, גם מעבר לחסר.</li><li>סמן את מילת הקישור או את החלק שמסביר.</li><li>נחש את המשמעות בעברית, לפני שאתה מסתכל על האפשרויות.</li><li>בחר את האפשרות שהמשמעות שלה זהה לניחוש שלך, ובדוק התאמה דקדוקית.</li></ol>
<div class="warn"><b>אל תבחר לפי היכרות</b>אם מילה מוכרת לך מאוד, זה לא סימן שהיא נכונה. הבחינה בנויה כך שמילה מוכרת תהיה לפעמים כמעט נכונה אבל לא מתאימה להקשר.</div>`,
key:['ארבעה רמזים: הגדרה, ניגוד, סיבה־תוצאה, שילוב מילים.','קוראים את כל המשפט לפני שמסתכלים על האפשרויות.','מילה מוכרת היא לא סימן לתשובה נכונה.'],
quiz:[
{en:'The report was so _____ that even experts could not follow it.',q:'',a:['clear','complex','brief','accurate'],c:1,e:'even experts could not follow it → complex.'},
{en:'Although the medicine is effective, it is not entirely _____.',q:'',a:['harmful','safe','cheap','available'],c:1,e:'Although = ניגוד: יעיל אבל לא בטוח לגמרי.'},
{en:'The company decided to _____ the plan because of the high costs.',q:'',a:['abandon','approve','expand','announce'],c:0,e:'בגלל עלויות גבוהות → לנטוש את התוכנית.'},
{en:'Volunteers _____ a key role in the success of the program.',q:'',a:['make','play','do','take'],c:1,e:'play a role = למלא תפקיד.'}
]},
{id:'u21l2',t:'מלכודות ואיך מזהים אותן',min:9,
body:`<p>ארבע האפשרויות נכתבות כדי ששלוש מהן ייראו סבירות. אלה ארבע המלכודות שחוזרות.</p>
<h3>1. מילה קרובה במשמעות אבל לא מתאימה</h3>
<div class="ex"><span class="en">The researchers _____ the data carefully before publishing. (examined / estimated / established / eliminated)</span><span class="he">estimated ו־established קרובות בתחום אבל לא מתחברות ל־data before publishing. examined היא המדויקת.</span></div>
<h3>2. מילה נכונה מבחינת משמעות, שגויה מבחינת דקדוק</h3>
<div class="ex"><span class="en">The findings were _____ across all three groups. (consistency / consistent / consistently / consist)</span><span class="he">אחרי were צריך שם תואר: consistent. זו שאלה שנפתרת לפי דקדוק בלבד.</span></div>
<h3>3. מילה עם קונוטציה הפוכה</h3>
<div class="ex"><span class="en">The new policy was widely _____ by the public, who saw it as unfair. (praised / criticized / ignored / accepted)</span><span class="he">unfair מסמן ביקורת: criticized. praised היא ההפך.</span></div>
<h3>4. מילת קישור לא נכונה</h3>
<div class="ex"><span class="en">The drug reduces pain; _____, it does not cure the disease. (therefore / however / moreover / thus)</span><span class="he">שני חלקים מנוגדים: however.</span></div>
<h3>איך מתאמנים נכון</h3>
<p>בכל שאלה שטעית, כתוב לעצמך משפט אחד: מה היה הרמז. לא "טעיתי", אלא "פספסתי את although". אחרי עשרים שאלות תתחיל לזהות את הרמז אוטומטית, וזה מה שמקצר את הזמן מ־60 שניות ל־20.</p>
<div class="tip"><strong>קצב</strong>בבחינה יש 4 דקות לפרק של 4 שאלות. כלומר דקה לשאלה. אם שאלה לא נפתרת תוך 40 שניות, סמן תשובה סבירה, סמן בדגל, ועבור הלאה. עדיף לחזור בסוף הפרק מאשר לאחר.</div>`,
key:['ארבע מלכודות: קרוב במשמעות, שגוי בדקדוק, קונוטציה הפוכה, קישור שגוי.','אחרי טעות, רושמים את הרמז שפספסו.','דקה לשאלה, ואז ממשיכים.'],
quiz:[
{en:'The results were _____ across all groups.',q:'',a:['consistency','consistent','consistently','consist'],c:1,e:'אחרי were: שם תואר.'},
{en:'The proposal was _____ rejected, with not a single vote in favor.',q:'',a:['slightly','unanimously','partially','temporarily'],c:1,e:'not a single vote in favor → unanimously.'},
{en:'The system is efficient; _____, it is expensive to maintain.',q:'',a:['therefore','however','thus','moreover'],c:1,e:'ניגוד: however.'},
{en:'Scientists have not yet _____ the cause of the disease.',q:'',a:['identified','identification','identifying','identify'],c:0,e:'אחרי have not yet: v3, identified.'}
]}
]},
{
id:'u22',num:22,band:'אמירנט',title:'ניסוח מחדש',sub:'שש שאלות שדורשות אותו תוכן, מילים אחרות',min:18,
goal:'לזהות איזו אפשרות מעבירה בדיוק את המשמעות של המשפט המקורי, ולפסול את השאר.',
lessons:[
{id:'u22l1',t:'מה נשמר ומה משתנה',min:9,
body:`<p>בשאלת ניסוח מחדש יש משפט, וארבע אפשרויות. אחת מהן אומרת <b>בדיוק את אותו דבר</b>. שלוש אומרות משהו קרוב אבל שונה. השאלה בודקת אם אתה מבחין בין "קרוב" ל"זהה".</p>
<h3>מה יכול להשתנות</h3>
<ul><li>קול: פעיל → סביל</li><li>סדר: סיבה לפני תוצאה, או להיפך</li><li>מילים נרדפות: <span class="en">difficult → hard</span></li><li>שלילה כפולה: <span class="en">not unusual = common</span></li><li>השוואה הפוכה: <span class="en">A is bigger than B = B is smaller than A</span></li></ul>
<h3>מה אסור שישתנה</h3>
<ul><li>מי עשה מה (אלא אם זה עבר לסביל בלי לשנות את המשמעות)</li><li>מידת הוודאות: <span class="en">may</span> הוא לא <span class="en">will</span></li><li>הכמות: <span class="en">most</span> הוא לא <span class="en">all</span></li><li>הזמן: <span class="en">has been</span> הוא לא <span class="en">was</span></li><li>הסיבתיות: <span class="en">because</span> הוא לא <span class="en">although</span></li></ul>
<div class="ex"><b>דוגמה</b><span class="en">Original: Few participants reported side effects.</span><span class="he">המילה few = מעט מאוד, כלומר כמעט אף אחד. ניסוח נכון: Almost no participants reported side effects. ניסוח שגוי: Some participants reported side effects. או: Most participants reported no side effects.</span></div>
<h3>שיטת העבודה</h3>
<ol><li>מצא את המילה הקריטית במשפט המקורי: few, rarely, unlikely, only, must, tend to.</li><li>נסח לעצמך בעברית מה המשפט אומר, בקצרה.</li><li>פסול אפשרות שמשנה את המילה הקריטית.</li><li>בדוק שהנשארת באמת אומרת את אותו דבר, לא רק נשמעת טוב.</li></ol>
<div class="tip"><strong>רמז</strong>אם שתי אפשרויות נשמעות נכונות, כנראה שאחת מהן משנה מידת ודאות או כמות. שם נמצא ההבדל.</div>`,
key:['הניסוח הנכון אומר בדיוק אותו דבר.','מילות מידה (few, most, may, must) הן נקודת ההבדל.','פסילה מהירה של אפשרויות שמשנות זמן או כמות.'],
quiz:[
{en:'Original: The team rarely finishes before midnight.',q:'איזה ניסוח זהה?',a:['The team usually finishes after midnight.','The team never finishes before midnight.','The team always finishes at midnight.','The team sometimes finishes before midnight.'],c:0,e:'rarely = לעיתים רחוקות. "usually finishes after midnight" שומר על אותה משמעות. never חזק מדי.'},
{en:'Original: Not all students passed the exam.',q:'',a:['No students passed.','Some students did not pass.','All students failed.','Most students passed easily.'],c:1,e:'not all = לא כולם, כלומר חלק לא עברו. no students חזק מדי.'},
{en:'Original: The drug may reduce pain.',q:'',a:['The drug reduces pain.','The drug will reduce pain.','The drug possibly reduces pain.','The drug does not reduce pain.'],c:2,e:'may = אפשרות: possibly. reduces בלי may חזק מדי.'},
{en:'Original: Unlike her brother, Dana enjoys public speaking.',q:'',a:['Dana and her brother both enjoy it.','Dana enjoys it; her brother does not.','Her brother enjoys it; Dana does not.','Neither of them enjoys it.'],c:1,e:'unlike = בשונה מ. דנה נהנית, אחיה לא.'}
]},
{id:'u22l2',t:'ארבעה סוגי מסיחים',min:9,
body:`<p>כשמזהים את סוג המסיח, אפשר לפסול אותו בשניות.</p>
<h3>1. היפוך (reversal)</h3>
<p>אותן מילים, יחס הפוך. <span class="en">X causes Y</span> → <span class="en">Y causes X</span>. או <span class="en">more than</span> → <span class="en">less than</span>.</p>
<h3>2. הקצנה (overstatement)</h3>
<p>מילה חזקה מדי: <span class="en">often → always</span>, <span class="en">some → all</span>, <span class="en">may → will</span>, <span class="en">difficult → impossible</span>.</p>
<h3>3. החלשה (understatement)</h3>
<p>מילה חלשה מדי: <span class="en">must → should</span>, <span class="en">all → many</span>, <span class="en">proves → suggests</span>.</p>
<h3>4. שינוי נושא (topic shift)</h3>
<p>האפשרות נשמעת נכונה, אבל מדברת על משהו אחר ממה שהמשפט אמר. למשל המשפט מדבר על <b>מחיר</b> והאפשרות על <b>איכות</b>.</p>
<div class="ex"><b>תרגיל מהיר</b><span class="en">Original: The new method is considerably faster than the previous one.</span><span class="he">Reversal: The previous method is faster. Overstatement: The new method is the fastest ever developed. Correct: The previous method is significantly slower.</span></div>
<h3>הכלל שמקצר הכל</h3>
<p>שאלו על כל אפשרות: <b>האם המשפט המקורי עדיין נכון אם האפשרות נכונה?</b> אם יש רגע שבו האפשרות נכונה והמקור שגוי, זו לא התשובה. שקילות עובדת לשני הכיוונים, תמיד.</p>
<div class="tip"><strong>זמן</strong>6 דקות ל־3 שאלות = 2 דקות לשאלה. זה הזמן הכי נדיב בבחינה, ואל תמהר בו: כאן אפשר להרוויח נקודות בקור רוח.</div>`,
key:['ארבעה מסיחים: היפוך, הקצנה, החלשה, שינוי נושא.','שקילות חייבת לעבוד בשני הכיוונים.','2 דקות לשאלה — הזמן הנדיב בבחינה.'],
quiz:[
{en:'Original: Some researchers doubt the findings.',q:'איזה ניסוח זהה?',a:['All researchers doubt the findings.','Not all researchers accept the findings.','No researcher accepts the findings.','Most researchers reject the findings.'],c:1,e:'some doubt = not all accept. כל השאר הקצנה.'},
{en:'Original: You must submit the form by Friday.',q:'',a:['You should submit the form by Friday.','You are required to submit the form by Friday.','You may submit the form by Friday.','You can submit the form after Friday.'],c:1,e:'must = required. should ו־may מחלישים.'},
{en:'Original: The study suggests a link between the two factors.',q:'',a:['The study proves a link.','The study indicates a possible link.','The study denies any link.','The study ignores the link.'],c:1,e:'suggests = indicates, לא proves.'},
{en:'Original: Prices rose less than expected.',q:'',a:['Prices fell.','Prices rose more than expected.','The increase was smaller than predicted.','Prices did not change.'],c:2,e:'less than expected = smaller than predicted.'}
]}
]},
{
id:'u23',num:23,band:'אמירנט',title:'הבנת הנקרא',sub:'קטע אחד, חמש שאלות, 15 דקות',min:20,
goal:'לקרוא קטע אקדמי בשיטה, ולענות על חמישה סוגי שאלות בלי לחזור על הקריאה.',
lessons:[
{id:'u23l1',t:'שיטת הקריאה שחסכה הכי הרבה זמן',min:10,
body:`<p>הפרק הארוך בבחינה: קטע של 350–500 מילים וחמש שאלות, 15 דקות. מי שקורא את הקטע פעמיים מבזבז זמן. השיטה עובדת אחרת.</p>
<h3>שלושה מעברים</h3>
<ol><li><b>מעבר ראשון (2 דקות):</b> קרא רק את המשפט הראשון של כל פסקה. זה נותן את מבנה הקטע: מה הנושא, ואיך הוא מתפתח.</li><li><b>מעבר שני (2 דקות):</b> קרא את השאלות, וסמן את מילות המפתח בכל שאלה (מי, מה, לפי הפסקה, מסקנה).</li><li><b>מעבר שלישי (10 דקות):</b> ענה שאלה אחר שאלה, וחזור רק לפסקה שמכילה את התשובה.</li></ol>
<h3>איך מזהים איפה התשובה</h3>
<p>שאלות הולכות בסדר הקטע. שאלה 1 לרוב בפסקה הראשונה, שאלה 5 בסוף. זה לא כלל מוחלט אבל בדרך כלל נכון, ומקצר חיפוש.</p>
<h3>מילות איתות בתוך הקטע</h3>
<div class="table"><table><thead><tr><th class="en">Signal</th><th>מה שאחריו</th></tr></thead><tbody>
<tr><td class="en">However, Nevertheless</td><td>ניגוד, לרוב העמדה האמיתית של המחבר</td></tr>
<tr><td class="en">For example, such as</td><td>פרט שתומך בטענה שלפניו</td></tr>
<tr><td class="en">Therefore, thus</td><td>מסקנה</td></tr>
<tr><td class="en">Researchers found</td><td>ממצא מחקרי, לרוב התשובה לשאלת פרט</td></tr>
<tr><td class="en">Some argue ... others claim</td><td>ויכוח, ושאלת מסקנה תשאל מי צודק או מה המשותף</td></tr>
</tbody></table></div>
<div class="tip"><strong>עצה אחת ששווה נקודות</strong>אל תקרא את הקטע כאילו הוא מבחן ידע. אתה לא צריך להבין כל מילה. אתה צריך לענות על חמש שאלות. מילה לא מוכרת באמצע משפט לא חייבת לעצור אותך.</div>`,
key:['שלושה מעברים: מבנה, שאלות, מענה.','שאלות הולכות בסדר הקטע.','However ו־Therefore מסמנים את העמדה.'],
quiz:[
{en:'In a reading section, the best first step is to:',q:'',a:['translate every sentence','read the first sentence of each paragraph','memorize vocabulary','answer without reading'],c:1,e:'קריאת המשפט הראשון בכל פסקה נותנת את מבנה הקטע בזמן קצר.'},
{en:'Which word usually signals the author\'s real position?',q:'',a:['For example','However','Such as','In addition'],c:1,e:'However מסמן ניגוד, ולרוב אחריו העמדה המרכזית.'},
{en:'Questions in the reading section usually follow:',q:'',a:['random order','the order of the passage','alphabetical order','difficulty order'],c:1,e:'לרוב לפי סדר הופעת המידע בקטע.'},
{en:'A word you do not know in the middle of a sentence should:',q:'',a:['stop your reading','be looked up mentally','not stop you if the meaning is clear from context','always be guessed as negative'],c:2,e:'אם המשמעות ברורה מההקשר, ממשיכים.'}
]},
{id:'u23l2',t:'חמשת סוגי השאלות',min:10,
body:`<p>חמש שאלות בפרק, ולרוב חמישה סוגים. לכל אחד שיטה משלו.</p>
<h3>1. רעיון מרכזי (main idea)</h3>
<p>התשובה חייבת לכסות את כל הקטע, לא פסקה אחת. תשובה נכונה היא לרוב רחבה ומדויקת; מסיחים לרוב צרים מדי (פרט אחד) או רחבים מדי (נושא כללי).</p>
<div class="ex"><span class="en">The passage is mainly about...</span><span class="he">אם התשובה מתארת רק את הפסקה השנייה, היא לא הרעיון המרכזי.</span></div>
<h3>2. פרט (detail)</h3>
<p>התשובה כתובה בקטע, כמעט בניסוח אחר. חפש את המילה המרכזית של השאלה בקטע, וקרא את המשפט שמסביבה. לא להסיק, לא להוסיף.</p>
<h3>3. מסקנה (inference)</h3>
<p>התשובה לא כתובה במפורש אבל נובעת בהכרח. מילות רמז: <span class="en">suggests, implies, can be inferred, likely</span>. מסקנה טובה היא תמיד הצעד הקטן ביותר מהטקסט, לא קפיצה.</p>
<div class="ex"><span class="en">The passage notes that the sample included only young adults. → It can be inferred that the findings may not apply to older people.</span></div>
<h3>4. משמעות מילה בהקשר</h3>
<p>לא המילון. מה המילה אומרת <b>במשפט הזה</b>. חזור למשפט, החלף את המילה בכל אחת מהאפשרויות, ובדוק מה שומר על ההגיון.</p>
<h3>5. מטרה או טון</h3>
<p><span class="en">The author's main purpose is to...</span> האפשרויות לרוב: להציג מחקר, לערער על טענה, להסביר תופעה, להמליץ על מדיניות. חפש את הפועל בפסקה האחרונה: <span class="en">suggests, warns, calls for, concludes</span>.</p>
<div class="warn"><b>מלכודת נפוצה</b>תשובה שנשמעת נכונה אבל מופיעה בקטע כדעה של מישהו שהמחבר חולק עליו. תמיד בדוק <b>של מי</b> הדעה.</div>`,
key:['main idea: כיסוי של כל הקטע.','detail: כתוב בקטע, לא מוסק.','inference: צעד קטן אחד מהטקסט.'],
quiz:[
{en:'"It can be inferred from the passage that..." means the answer is:',q:'',a:['written word for word','a small logical step beyond the text','the author\'s opinion only','not supported by the text'],c:1,e:'מסקנה = צעד קטן שמתחייב מהטקסט.'},
{en:'A main idea answer should cover:',q:'',a:['one detail','the whole passage','the first sentence','the author\'s biography'],c:1,e:'רעיון מרכזי מכסה את כל הקטע.'},
{en:'For a vocabulary-in-context question, you should:',q:'',a:['use the dictionary meaning','replace the word and check the sentence logic','choose the most common meaning','skip the sentence'],c:1,e:'משמעות בהקשר נבדקת בהחלפה.'},
{en:'The author\'s main purpose is usually found by looking at:',q:'',a:['the title only','the concluding paragraph','the first word','the number of paragraphs'],c:1,e:'הפסקה האחרונה מסמנת לרוב את המטרה.'}
]}
]},
{
id:'u24',num:24,band:'אמירנט',title:'הפרקים הניסיוניים',sub:'דקדוק בהקשר, יצירת מילה, האזנה וכתיבה',min:16,
goal:'להכיר את ארבעת סוגי הפרקים הניסיוניים ואת מטלת הכתיבה, ולדעת איך להתנהג בהם.',
lessons:[
{id:'u24l1',t:'דקדוק בהקשר ויצירת מילה',min:8,
body:`<p>שני פרקים ניסיוניים בסוף הבחינה, מתוך ארבעה סוגים אפשריים, או מטלת כתיבה אחת. הם לא מורידים מהציון, ותשובה נכונה יכולה להוסיף עד שתי נקודות. כלומר: אין מה להפסיד, ויש מה להרוויח.</p>
<h3>דקדוק בהקשר</h3>
<p>משפט עם חוסר, והאפשרויות הן צורות דקדוקיות של אותה מילה או של מילים קרובות.</p>
<div class="ex"><span class="en">The report, which _____ last week, was widely discussed. (publish / was published / publishing / publishes)</span><span class="he">פסוקית זיקה סבילה: was published.</span></div>
<h3>מה נבדק</h3>
<ul><li>הסכמה: <span class="en">he go / he goes</span></li><li>זמן: <span class="en">has been / was</span></li><li>סביל: <span class="en">was published</span></li><li>מילות יחס: <span class="en">depend on</span></li><li>כינויי זיקה: <span class="en">who / which / whose</span></li></ul>
<h3>יצירת מילה</h3>
<p>השורש נתון בסוגריים, וצריך לבחור את הצורה הנכונה. השיטה מיחידה 18: מצא איזה חלק דיבר המשפט דורש, ואז בחר סיומת.</p>
<div class="ex"><span class="en">The _____ of the results surprised the team. (analyze) → analysis</span></div>
<div class="tip"><strong>אסטרטגיה</strong>בשני הסוגים האלה אין קנס. גם אם אתה לא בטוח, סמן את האפשרות שהדקדוק שלה מסתדר עם המשפט. בדיקה של נושא־פועל היא לרוב מספיקה.</div>`,
key:['דקדוק בהקשר: אותה מילה, צורות שונות.','יצירת מילה: קודם חלק הדיבר, אחר כך הסיומת.','בפרקים ניסיוניים אין קנס על טעות.'],
quiz:[
{en:'The bridge, which _____ in 1932, is still in use.',q:'',a:['built','was built','building','builds'],c:1,e:'סביל בעבר בפסוקית זיקה: was built.'},
{en:'Her _____ of the problem was surprisingly accurate. (analyze)',q:'',a:['analyze','analysis','analytic','analytically'],c:1,e:'אחרי Her: שם עצם, analysis.'},
{en:'The team has _____ working on the project for months.',q:'',a:['be','been','being','is'],c:1,e:'has been + ing.'},
{en:'The decision depends _____ the final budget.',q:'',a:['of','on','in','to'],c:1,e:'depend on.'}
]},
{id:'u24l2',t:'האזנה ומטלת כתיבה',min:8,
body:`<p>שני סוגים נוספים שמופיעים כפרקים ניסיוניים, ואחד מהם יכול להיות מטלת כתיבה של 12 דקות.</p>
<h3>השלמת קטע שמע</h3>
<p>שומעים קטע קצר ומוסיפים את המילה החסרה במשפט. זה מבחן של אוצר מילים ואוזן, אבל גם של הקשר: המשפט סביב החסר מגביל את האפשרויות מאוד.</p>
<h3>שאלות על הרצאה או שיחה</h3>
<p>שומעים הרצאה קצרה ועונים על שאלות: מה הנושא, מה הסיבה, מה המסקנה. אותן שיטות כמו בקטע קריאה, רק שאין אפשרות לחזור לטקסט. לכן רושמים מילות מפתח תוך כדי האזנה.</p>
<h3>מטלת כתיבה (12 דקות)</h3>
<p>מטלה אחת, לרוב תגובה קצרה לשאלה או השלמת פסקה. מה שנבדק: מבנה, דקדוק בסיסי, ובהירות. לא סגנון.</p>
<div class="ex"><b>מבנה שעובד ל־12 דקות</b><span class="en">1. Sentence stating your position. 2. One reason with an example. 3. One more reason or a short contrast. 4. Closing sentence.</span><span class="he">ארבעה משפטים, 60–90 מילים. זה מספיק.</span></div>
<div class="warn"><b>מה לא לעשות</b>לא לכתוב פסקה אחת ארוכה בלי סימני פיסוק, ולא לנסות להשתמש במבנים שלא שולטים בהם. מטלה קצרה וברורה עדיפה על ניסיון להרשים.</div>
<div class="tip"><strong>לזכור</strong>הפרקים האלה נועדו לבדוק מיומנויות שמאל״ו מתכנן להוסיף לבחינה בעתיד. הם לא נספרים לרעה, ולכן הזמן הכי טוב להשקיע בהם הוא אם נשאר לך זמן בסוף הבחינה.</div>`,
key:['האזנה: ההקשר מגביל את המילה החסרה.','כתיבה: ארבעה משפטים עם מבנה ברור.','בלי סיכון: אין קנס בפרקים האלה.'],
quiz:[
{en:'In a listening completion task, the missing word is usually limited by:',q:'',a:['the speaker\'s accent','the grammar and meaning of the sentence','the number of options','the length of the recording'],c:1,e:'המשפט עצמו מגביל את האפשרויות.'},
{en:'A 12-minute writing task is best organized as:',q:'',a:['one long paragraph','position, reason, example, closing','a list of ideas','a summary of the passage'],c:1,e:'מבנה של ארבעה חלקים עובד בזמן קצר.'},
{en:'Answers in the pilot sections:',q:'',a:['can lower your score','do not lower your score','are ignored completely','replace a core section'],c:1,e:'טעות לא מורידה; תשובה נכונה יכולה להוסיף עד 2 נקודות.'},
{en:'While listening to a lecture, you should:',q:'',a:['write every word','note key terms and the conclusion','translate in your head','ignore the first minute'],c:1,e:'מילות מפתח ומסקנה — לא תמלול.'}
]}
]},
{
id:'u25',num:25,band:'אמירנט',title:'אסטרטגיית בחינה',sub:'איך לנהל 39 דקות, ולמה ניחוש הוא חובה',min:14,
goal:'לנהל את הזמן בפרקים, להבין איך עובד הציון האדפטיבי, ולהכיר את יום הבחינה.',
lessons:[
{id:'u25l1',t:'ניהול זמן ואדפטיביות',min:7,
body:`<p>הבחינה קצרה אבל הציון שלה תלוי בניהול. אלה הכללים ששווים נקודות.</p>
<h3>הזמן</h3>
<div class="table"><table><thead><tr><th>פרק</th><th>שאלות</th><th>זמן</th><th>לשאלה</th></tr></thead><tbody>
<tr><td>השלמת משפטים</td><td>4</td><td>4 דק׳</td><td>דקה</td></tr>
<tr><td>קטע קריאה</td><td>5</td><td>15 דק׳</td><td>3 דקות</td></tr>
<tr><td>ניסוח מחדש</td><td>3</td><td>6 דק׳</td><td>2 דקות</td></tr>
</tbody></table></div>
<h3>אדפטיביות: מה זה אומר בשבילך</h3>
<p>המערכת מעריכה את רמתך אחרי כל פרק ובוחרת את הבא בהתאם. המשמעות המעשית: <b>הפרקים ישתנו תוך כדי הבחינה</b>. אם פתאום הפרק נראה קשה יותר, זה לא בגלל שנכשלת, זה בגלל שהמערכת מבינה שאתה חזק. ואם הוא נראה קל יותר, זה לא סימן רע.</p>
<h3>אסטרטגיית ניחוש</h3>
<p>שאלה ללא תשובה נחשבת שגויה. לכן: <b>בכל שאלה סמן תשובה</b>. אבל לא באקראי: פסול קודם את מה שברור לך שהוא שגוי, ואז בחר בין הנשארות. גם 50% עדיף מ־0%.</p>
<h3>בתוך הפרק</h3>
<p>אפשר לחזור לשאלות, לשנות תשובות, ולדלג. נצל את זה: שאלה שנתקעת עליה — סמן תשובה סבירה, המשך, וחזור בסוף הפרק אם נשאר זמן.</p>
<div class="warn"><b>אין מעבר בין פרקים</b>כשהפרק נגמר, אי אפשר לחזור אליו. לכן 30 השניות האחרונות של כל פרק הן לבדיקה: כל שאלה מסומנת? כל תשובה סבירה?</div>`,
key:['דקה לשאלת השלמה, 2 דקות לניסוח, 3 דקות לשאלת קריאה.','הבחינה אדפטיבית: הפרקים משתנים לפי הביצועים.','בכל שאלה מסמנים תשובה — אין קנס.'],
quiz:[
{en:'You have 15 minutes for a reading section with 5 questions. That is about:',q:'',a:['1 minute per question','2 minutes per question','3 minutes per question','5 minutes per question'],c:2,e:'15 לחלק ל־5 = 3 דקות.'},
{en:'If a section feels harder than the previous one, it probably means:',q:'',a:['you are failing','the system estimated you can handle harder questions','the test is broken','you should guess randomly'],c:1,e:'הבחינה אדפטיבית ומעלה רמה כשאתה מצליח.'},
{en:'Leaving a question unanswered is:',q:'',a:['better than guessing','counted as wrong','not counted','counted as half'],c:1,e:'שאלה בלי תשובה = שגויה.'},
{en:'Can you return to a previous section?',q:'',a:['Yes, at any time','Only in reading','No','Only if time remains'],c:2,e:'אי אפשר לחזור לפרק שהסתיים.'}
]},
{id:'u25l2',t:'יום הבחינה ותוכנית העבודה',min:7,
body:`<p>הבחינה עצמה היא חמישים דקות. מה שקובע את הציון הוא מה שעשית בשבועות שלפני.</p>
<h3>תוכנית שלושה שבועות</h3>
<div class="table"><table><thead><tr><th>שבוע</th><th>מה עושים</th></tr></thead><tbody>
<tr><td>1</td><td>היחידות של היסוד והבסיס. שיעור ביום, וחזרה על מה שטעית בו.</td></tr>
<tr><td>2</td><td>היחידות של הבינוני, ותרגול יומי של השלמת משפטים וניסוח מחדש.</td></tr>
<tr><td>3</td><td>שתי סימולציות מלאות, וחזרה ממוקדת בסוג השאלה החלש ביותר.</td></tr>
</tbody></table></div>
<h3>לפני הבחינה</h3>
<ul><li>התנסה במבחני ההתנסות הרשמיים של מאל״ו, כדי להכיר את הממשק. הם לא מחשבים ציון אבל מרגילים את היד.</li><li>ודא מראש איך מגיעים למרכז הבחינה. איחור = אי אפשר להיבחן.</li><li>קח איתך רק תעודה מזהה, עיפרון ומחק. טלפון ושעון חכם נשארים בחוץ.</li><li>אטמי אוזניים זה רעיון טוב: יש רעשי רקע בכיתה.</li></ul>
<h3>בזמן הבחינה</h3>
<ul><li>קרא את ההוראות בפרק הראשון פעם אחת, ואחר כך דלג עליהן: הן חוזרות על עצמן.</li><li>אל תילחם על שאלה אחת. יש עוד ארבע.</li><li>בסוף כל פרק: בדוק שכל השאלות מסומנות.</li><li>אם יש אוזניות ואתה מעדיף לשמוע, אפשר להפעיל הקראה של הטקסט והשאלות.</li></ul>
<div class="tip"><strong>הציון הוא לא גזר דין</strong>אפשר להיבחן שוב אחרי 35 יום. אם הציון לא הספיק, יש מסלול: לזהות את סוג השאלה החלש, לחזור על היחידה המתאימה, ולנסות שוב. זה בדיוק מה שהמסלול הזה בנוי לעשות.</div>`,
key:['שלושה שבועות: יסוד ובסיס, בינוני, סימולציות.','מבחני ההתנסות של מאל״ו — חובה לפני.','אפשר לנסות שוב אחרי 35 יום.'],
quiz:[
{en:'How long must you wait before taking the test again?',q:'',a:['7 days','14 days','35 days','60 days'],c:2,e:'35 יום בין היבחנות להיבחנות.'},
{en:'What should you bring to the test center?',q:'',a:['a phone and a smartwatch','a dictionary','an ID, a pencil and an eraser','headphones'],c:2,e:'טלפון, שעון חכם, אוזניות ומילון אסורים.'},
{en:'The official practice tests from NITE:',q:'',a:['give an official score','help you learn the interface','replace the real test','are only in English'],c:1,e:'הם לא מחשבים ציון, אבל מלמדים את הממשק.'},
{en:'If your score is not high enough, the best next step is:',q:'',a:['give up','identify your weakest question type and practice it','memorize 500 words','take the test again immediately'],c:1,e:'לזהות את החלש ולתרגל אותו.'}
]}
]}
]);
