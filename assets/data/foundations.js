/* שלב יסוד — יחידות 1–5: מאפס לקרוא, לדבר ולשאול באנגלית פשוטה. */
window.UNITS=(window.UNITS||[]).concat([
{
id:'u01',num:1,band:'יסוד',title:'אותיות, צלילים וקריאה',sub:'איך קוראים מילה באנגלית גם כשלא מכירים אותה',min:16,
goal:'לזהות את האותיות ואת הצלילים שהן עושות, לקרוא מילה חדשה בקול, ולזהות מתי אות נשארת שקטה.',
lessons:[
{id:'u01l1',t:'האותיות ומה כל אחת עושה',min:8,
body:`<p>באנגלית 26 אותיות, אבל יותר מ־40 צלילים. זה אומר שאות אחת יכולה להישמע בכמה דרכים, וזה המקום שבו מתחילים. את רוב הכלל הזה אפשר לתפוס בשיעור אחד.</p>
<h3>תנועות ועיצורים</h3>
<p>חמש אותיות הן תנועות: <span class="en">a, e, i, o, u</span> (ולפעמים גם <span class="en">y</span>). כל השאר עיצורים. התנועות הן אלה שקובעות איך המילה נשמעת, ולכן רוב הטעויות בקריאה קורות בהן.</p>
<div class="ex"><b>כלל התנועה הקצרה</b><span class="en">cat, bed, sit, hot, cup</span><span class="he">תנועה אחת בין שני עיצורים נשמעת קצר.</span></div>
<div class="ex"><b>כלל ה־e השקטה</b><span class="en">cap → cape, bit → bite, hop → hope</span><span class="he">e בסוף מילה לא נשמעת, אבל מאריכה את התנועה שלפניה. זו הסיבה ש־<span class="en">bit</span> ו־<span class="en">bite</span> נשמעות שונה לגמרי.</span></div>
<h3>אותיות שמתחפשות</h3>
<div class="table"><table><thead><tr><th class="en">Letters</th><th>צליל</th><th class="en">Example</th></tr></thead><tbody>
<tr><td class="en">c</td><td>k לפני a, o, u; s לפני e, i, y</td><td class="en">cat / city</td></tr>
<tr><td class="en">g</td><td>g קשה, ולפעמים g׳ לפני e, i</td><td class="en">go / giant</td></tr>
<tr><td class="en">s</td><td>s, ולפעמים z</td><td class="en">sun / dogs</td></tr>
<tr><td class="en">th</td><td>צליל שאין בעברית: לשון בין השיניים</td><td class="en">think / this</td></tr>
<tr><td class="en">sh</td><td>ש</td><td class="en">ship</td></tr>
<tr><td class="en">ch</td><td>צ׳</td><td class="en">chair</td></tr>
<tr><td class="en">ph</td><td>f</td><td class="en">phone</td></tr>
</tbody></table></div>
<div class="tip"><strong>טיפ לבחינה</strong>באמירנט לא צריך לדבר. צריך לזהות מילים. לכן הכי חשוב לזהות את הצורה של המילה ואת שורשה, לא להגות אותה מושלם.</div>
<h3>אותיות שקטות</h3>
<p>באנגלית יש אותיות שנכתבות ולא נשמעות. זה לא כאוס, יש דפוסים:</p>
<ul><li><span class="en">kn</span> → k שקטה: <span class="en">know, knife, knee</span></li><li><span class="en">wr</span> → w שקטה: <span class="en">write, wrong</span></li><li><span class="en">mb</span> בסוף מילה → b שקטה: <span class="en">climb, thumb</span></li><li><span class="en">gh</span> → לפעמים שקטה לגמרי: <span class="en">night, light</span></li><li><span class="en">ps</span> בהתחלה → p שקטה: <span class="en">psychology</span></li></ul>
<div class="ex"><b>קראו בקול</b><span class="en">The knife is on the table, and the light is still on.</span><span class="he">k של knife שקטה, gh של light שקטה. שתי מילים, שני כללים.</span></div>`,
key:['חמש תנועות, וכל השאר עיצורים.','תנועה קצרה בין עיצורים, ו־e בסוף מאריכה אותה.','יש אותיות שקטות עם דפוסים קבועים: kn, wr, mb, gh, ps.'],
quiz:[
{en:'I need a _____ to cut the bread.',q:'איזו מילה מתאימה?',a:['knife','night','light','write'],c:0,e:'knife = סכין. ה־k שקטה, אבל המשמעות היא מה שקובע.'},
{en:'Which word has a silent letter?',q:'',a:['table','climb','chair','phone'],c:1,e:'climb: ה־b בסוף שקטה. table, chair ו־phone נשמעות כמו שנכתבות (ph = f).'},
{en:'cap → cape',q:'מה ההבדל?',a:['אין הבדל בהגייה','ה־e מאריכה את התנועה','ה־e נשמעת כמו e','ה־c משתנה ל־s'],c:1,e:'e בסוף מילה לא נשמעת אבל מאריכה את התנועה שלפניה: cap (קצר) לעומת cape (ארוך).'},
{en:'The _____ is very big.',q:'איזו מילה נשמעת עם צליל ש?',a:['ship','city','giant','go'],c:0,e:'sh = ש. city מתחילה ב־s, giant מתחילה ב־g׳, go ב־g.'}
]},
{id:'u01l2',t:'איך קוראים מילה שלא מכירים',min:8,
body:`<p>מילה חדשה לא חייבת לעצור אותך. יש שלושה כלים שמאפשרים לקרוא כמעט כל מילה באנגלית אקדמית, גם בלי לדעת אותה קודם.</p>
<h3>1. הברות</h3>
<p>מחלקים את המילה להברות. כל הברה חייבת תנועה. <span class="en">in-for-ma-tion</span> — ארבע הברות. <span class="en">com-mu-ni-ca-tion</span> — חמש. ברגע שמזהים את ההברות, המילה כבר לא גוש אחד.</p>
<h3>2. סיומות שמספרות לך מה המילה</h3>
<div class="table"><table><thead><tr><th class="en">Suffix</th><th>מה זה אומר</th><th class="en">Example</th></tr></thead><tbody>
<tr><td class="en">-tion / -sion</td><td>שם עצם של תהליך</td><td class="en">education, decision</td></tr>
<tr><td class="en">-ment</td><td>שם עצם</td><td class="en">development</td></tr>
<tr><td class="en">-ity</td><td>שם עצם של תכונה</td><td class="en">ability</td></tr>
<tr><td class="en">-ous</td><td>שם תואר</td><td class="en">dangerous</td></tr>
<tr><td class="en">-ize / -ise</td><td>פועל</td><td class="en">organize</td></tr>
<tr><td class="en">-ly</td><td>תואר הפועל</td><td class="en">quickly</td></tr>
</tbody></table></div>
<div class="ex"><b>הכלל שבאמת עוזר</b><span class="en">economy → economic → economist → economical</span><span class="he">שורש אחד, ארבע מילים. מי שמזהה את השורש לא צריך ללמוד ארבע מילים בנפרד.</span></div>
<h3>3. הטעמה</h3>
<p>במילים ארוכות ההטעמה נופלת בדרך כלל לפני הסיומת: <span class="en">de-VE-lop-ment</span>, <span class="en">ex-pe-RI-ence</span>, <span class="en">PHO-to-graph</span> אבל <span class="en">pho-TO-gra-pher</span>. לא צריך לדעת את הכלל בעל פה: מספיק לדעת שההטעמה לא נופלת על כל הברה, וזה מה שהופך את הקריאה לזורמת.</p>
<div class="tip"><strong>בבחינה</strong>מילה לא מוכרת בהשלמת משפטים? חפשו את השורש שלה. אם אתם מזהים <span class="en">-duce</span> (כמו ב־produce, reduce, introduce) אתם יודעים שמדובר במשהו שמוביל או מפחית, וזה מספיק כדי לבחור בין ארבע אפשרויות.</div>`,
key:['כל הברה צריכה תנועה. מפרקים את המילה להברות.','סיומת מספרת מה חלק הדיבר: tion = שם עצם, ous = שם תואר.','שורש אחד נותן כמה מילים: economy, economic, economist.'],
quiz:[
{en:'The _____ of the new system took two years.',q:'איזו מילה מתאימה?',a:['develop','development','developing','developed'],c:1,e:'אחרי The ובמקום של שם עצם צריך שם עצם: development.'},
{en:'Which word is an adjective?',q:'',a:['decision','dangerous','organize','quickly'],c:1,e:'-ous מסמן שם תואר: dangerous. decision = שם עצם, organize = פועל, quickly = תואר הפועל.'},
{en:'education',q:'כמה הברות?',a:['שתיים','שלוש','ארבע','חמש'],c:2,e:'e-du-ca-tion: ארבע הברות, וההטעמה על ca.'},
{en:'The results were completely _____.',q:'מה משלים?',a:['predict','prediction','unpredictable','predictably'],c:2,e:'אחרי were צריך שם תואר. unpredictable = בלתי צפוי.'}
]}
]},
{
id:'u02',num:2,band:'יסוד',title:'להיות, וכינויי גוף',sub:'המשפט הראשון: מי אני, מה זה, איפה זה',min:14,
goal:'לבנות משפט עם to be, לשלול אותו, לשאול שאלה, ולספר על עצמך בחמש שורות.',
lessons:[
{id:'u02l1',t:'am / is / are — הפועל היחיד שמשתנה לפי מי',min:7,
body:`<p>בעברית אומרים "אני תלמיד" בלי פועל. באנגלית חייבים פועל, ובמשפטים כאלה הפועל הוא <span class="en">to be</span>. הוא משתנה לפי הגוף, וזה הכלל הראשון שכדאי לזכור בעל פה.</p>
<div class="table"><table><thead><tr><th>גוף</th><th class="en">to be</th><th class="en">Example</th></tr></thead><tbody>
<tr><td>אני</td><td class="en">I am</td><td class="en">I am a student.</td></tr>
<tr><td>אתה / את</td><td class="en">you are</td><td class="en">You are late.</td></tr>
<tr><td>הוא</td><td class="en">he is</td><td class="en">He is a teacher.</td></tr>
<tr><td>היא</td><td class="en">she is</td><td class="en">She is here.</td></tr>
<tr><td>זה (חפץ)</td><td class="en">it is</td><td class="en">It is cold.</td></tr>
<tr><td>אנחנו</td><td class="en">we are</td><td class="en">We are ready.</td></tr>
<tr><td>הם / הן</td><td class="en">they are</td><td class="en">They are friends.</td></tr>
</tbody></table></div>
<h3>קיצור</h3>
<p>בדיבור ובטקסטים כמעט תמיד משתמשים בקיצור: <span class="en">I'm, you're, he's, she's, it's, we're, they're</span>. גם <span class="en">isn't, aren't</span> בשלילה.</p>
<h3>שלילה ושאלה</h3>
<div class="ex"><b>שלילה</b><span class="en">She is not (isn't) a doctor. They aren't here.</span></div>
<div class="ex"><b>שאלה: הופכים את הסדר</b><span class="en">You are tired. → Are you tired?</span><span class="he">הפועל עובר לפני הנושא. אין צורך בעזר כמו do.</span></div>
<div class="ex"><b>תשובה קצרה</b><span class="en">Are you a student? Yes, I am. / No, I'm not.</span><span class="he">בתשובה חיובית לא מקצרים: אומרים Yes, I am ולא Yes, I'm.</span></div>
<div class="warn"><b>טעות נפוצה</b>לא אומרים <span class="en">I have 20 years</span>. אומרים <span class="en">I am 20 years old</span>. גם גיל הוא to be באנגלית.</div>`,
key:['am עם I, are עם you/we/they, is עם he/she/it.','שלילה: is not / isn\'t. שאלה: הופכים סדר.','גיל, מזג אוויר ומצב אומרים עם to be.'],
quiz:[
{en:'My brother _____ a doctor.',q:'מה משלים?',a:['am','is','are','be'],c:1,e:'My brother = he, ולכן is.'},
{en:'_____ they ready?',q:'מה משלים?',a:['Is','Am','Are','Do'],c:2,e:'they = are. שאלת yes/no עם to be: הפועל לפני הנושא.'},
{en:'We _____ not from here.',q:'מה משלים?',a:['is','am','are','do'],c:2,e:'we = are. הצורה השלילית: We are not / We aren\'t.'},
{en:'I am 25 years _____.',q:'מה משלים?',a:['have','old','age','years'],c:1,e:'באנגלית גיל: I am 25 years old. לא "יש לי 25".'}
]},
{id:'u02l2',t:'this, there is, ויש לי',min:7,
body:`<p>שלושה מבנים קטנים שמכסים כמעט כל תיאור בסיסי: מה זה, איפה זה, ומה יש לי.</p>
<h3>this / that / these / those</h3>
<div class="table"><table><thead><tr><th>יחיד</th><th>רבים</th><th>מתי</th></tr></thead><tbody>
<tr><td class="en">this</td><td class="en">these</td><td>קרוב</td></tr>
<tr><td class="en">that</td><td class="en">those</td><td>רחוק</td></tr>
</tbody></table></div>
<div class="ex"><span class="en">This book is interesting. Those students are new.</span></div>
<h3>there is / there are</h3>
<p>כשאומרים שמשהו קיים, בלי לציין מי הבעלים: <span class="en">There is a problem. There are two options.</span> שלילה: <span class="en">There isn't a problem. There aren't any options.</span> שאלה: <span class="en">Is there a problem?</span></p>
<h3>have / has</h3>
<div class="ex"><b>יש לי / יש לו</b><span class="en">I have a car. She has a car.</span><span class="he">he/she/it מקבלים has. כל השאר have.</span></div>
<div class="ex"><b>שלילה ושאלה</b><span class="en">I don't have time. Does she have time?</span><span class="he">have הוא פועל רגיל, ולכן בעזר do/does.</span></div>
<div class="tip"><strong>הבחנה שמופיעה בבחינה</strong><span class="en">There is</span> אומר שמשהו קיים. <span class="en">It is</span> אומר משהו על משהו שכבר ידוע. "There is a book on the table" לעומת "It is a good book".</div>`,
key:['this/these קרוב, that/those רחוק.','there is / there are לקיום.','have עם I/you/we/they, has עם he/she/it.'],
quiz:[
{en:'_____ a lot of noise outside.',q:'מה משלים?',a:['It is','There is','There are','They are'],c:1,e:'קיום של משהו: There is a lot of noise.'},
{en:'She _____ two sisters.',q:'מה משלים?',a:['have','has','is','are'],c:1,e:'she = has.'},
{en:'_____ shoes are mine.',q:'(מצביע על זוג קרוב)',a:['This','That','These','Those'],c:2,e:'רבים קרוב = these.'},
{en:'_____ you have a minute?',q:'מה משלים?',a:['Are','Do','Is','Have'],c:1,e:'have הוא פועל רגיל, שאלה עם do: Do you have a minute?'}
]}
]},
{
id:'u03',num:3,band:'יסוד',title:'הווה פשוט',sub:'מה קורה תמיד, כל יום, בדרך כלל',min:16,
goal:'לספר מה אתה עושה בכל יום, לשלול, לשאול, ולזכור מתי מוסיפים s.',
lessons:[
{id:'u03l1',t:'הצורה והכלל של s',min:8,
body:`<p>הווה פשוט (<span class="en">present simple</span>) הוא הזמן הכי נפוץ באנגלית. הוא מדבר על הרגלים, עובדות וקביעות: <span class="en">I work, she works, water boils at 100 degrees</span>.</p>
<h3>הצורה</h3>
<p>הפועל נשאר כמו שהוא, חוץ מאשר בגוף שלישי יחיד (he, she, it) שמוסיפים לו s.</p>
<div class="table"><table><thead><tr><th>גוף</th><th class="en">work</th><th class="en">study</th><th class="en">watch</th></tr></thead><tbody>
<tr><td>I / you / we / they</td><td class="en">work</td><td class="en">study</td><td class="en">watch</td></tr>
<tr><td>he / she / it</td><td class="en">works</td><td class="en">studies</td><td class="en">watches</td></tr>
</tbody></table></div>
<h3>איך מוסיפים s נכון</h3>
<ul><li>ברוב הפעלים: <span class="en">work → works</span></li><li>אחרי o, sh, ch, s, x: מוסיפים es: <span class="en">go → goes, watch → watches, finish → finishes</span></li><li>עיצור + y: הופכים ל־ies: <span class="en">study → studies, carry → carries</span></li><li>תנועה + y: רק s: <span class="en">play → plays</span></li><li>חריגים: <span class="en">have → has</span></li></ul>
<h3>מתי משתמשים</h3>
<ul><li>הרגל: <span class="en">I drink coffee every morning.</span></li><li>עובדה: <span class="en">The sun rises in the east.</span></li><li>לוח זמנים: <span class="en">The class starts at nine.</span></li></ul>
<div class="warn"><b>הטעות הכי נפוצה</b>שכחה של ה־s בגוף שלישי. בבחינה זה מופיע הרבה, במיוחד בדקדוק בהקשר. <span class="en">She work</span> תמיד שגוי; <span class="en">She works</span> תמיד נכון.</div>`,
key:['he/she/it מקבלים s.','o, sh, ch, s, x מקבלים es.','עיצור + y הופך ל־ies.'],
quiz:[
{en:'She _____ to work by bus.',q:'מה משלים?',a:['go','goes','going','gone'],c:1,e:'she + go → goes (מוסיפים es אחרי o).'},
{en:'The library _____ at eight.',q:'מה משלים?',a:['open','opens','opening','is open'],c:1,e:'The library = it, ולכן opens. לוח זמנים בהווה פשוט.'},
{en:'My parents _____ in Haifa.',q:'מה משלים?',a:['lives','live','living','is living'],c:1,e:'My parents = they, בלי s.'},
{en:'He _____ his homework every evening.',q:'מה משלים?',a:['do','does','doing','done'],c:1,e:'he + do → does.'}
]},
{id:'u03l2',t:'do / does: שלילה ושאלה',min:8,
body:`<p>בהווה פשוט אין היפוך סדר כמו ב־to be. בשביל שלילה ושאלה משתמשים בפועל עזר: <span class="en">do</span> או <span class="en">does</span>. ברגע שמופיע העזר, הפועל הראשי חוזר לצורת הבסיס.</p>
<h3>שלילה</h3>
<div class="ex"><span class="en">I don't work on Fridays. She doesn't work on Fridays.</span><span class="he">doesn't כבר כולל את ה־s, ולכן work בלי s.</span></div>
<h3>שאלה</h3>
<div class="ex"><span class="en">Do you work here? Does she work here?</span><span class="he">אותו כלל: העזר נושא את ה־s.</span></div>
<h3>תשובות קצרות</h3>
<p><span class="en">Do you like coffee? Yes, I do. / No, I don't.</span> &nbsp; <span class="en">Does he live here? Yes, he does.</span></p>
<h3>מילות תדירות</h3>
<div class="table"><table><thead><tr><th class="en">always</th><th class="en">usually</th><th class="en">often</th><th class="en">sometimes</th><th class="en">never</th></tr></thead><tbody><tr><td>תמיד</td><td>בדרך כלל</td><td>לעיתים קרובות</td><td>לפעמים</td><td>אף פעם</td></tr></tbody></table></div>
<p>הן באות <b>לפני</b> הפועל הרגיל, אבל <b>אחרי</b> to be: <span class="en">She always arrives early. She is always late.</span></p>
<div class="tip"><strong>בבחינה</strong>בהשלמת משפטים, אם הנושא הוא he/she/it וחסר פועל, חפשו את האפשרות עם s. אם כבר יש does או doesn't במשפט, הפועל שאחריו חייב להיות בלי s.</div>`,
key:['שלילה: don\'t / doesn\'t + פועל בסיס.','שאלה: Do / Does + נושא + פועל בסיס.','מילות תדירות לפני הפועל, אחרי to be.'],
quiz:[
{en:'He _____ like fish.',q:'מה משלים?',a:["don't",'not like',"doesn't",'isn\'t'],c:2,e:'he + שלילה = doesn\'t, והפועל like נשאר בסיס.'},
{en:'_____ your sister live in Tel Aviv?',q:'מה משלים?',a:['Do','Does','Is','Are'],c:1,e:'your sister = she, ולכן Does.'},
{en:'They _____ eat meat.',q:'מה משלים?',a:["doesn't","don't",'not','are not'],c:1,e:'they = don\'t.'},
{en:'She _____ checks her email in the morning.',q:'איזו מילה מתאימה?',a:['always','always is','is always','always does'],c:0,e:'מילת תדירות באה לפני הפועל הרגיל: She always checks.'}
]}
]},
{
id:'u04',num:4,band:'יסוד',title:'שאלות',sub:'מי, מה, איפה, מתי, למה ואיך',min:12,
goal:'לשאול שאלה נכונה עם מילת שאלה, ולזהות את הסדר הנכון של המילים.',
lessons:[
{id:'u04l1',t:'מילות השאלה וסדר המילים',min:6,
body:`<p>רוב השאלות באנגלית בנויות באותו סדר: <b>מילת שאלה → פועל עזר → נושא → פועל</b>. אם הסדר הזה אוטומטי, השאלה נכונה כמעט תמיד.</p>
<div class="table"><table><thead><tr><th class="en">Word</th><th>עברית</th><th class="en">Example</th></tr></thead><tbody>
<tr><td class="en">what</td><td>מה</td><td class="en">What do you want?</td></tr>
<tr><td class="en">where</td><td>איפה</td><td class="en">Where do you live?</td></tr>
<tr><td class="en">when</td><td>מתי</td><td class="en">When does it start?</td></tr>
<tr><td class="en">who</td><td>מי</td><td class="en">Who is that?</td></tr>
<tr><td class="en">why</td><td>למה</td><td class="en">Why did you leave?</td></tr>
<tr><td class="en">how</td><td>איך</td><td class="en">How do you know?</td></tr>
<tr><td class="en">which</td><td>איזה</td><td class="en">Which one is yours?</td></tr>
<tr><td class="en">whose</td><td>של מי</td><td class="en">Whose bag is this?</td></tr>
</tbody></table></div>
<div class="ex"><b>הסדר</b><span class="en">Where (מילה) + do (עזר) + you (נושא) + live (פועל)?</span></div>
<div class="warn"><b>חריג</b>כשה־who או what הם <b>הנושא</b> של המשפט, אין עזר: <span class="en">Who called you?</span> ולא <span class="en">Who did call you?</span></div>
<div class="tip"><strong>בבחינה</strong>בשאלות על קטע קריאה, מילות השאלה הן המפה. "According to the passage, why..." מבקש סיבה, ולכן התשובה הנכונה תמיד תכיל קשר סיבתי (because, due to, as a result), לא רק אזכור של הנושא.</div>`,
key:['מילת שאלה → עזר → נושא → פועל.','who/what כנושא לא צריכים עזר.','מילת השאלה קובעת איזה סוג תשובה לחפש.'],
quiz:[
{en:'_____ do you get to work?',q:'שאלה על אמצעי הגעה',a:['What','How','Why','When'],c:1,e:'שואלים על אופן: How do you get to work?'},
{en:'_____ called you last night?',q:'מה משלים?',a:['Who did','Who','Whom did','What did'],c:1,e:'who הוא הנושא, ולכן בלי עזר: Who called you?'},
{en:'_____ does the meeting start?',q:'',a:['What','Where','When','Who'],c:2,e:'שואלים על זמן: When.'},
{en:'_____ bag is on the chair?',q:'',a:['Who','Whose','Which','What'],c:1,e:'של מי = whose.'}
]},
{id:'u04l2',t:'how much, how many ושאלות שימושיות',min:6,
body:`<p>קבוצה קטנה של צירופים שחוזרת כל הזמן, בבחינה ובחיים.</p>
<div class="table"><table><thead><tr><th class="en">Question</th><th>מתי</th><th class="en">Example</th></tr></thead><tbody>
<tr><td class="en">how much</td><td>כמה, עם דבר שאי אפשר לספור או מחיר</td><td class="en">How much water? How much does it cost?</td></tr>
<tr><td class="en">how many</td><td>כמה, עם דבר שאפשר לספור</td><td class="en">How many students are there?</td></tr>
<tr><td class="en">how long</td><td>כמה זמן / כמה ארוך</td><td class="en">How long does it take?</td></tr>
<tr><td class="en">how often</td><td>באיזו תדירות</td><td class="en">How often do you exercise?</td></tr>
<tr><td class="en">what kind of</td><td>איזה סוג</td><td class="en">What kind of music do you like?</td></tr>
</tbody></table></div>
<h3>שאלות עם מילת יחס בסוף</h3>
<p>באנגלית מילת יחס נשארת בסוף השאלה: <span class="en">Who are you waiting for? What are you looking at?</span> זה לא טעות, זה הכלל.</p>
<h3>שאלות עקיפות</h3>
<p>כשהשאלה נכנסת לתוך משפט, הסדר חוזר להיות רגיל: <span class="en">Do you know where he lives?</span> ולא <span class="en">Do you know where does he live?</span> זו נקודה שמופיעה בהשלמת משפטים.</p>`,
key:['how much עם מחיר או דבר לא ספיר, how many עם דבר ספיר.','מילת יחס בסוף שאלה זה תקין.','בשאלה עקיפה הסדר רגיל, בלי עזר.'],
quiz:[
{en:'_____ students are in the class?',q:'',a:['How much','How many','How long','How often'],c:1,e:'students ספיר, ולכן How many.'},
{en:'_____ does the ticket cost?',q:'',a:['How many','How much','How long','How'],c:1,e:'מחיר = How much.'},
{en:'Do you know where he _____?',q:'',a:['does live','lives','live','is live'],c:1,e:'שאלה עקיפה: הסדר רגיל, he lives.'},
{en:'Who are you waiting _____?',q:'',a:['to','for','at','with'],c:1,e:'wait for someone: מילת היחס נשארת בסוף.'}
]}
]},
{
id:'u05',num:5,band:'יסוד',title:'מספרים, זמן ויום־יום',sub:'המילים שמופיעות בכל טקסט, בכל בחינה',min:14,
goal:'לקרוא מספרים, שעות ותאריכים, ולהכיר את אוצר המילים הבסיסי של חיי יום־יום.',
lessons:[
{id:'u05l1',t:'מספרים, שעות ותאריכים',min:7,
body:`<p>מספרים באנגלית הם לא רק מספרים: הם מופיעים בשאלות על גרפים, בקטעי קריאה על מחקרים, ובשאלות על זמן.</p>
<h3>1–20 ואחר כך עשרות</h3>
<p><span class="en">one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty</span>. אחר כך: <span class="en">thirty, forty, fifty, sixty, seventy, eighty, ninety, hundred, thousand, million</span>.</p>
<div class="warn"><b>שים לב</b><span class="en">thirteen</span> (13) מול <span class="en">thirty</span> (30): ההבדל בהטעמה. 13 מסתיים בהטעמה חזקה, 30 בהתחלה.</div>
<h3>שעות</h3>
<ul><li><span class="en">3:00 → three o'clock</span></li><li><span class="en">3:15 → a quarter past three</span> (או <span class="en">three fifteen</span>)</li><li><span class="en">3:30 → half past three</span></li><li><span class="en">3:45 → a quarter to four</span></li><li><span class="en">at</span> לפני שעה: <span class="en">at seven</span></li></ul>
<h3>תאריכים</h3>
<p><span class="en">May 3, 2026</span> נאמר <span class="en">May third</span> או <span class="en">the third of May</span>. חודשים: <span class="en">January, February, March, April, May, June, July, August, September, October, November, December</span>. ימים: <span class="en">Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday</span>.</p>
<div class="tip"><strong>בקטעי קריאה</strong>מספרים הם לרוב התשובה לשאלת פרט. כשמופיע גרף או מחקר, סמנו את המספרים בזמן הקריאה הראשונה.</div>`,
key:['13 שלוש־עשרה, 30 שלושים: הטעמה שונה.','at לשעה, on ליום, in לחודש או שנה.','תאריך: May third או the third of May.'],
quiz:[
{en:'The exam starts _____ 9:30.',q:'מה משלים?',a:['on','in','at','to'],c:2,e:'לשעה משתמשים ב־at.'},
{en:'Her birthday is _____ March.',q:'',a:['at','on','in','to'],c:2,e:'לחודש משתמשים ב־in.'},
{en:'The meeting is _____ Monday.',q:'',a:['in','at','on','by'],c:2,e:'לימים משתמשים ב־on.'},
{en:'1,250',q:'איך אומרים?',a:['one thousand two hundred fifty','one thousand and twenty five','twelve fifty','one hundred twenty five'],c:0,e:'1,250 = one thousand two hundred fifty.'}
]},
{id:'u05l2',t:'אוצר מילים בסיסי: משפחה, בית, עבודה',min:7,
body:`<p>כמאה מילים שמכסות את רוב מה שנדרש כדי להתחיל לקרוא. אין צורך לשנן את כולן היום: כדאי לזהות אותן כשהן מופיעות.</p>
<h3>אנשים ומשפחה</h3>
<p><span class="en">family, parents, mother, father, sister, brother, son, daughter, child, children, husband, wife, friend, neighbor, teacher, student, doctor, worker, manager, customer</span></p>
<h3>בית ויום־יום</h3>
<p><span class="en">house, apartment, room, kitchen, door, window, table, chair, bed, car, bus, train, road, street, city, town, country, money, price, shop, food, water, bread, coffee</span></p>
<h3>עבודה ולימודים</h3>
<p><span class="en">work, job, office, company, meeting, project, report, question, answer, problem, idea, plan, result, course, class, lesson, exam, book, page, word, sentence</span></p>
<h3>פעלים בסיסיים</h3>
<p><span class="en">be, have, do, go, come, make, take, give, get, see, look, know, think, want, need, use, work, study, read, write, speak, say, tell, ask, answer, help, start, finish, change, buy, pay, live, like, love</span></p>
<div class="ex"><b>חמש שורות על עצמי</b><span class="en">My name is Aviv. I am 27 years old. I live in Jerusalem and I study communication. I work in a small office three days a week. In my free time I read and play guitar.</span><span class="he">כל מה שצריך כאן זה to be, הווה פשוט ואוצר המילים שלמעלה.</span></div>
<div class="tip"><strong>איך ללמוד מילים בפועל</strong>לא רשימות. כל מילה חדשה צריכה משפט אחד משלך. מילה בלי משפט נשכחת תוך יומיים; מילה במשפט נשארת.</div>`,
key:['רוב הטקסטים משתמשים בפחות מ־2,000 מילים נפוצות.','כל מילה חדשה נלמדת עם משפט.','בחר חמישה פעלים ביום והשתמש בהם במשפט.'],
quiz:[
{en:'She works in a small _____ with ten people.',q:'',a:['office','officer','official','offices'],c:0,e:'office = משרד. officer = קצין, official = רשמי.'},
{en:'I need to _____ a decision.',q:'',a:['do','make','take','have'],c:1,e:'make a decision = לקבל החלטה. שילוב מילים (collocation) ולא תרגום מילולי.'},
{en:'He _____ in Tel Aviv and _____ at a hospital.',q:'',a:['lives / works','live / work','lives / work','living / working'],c:0,e:'he מקבל s בשני הפעלים: lives, works.'},
{en:'We are a family of four: my parents, my sister and _____.',q:'',a:['me','I','my','mine'],c:0,e:'אחרי and, כמושא של המשפט, משתמשים ב־me.'}
]}
]}
]);
