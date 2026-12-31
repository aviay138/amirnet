/* מאגר תרגול — קריאה, דקדוק בהקשר, יצירת מילה, אוצר מילים. */
window.PASSAGES={
sleep:`For most of human history, sleep was treated as a single uniform state: the body simply shut down and then woke up. Research over the past two decades has changed that picture. Sleep is now understood as a cycle of four to six stages, each with a different pattern of brain activity, and each apparently serving a different purpose. Deep sleep, which dominates the first half of the night, appears to be when the body repairs tissue and strengthens the immune system. REM sleep, which becomes more frequent toward morning, is associated with memory consolidation and emotional processing.

The practical consequence is that cutting sleep short does not simply reduce its total amount. Because deep sleep is concentrated early in the night and REM sleep later, waking up two hours before the natural end of a night removes a disproportionate share of REM sleep. Students who study late and rise early may therefore keep their deep sleep while losing precisely the stage most associated with learning.

This does not mean that sleep can be optimized by schedule alone. Light exposure, caffeine and stress all shift the timing of the cycle, and the shift can persist for days. Researchers therefore caution against treating a single good night as a fix, and recommend that anyone trying to improve sleep track it over at least two weeks.`,
trees:`Every year, cities plant millions of trees, and every year a large share of them die within five years. The usual explanation is drought, disease or poor soil. A recent survey of urban forestry programs suggests a less obvious cause: the trees are planted in the wrong place. Species were often chosen for how they look in a catalogue rather than for how they cope with the specific conditions of a street: compacted soil, reflected heat from asphalt, and restricted root space.

Where cities matched species to site conditions, survival rates rose sharply, in some programs from roughly half to more than eighty percent. The cost difference is modest at the planting stage but substantial over a decade, because a dead tree must be removed and replaced. Some municipalities have therefore begun to treat planting as an engineering problem rather than a decorative one, mapping soil volume, sunlight and water flow before choosing a species.

The change is not purely technical. Residents often prefer flowering species, and public support matters for budgets. Several programs now combine both: structural species that survive, and smaller flowering trees in places where residents can water and care for them.`,
office:`When remote work spread rapidly in 2020, many commentators predicted the end of the office. Five years later the picture is more complicated. Surveys consistently show that most employees want to work from home two or three days a week, not five, and that the reason is rarely productivity. The most cited reasons are separation between work and home, contact with colleagues, and the simple structure a workplace imposes on the day.

Employers, meanwhile, have discovered that the costs of full remote work are unevenly distributed. Experienced staff with established networks report little loss. New employees report considerably more: they learn slower, receive less informal feedback, and are less likely to be given responsibility early. Several large firms now require new hires to be on site more often than their senior colleagues, a policy that is difficult to justify as equal treatment but easy to justify as training.

The office, in other words, has not disappeared. It has narrowed to the functions it performs better than a screen: teaching, coordination and the accidental conversation that produces an idea nobody scheduled.`
};
window.PRACTICE=window.PRACTICE||{};
window.PRACTICE.rc=[
{pid:'sleep',q:'What is the main idea of the passage?',a:['Sleep is a single uniform state that can be shortened safely.','Sleep consists of stages with distinct functions, so the timing of sleep loss matters.','Students need more deep sleep than adults do.','Caffeine is the main cause of poor sleep.'],c:1,e:'הרעיון המרכזי: שינה מורכבת משלבים עם תפקידים שונים, ולכן חשוב מתי מאבדים שינה.'},
{pid:'sleep',q:'According to the passage, deep sleep is concentrated:',a:['in the second half of the night','in the first half of the night','only during REM','after caffeine intake'],c:1,e:'הקטע אומר במפורש: deep sleep dominates the first half of the night.'},
{pid:'sleep',q:'The passage suggests that a student who sleeps six hours instead of eight mainly loses:',a:['deep sleep','REM sleep','both equally','neither'],c:1,e:'קיצור הלילה מסיר בעיקר את החלק המאוחר, שבו REM שכיח.'},
{pid:'sleep',q:'The word disproportionate in the second paragraph is closest in meaning to:',a:['unfairly large relative to the whole','carefully measured','extremely small','equally divided'],c:0,e:'disproportionate = גדול ביחס לחלק היחסי הצפוי.'},
{pid:'sleep',q:'The writer is cautious about which idea?',a:['That sleep has stages.','That sleep can be improved by schedule alone.','That caffeine affects sleep.','That memory is linked to sleep.'],c:1,e:'"does not mean that sleep can be optimized by schedule alone" — זהירות, לא התנגדות.'},
{pid:'trees',q:'What is the main point of the passage?',a:['Urban trees die mainly because of drought.','Matching tree species to site conditions greatly improves survival.','Cities should stop planting trees.','Residents should not be involved in planting.'],c:1,e:'הטענה המרכזית: התאמת המין לתנאי האתר מעלה את שיעור ההישרדות.'},
{pid:'trees',q:'According to the passage, the cost of replacing dead trees is:',a:['negligible','modest at planting but substantial over a decade','higher than planting','not mentioned'],c:1,e:'"modest at the planting stage but substantial over a decade".'},
{pid:'trees',q:'It can be inferred that planting decisions were previously based largely on:',a:['soil mapping','appearance in catalogues','resident surveys','water flow data'],c:1,e:'הקטע: species chosen for how they look in a catalogue.'},
{pid:'trees',q:'The word compacted in the first paragraph most nearly means:',a:['pressed tightly together','enriched','watered','removed'],c:0,e:'compacted soil = קרקע דחוסה.'},
{pid:'trees',q:'The main purpose of the passage is to:',a:['criticize residents','explain a shift toward site-based planting','describe tree diseases','promote a specific species'],c:1,e:'המטרה: להסביר את המעבר להתאמת מין לאתר.'},
{pid:'office',q:'What is the main idea of the passage?',a:['Remote work has replaced the office.','The office has narrowed to tasks it performs better than remote work.','Employees prefer working from home five days a week.','Employers require everyone to be on site.'],c:1,e:'הרעיון: המשרד לא נעלם, הוא הצטמצם לפונקציות שבהן הוא עדיף.'},
{pid:'office',q:'According to the passage, most employees want to work from home:',a:['five days a week','two or three days a week','not at all','only in summer'],c:1,e:'"most employees want to work from home two or three days a week".'},
{pid:'office',q:'The passage states that new employees:',a:['learn faster remotely','report more losses than experienced staff','prefer full remote work','receive more feedback'],c:1,e:'"New employees report considerably more" losses.'},
{pid:'office',q:'The phrase the accidental conversation refers to:',a:['a planned meeting','an unplanned exchange that creates ideas','a formal review','a written report'],c:1,e:'accidental = לא מתוכנן, וזה מה שמייצר רעיונות.'},
{pid:'office',q:'The writer treats the policy for new hires as:',a:['simply unfair','a tradeoff between equality and training','unnecessary','the best solution available'],c:1,e:'"difficult to justify as equal treatment but easy to justify as training" — דילמה, לא גינוי.'}
];
window.PRACTICE.gr=[
{en:'She _____ to work by bus every day.',a:['go','goes','going','gone'],c:1,e:'he/she/it + s.'},
{en:'I _____ the answer.',a:['am knowing','know','knowing','knows'],c:1,e:'know הוא פועל מצב, בלי ing.'},
{en:'They _____ dinner when I arrived.',a:['have','were having','has','having'],c:1,e:'פעולה שנמשכה כשמשהו קרה: past continuous.'},
{en:'He _____ in Tel Aviv since 2019.',a:['lives','lived','has lived','is living'],c:2,e:'since + מצב נמשך: present perfect.'},
{en:'The letters _____ yesterday.',a:['sent','were sent','are sent','have sent'],c:1,e:'עבר סביל: were sent.'},
{en:'If it _____ tomorrow, we will cancel the trip.',a:['will rain','rains','rained','would rain'],c:1,e:'if + present.'},
{en:'The woman _____ lives next door is a doctor.',a:['which','who','whose','where'],c:1,e:'אדם: who.'},
{en:'She decided _____ the offer.',a:['accepting','to accept','accept','accepted'],c:1,e:'decide + to.'},
{en:'You _____ smoke here; it is forbidden.',a:["don't have to","mustn't",'should not','need not'],c:1,e:'mustn\'t = אסור.'},
{en:'The report, _____ was published yesterday, caused a debate.',a:['that','which','who','whose'],c:1,e:'אחרי פסיק: which, לא that.'},
{en:'I have been _____ for this exam for two weeks.',a:['study','studied','studying','studies'],c:2,e:'have been + ing.'},
{en:'_____ the rain, the match continued.',a:['Although','Despite','Because','However'],c:1,e:'despite + שם עצם.'},
{en:'He is the _____ student in the class.',a:['most tall','tallest','taller','more tall'],c:1,e:'tall = הברה אחת: tallest.'},
{en:'The results were _____ than we expected.',a:['good','better','best','more good'],c:1,e:'good → better.'},
{en:'Nobody _____ the meeting yesterday.',a:['attend','attended','attending','attends'],c:1,e:'עבר: attended.'},
{en:'She asked me where I _____.',a:['live','lived','do live','living'],c:1,e:'דיווח עקיף בעבר: lived.'},
{en:'Every student in the class _____ the instructions carefully.',a:['read','reads','reading','to read'],c:1,e:'every student = יחיד: reads.'},
{en:'They have already _____ the report.',a:['finish','finished','finishing','finishes'],c:1,e:'have + v3.'},
{en:'I would rather _____ at home tonight.',a:['staying','stay','to stay','stayed'],c:1,e:'would rather + בסיס.'},
{en:'The book _____ I bought yesterday is excellent.',a:['who','which','whose','where'],c:1,e:'דבר: which (או that).'},
{en:'She has worked here _____ five years.',a:['since','for','during','from'],c:1,e:'for + משך.'},
{en:'If I _____ you, I would apologize.',a:['am','was','were','will be'],c:2,e:'If I were you.'},
{en:'The meeting has been _____ until Monday.',a:['postpone','postponed','postponing','postponement'],c:1,e:'has been + v3.'},
{en:'Neither of the answers _____ correct.',a:['are','is','were','being'],c:1,e:'neither of + שם עצם ברבים נוטה ליחיד: is.'}
];
window.PRACTICE.wf=[
{en:'The _____ of the experiment took two weeks. (prepare)',a:['prepare','preparation','prepared','preparative'],c:1,e:'אחרי the: שם עצם.'},
{en:'The results were highly _____. (signify)',a:['signify','significant','significance','significantly'],c:1,e:'אחרי were: שם תואר.'},
{en:'She spoke _____ about the problem. (clear)',a:['clear','clarity','clearly','clearness'],c:2,e:'מתאר spoke: תואר הפועל.'},
{en:'We need to _____ the process. (simple)',a:['simple','simplicity','simplify','simply'],c:2,e:'אחרי to: פועל.'},
{en:'The data was _____ and could not be used. (complete)',a:['complete','incomplete','completing','completion'],c:1,e:'שלילה לפי ההקשר.'},
{en:'He _____ the instructions and did the opposite. (understand)',a:['understood','misunderstood','understanding','understandable'],c:1,e:'mis- = שגוי.'},
{en:'Her argument was extremely _____. (persuade)',a:['persuade','persuasion','persuasive','persuasively'],c:2,e:'אחרי was + extremely: שם תואר.'},
{en:'The _____ of the study were published. (find)',a:['find','finding','findings','found'],c:2,e:'אחרי The: שם עצם ברבים, findings.'},
{en:'The company reported a _____ increase in sales. (substance)',a:['substance','substantial','substantially','substantiate'],c:1,e:'לפני שם עצם: שם תואר.'},
{en:'Access to education is a basic _____. (free)',a:['free','freedom','freely','freed'],c:1,e:'שם עצם: freedom.'},
{en:'The treatment was _____ effective. (high)',a:['high','highly','height','higher'],c:1,e:'תואר הפועל שמתאר שם תואר: highly.'},
{en:'The two groups differed _____. (significant)',a:['significant','significance','significantly','signify'],c:2,e:'מתאר differed: significantly.'},
{en:'The _____ of the building took three years. (construct)',a:['construct','construction','constructive','constructing'],c:1,e:'שם עצם: construction.'},
{en:'The results were _____ with our hypothesis. (consist)',a:['consist','consistent','consistency','consistently'],c:1,e:'consistent with.'},
{en:'The government introduced a new _____ policy. (economy)',a:['economy','economic','economically','economist'],c:1,e:'לפני שם עצם: economic.'},
{en:'She showed great _____ in solving the problem. (create)',a:['create','creation','creativity','creative'],c:2,e:'great + שם עצם מופשט: creativity.'},
{en:'The instructions were _____ and caused confusion. (clear)',a:['clear','clearly','unclear','clarity'],c:2,e:'גרם לבלבול → unclear.'},
{en:'The report was written _____. (care)',a:['care','careful','carefully','carefulness'],c:2,e:'מתאר written: carefully.'},
{en:'Their _____ of the results was surprising. (interpret)',a:['interpret','interpretation','interpretive','interpreting'],c:1,e:'שם עצם: interpretation.'},
{en:'The drug proved _____ in reducing pain. (effect)',a:['effect','effective','effectively','effectiveness'],c:1,e:'proved + שם תואר: effective.'}
];
window.PRACTICE.voc=[
{en:'The researchers tried to _____ the effect of noise on concentration.',a:['measure','maintain','mention','manage'],c:0,e:'measure = למדוד.'},
{en:'The evidence is far from _____; more studies are needed.',a:['conclusive','inclusive','exclusive','decisive'],c:0,e:'far from conclusive = רחוק מלהכריע.'},
{en:'The two trends are closely _____.',a:['relaxed','related','retired','repeated'],c:1,e:'closely related = קשורים הדוקות.'},
{en:'The new rules came into _____ last month.',a:['effect','affect','effort','offer'],c:0,e:'come into effect = להיכנס לתוקף.'},
{en:'The study was _____ because the sample was too small.',a:['criticized','critic','critical','critically'],c:0,e:'סביל בעבר: was criticized.'},
{en:'A _____ number of students reported feeling stressed.',a:['significance','significant','signify','significantly'],c:1,e:'significant number = מספר ניכר.'},
{en:'The company had to _____ with a serious shortage of staff.',a:['deal','dealt','dealing','dealt with'],c:0,e:'deal with = להתמודד עם.'},
{en:'The findings _____ earlier research on the same topic.',a:['confirm','confirmation','confirmed by','confirming'],c:0,e:'נושא ברבים + פועל: confirm.'},
{en:'There is little _____ that the climate is changing.',a:['doubt','double','doubtful','doubting'],c:0,e:'little doubt = ספק קטן, כלומר די ברור.'},
{en:'The government has _____ new measures to reduce pollution.',a:['introduced','introduction','introducing','introductory'],c:0,e:'has + v3: introduced.'},
{en:'The results were _____ by an independent laboratory.',a:['verified','verification','verifying','verifiable'],c:0,e:'סביל: were verified.'},
{en:'The article provides a useful _____ of the main theories.',a:['overview','overlook','oversee','overtake'],c:0,e:'overview = סקירה.'},
{en:'The impact of the policy was _____ greater than expected.',a:['considerable','considerably','consideration','consider'],c:1,e:'מתאר greater: considerably.'},
{en:'Participants were asked to _____ a short questionnaire.',a:['complete','completion','complete with','completing'],c:0,e:'to + פועל: complete.'},
{en:'The study _____ that sleep affects memory.',a:['demonstrates','demonstration','demonstrative','demonstrating'],c:0,e:'פועל: demonstrates.'},
{en:'The main _____ of the study was its small sample.',a:['limitation','limited','limiting','limit'],c:0,e:'limitation = מגבלה.'},
{en:'The trend has _____ over the past decade.',a:['accelerated','acceleration','accelerating','accelerator'],c:0,e:'has + v3: accelerated.'},
{en:'The author _____ that the policy should be reconsidered.',a:['argues','argument','argumentative','arguing'],c:0,e:'argues = טוען.'},
{en:'The evidence _____ that the treatment works.',a:['indicates','indication','indicative','indicating'],c:0,e:'indicates = מצביע על.'},
{en:'The company aims to _____ its costs by 20%.',a:['reduce','reduction','reducing','reduced'],c:0,e:'to + פועל: reduce.'}
];
