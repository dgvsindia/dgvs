# -*- coding: utf-8 -*-
# id | category | short name | Hindi name | full name | body key (or "English~Hindi") | qualification key | subjects | flags (p = popular, also=cat+cat)
EXAMS = """
ssc-cgl|ssc|SSC CGL|एसएससी सीजीएल|Combined Graduate Level Examination|ssc|grad|reasoning,ga,quant,english|p
ssc-chsl|ssc|SSC CHSL|एसएससी सीएचएसएल|Combined Higher Secondary Level Examination|ssc|12|reasoning,ga,quant,english|p
ssc-mts|ssc|SSC MTS|एसएससी एमटीएस|Multi Tasking (Non-Technical) Staff and Havaldar|ssc|10|reasoning,quant,english,ga|p
ssc-gd|ssc|SSC GD Constable|एसएससी जीडी कांस्टेबल|General Duty Constable in CAPFs, NIA, SSF and Rifleman Assam Rifles|ssc|10|reasoning,gk,maths,english,hindi|p
ssc-cpo|ssc|SSC CPO|एसएससी सीपीओ|Sub-Inspector in Delhi Police and CAPFs|ssc|grad|reasoning,ga,quant,english|
ssc-stenographer|ssc|SSC Stenographer|एसएससी स्टेनोग्राफर|Stenographer Grade C and D|ssc|12|reasoning,ga,english|
ssc-je|ssc|SSC JE|एसएससी जेई|Junior Engineer (Civil, Mechanical, Electrical)|ssc|eng|reasoning,ga,tech|also=engineering
ssc-selection-post|ssc|SSC Selection Post|एसएससी सेलेक्शन पोस्ट|Selection Post Examination|ssc|var|ga,english,quant,reasoning|
ssc-jht|ssc|SSC JHT|एसएससी जेएचटी|Junior and Senior Hindi Translator|ssc|pg|english,hindi|
ssc-head-constable|ssc|Delhi Police Head Constable|दिल्ली पुलिस हेड कांस्टेबल|Head Constable (Ministerial) – Delhi Police|ssc|12|gk,reasoning,quant,cs|also=police
upsc-cse|upsc|UPSC CSE (IAS)|यूपीएससी सिविल सेवा (आईएएस)|Civil Services Examination|upsc|grad|polity,history,geo,eco,env,sci,cur,csat,ethics,essay,optional|p
upsc-ifos|upsc|UPSC IFoS|यूपीएससी आईएफओएस|Indian Forest Service Examination|upsc|grad|gk,env,optional,essay|
upsc-capf|upsc|UPSC CAPF (AC)|यूपीएससी सीएपीएफ (एसी)|Central Armed Police Forces Assistant Commandants|upsc|grad|ga,essay,english|also=police
upsc-ese|upsc|UPSC ESE (IES)|यूपीएससी ईएसई (आईईएस)|Engineering Services Examination|upsc|eng|gk,tech|also=engineering
upsc-cms|upsc|UPSC CMS|यूपीएससी सीएमएस|Combined Medical Services Examination|upsc|med|medical|also=medical
upsc-epfo|upsc|UPSC EPFO (EO/AO)|यूपीएससी ईपीएफओ (ईओ/एओ)|Enforcement Officer / Accounts Officer, EPFO|upsc|grad|ga,english,law,quant,reasoning|also=central
upsc-ies-iss|upsc|UPSC IES / ISS|यूपीएससी आईईएस / आईएसएस|Indian Economic Service / Indian Statistical Service|upsc|pg|eco,maths,english|
nda|defence|NDA & NA|एनडीए एवं एनए|National Defence Academy and Naval Academy Examination|upsc|12|maths,english,gk,sci|p
cds|defence|CDS|सीडीएस|Combined Defence Services Examination|upsc|grad|english,gk,maths|p
afcat|defence|AFCAT|एएफकैट|Air Force Common Admission Test|iaf|grad|ga,english,quant,reasoning|
agniveer-army-gd|defence|Agniveer Army GD|अग्निवीर आर्मी जीडी|Agniveer General Duty (Indian Army)|army|10|gk,sci,maths,physical|p
agniveer-army-clerk|defence|Agniveer Army Clerk / SKT|अग्निवीर आर्मी क्लर्क / एसकेटी|Agniveer Clerk / Store Keeper Technical|army|12|gk,sci,maths,english,physical|
agniveer-army-tech|defence|Agniveer Army Technical|अग्निवीर आर्मी टेक्निकल|Agniveer Technical (Indian Army)|army|12|gk,sci,maths,physical|
agniveer-army-tradesman|defence|Agniveer Army Tradesman|अग्निवीर आर्मी ट्रेड्समैन|Agniveer Tradesman (Indian Army)|army|10|gk,sci,maths,physical|
agniveer-navy-ssr|defence|Agniveer Navy SSR|अग्निवीर नेवी एसएसआर|Agniveer Senior Secondary Recruits (Indian Navy)|navy|12|maths,sci,gk,english|
agniveer-navy-mr|defence|Agniveer Navy MR|अग्निवीर नेवी एमआर|Agniveer Matric Recruits (Indian Navy)|navy|10|gk,sci,maths|
agniveer-vayu|defence|Agniveer Vayu|अग्निवीर वायु|Agniveervayu Intake (Indian Air Force)|iaf|12|english,maths,sci,reasoning,gk|
icg-navik|defence|Coast Guard Navik|तटरक्षक नाविक|Indian Coast Guard Navik (GD / DB) and Yantrik|icg|12|maths,sci,reasoning,gk,english|
icg-assistant-commandant|defence|Coast Guard Assistant Commandant|तटरक्षक असिस्टेंट कमांडेंट|Indian Coast Guard Assistant Commandant|icg|grad|reasoning,english,gk,maths,sci|
territorial-army|defence|Territorial Army|प्रादेशिक सेना|Territorial Army Officer and Soldier Recruitment|army|grad|gk,reasoning,english,maths|
ibps-po|banking|IBPS PO|आईबीपीएस पीओ|Probationary Officer / Management Trainee|ibps|grad|english,quant,reasoning,banking,di,cs|p
ibps-clerk|banking|IBPS Clerk|आईबीपीएस क्लर्क|Clerk (Customer Service Associate)|ibps|grad|english,quant,reasoning,ga,cs|p
ibps-rrb-po|banking|IBPS RRB PO|आईबीपीएस आरआरबी पीओ|Regional Rural Banks Officer Scale-I|ibps|grad|reasoning,quant,english,ga,cs|p
ibps-rrb-clerk|banking|IBPS RRB Clerk|आईबीपीएस आरआरबी क्लर्क|Regional Rural Banks Office Assistant|ibps|grad|reasoning,quant,english,ga,cs|
ibps-so|banking|IBPS SO|आईबीपीएस एसओ|Specialist Officer|ibps|var|english,ga,tech|
sbi-po|banking|SBI PO|एसबीआई पीओ|Probationary Officer|sbi|grad|english,quant,reasoning,banking,di|p
sbi-clerk|banking|SBI Clerk|एसबीआई क्लर्क|Junior Associate (Customer Support & Sales)|sbi|grad|english,quant,reasoning,ga|p
sbi-so|banking|SBI SO|एसबीआई एसओ|Specialist Cadre Officer|sbi|var|english,tech|
rbi-grade-b|banking|RBI Grade B|आरबीआई ग्रेड बी|Officers in Grade B (DR)|rbi|grad|ga,english,quant,reasoning,eco|
rbi-assistant|banking|RBI Assistant|आरबीआई असिस्टेंट|Assistant|rbi|grad|english,quant,reasoning,ga,cs|
nabard-grade-a|banking|NABARD Grade A|नाबार्ड ग्रेड ए|Assistant Manager in Grade A|nabard|grad|reasoning,english,quant,eco|
sidbi-grade-a|banking|SIDBI Grade A|सिडबी ग्रेड ए|Assistant Manager in Grade A|sidbi|grad|reasoning,english,quant,ga|
lic-aao|banking|LIC AAO|एलआईसी एएओ|Assistant Administrative Officer|lic|grad|reasoning,quant,english,ga|
lic-ado|banking|LIC ADO|एलआईसी एडीओ|Apprentice Development Officer|lic|grad|reasoning,quant,english,ga|
niacl-ao|banking|NIACL AO|एनआईएसीएल एओ|Administrative Officer (Generalist / Specialist)|niacl|grad|reasoning,english,quant,ga|
niacl-assistant|banking|NIACL Assistant|एनआईएसीएल असिस्टेंट|Assistant|niacl|grad|reasoning,english,quant|
rrb-ntpc-grad|railway|RRB NTPC (Graduate)|आरआरबी एनटीपीसी (स्नातक)|Non-Technical Popular Categories, Graduate Level|rrb|grad|ga,maths,reasoning|p
rrb-ntpc-ug|railway|RRB NTPC (Undergraduate)|आरआरबी एनटीपीसी (अंडरग्रेजुएट)|Non-Technical Popular Categories, Undergraduate Level|rrb|12|ga,maths,reasoning|
rrb-group-d|railway|RRB Group D|आरआरबी ग्रुप डी|Level 1 Posts (Track Maintainer, Helper, Assistant)|rrb|10|maths,reasoning,sci,ga|p
rrb-alp|railway|RRB ALP|आरआरबी एएलपी|Assistant Loco Pilot|rrb|10|maths,reasoning,sci,ga,tech|p
rrb-technician|railway|RRB Technician|आरआरबी टेक्नीशियन|Technician Grade I and III|rrb|10|maths,reasoning,sci,ga,tech|also=engineering
rrb-je|railway|RRB JE|आरआरबी जेई|Junior Engineer, DMS and CMA|rrb|eng|maths,reasoning,ga,sci,tech|also=engineering
rrb-misc|railway|RRB Ministerial & Isolated|आरआरबी मिनिस्टीरियल एवं आइसोलेटेड|Ministerial and Isolated Categories|rrb|var|ga,reasoning,english|
rrb-paramedical|railway|RRB Paramedical|आरआरबी पैरामेडिकल|Staff Nurse, Pharmacist and other paramedical posts|rrb|med|medical,ga,reasoning|also=medical
rpf-constable|railway|RPF Constable|आरपीएफ कांस्टेबल|Railway Protection Force Constable|rpf|10|ga,maths,reasoning,physical|also=police
rpf-si|railway|RPF SI|आरपीएफ एसआई|Railway Protection Force Sub-Inspector|rpf|grad|ga,maths,reasoning,physical|also=police
up-police-constable|police|UP Police Constable|यूपी पुलिस कांस्टेबल|Uttar Pradesh Police Constable|uppbpb|12|gk,hindi,maths,reasoning,physical|p
up-police-si|police|UP Police SI|यूपी पुलिस एसआई|Uttar Pradesh Police Sub-Inspector|uppbpb|grad|gk,hindi,maths,reasoning,physical|p
up-jail-warder|police|UP Jail Warder|यूपी जेल वार्डर|Uttar Pradesh Jail Warder|uppbpb|12|gk,hindi,maths,reasoning,physical|
delhi-police-constable|police|Delhi Police Constable|दिल्ली पुलिस कांस्टेबल|Constable (Executive) – Delhi Police|ssc|12|gk,reasoning,quant,cs,physical|p
bihar-police-constable|police|Bihar Police Constable|बिहार पुलिस सिपाही|Bihar Police Constable (Sipahi)|csbc|12|gk,maths,hindi,reasoning,physical|p
bihar-police-si|police|Bihar Police SI|बिहार पुलिस दारोगा (एसआई)|Bihar Police Sub-Inspector (Daroga)|bpssc|grad|gk,maths,hindi,reasoning,physical|
rajasthan-police-constable|police|Rajasthan Police Constable|राजस्थान पुलिस कांस्टेबल|Rajasthan Police Constable|rajpolice|12|gk,stategk,hindi,reasoning,physical|
rajasthan-police-si|police|Rajasthan Police SI|राजस्थान पुलिस एसआई|Rajasthan Police Sub-Inspector|rpsc|grad|gk,stategk,hindi,reasoning,physical|
mp-police-constable|police|MP Police Constable|एमपी पुलिस कांस्टेबल|Madhya Pradesh Police Constable|mpesb|12|gk,stategk,maths,reasoning,hindi,physical|
haryana-police-constable|police|Haryana Police Constable|हरियाणा पुलिस कांस्टेबल|Haryana Police Constable|hssc|12|gk,stategk,maths,reasoning,physical|
punjab-police-constable|police|Punjab Police Constable|पंजाब पुलिस कांस्टेबल|Punjab Police Constable|punjabpolice|12|gk,stategk,maths,reasoning,physical|
uttarakhand-police-constable|police|Uttarakhand Police Constable|उत्तराखंड पुलिस कांस्टेबल|Uttarakhand Police Constable|ukpolice|12|gk,stategk,maths,reasoning,physical|
maharashtra-police-bharti|police|Maharashtra Police Bharti|महाराष्ट्र पुलिस भर्ती|Maharashtra Police Constable|mahapolice|12|gk,maths,reasoning,physical|
gujarat-police-lrd|police|Gujarat Police LRD|गुजरात पुलिस एलआरडी|Gujarat Police Lokrakshak Dal|gujpolice|12|gk,stategk,reasoning,physical|
uppsc-pcs|state|UPPSC PCS|यूपीपीएससी पीसीएस|Combined State / Upper Subordinate Services Examination|uppsc|grad|gk,csat,hindi,essay,polity,history,geo,eco|p
bpsc|state|BPSC (Bihar PCS)|बीपीएससी (बिहार पीसीएस)|Bihar Combined Competitive Examination|bpsc|grad|gk,csat,hindi,essay,stategk|p
mppsc|state|MPPSC|एमपीपीएससी|Madhya Pradesh State Service Examination|mppsc|grad|gk,csat,essay,stategk|p
rpsc-ras|state|RPSC RAS|आरपीएससी आरएएस|Rajasthan Administrative Services Examination|rpsc|grad|gk,stategk,csat,essay|p
hpsc-hcs|state|HPSC HCS|एचपीएससी एचसीएस|Haryana Civil Services (Executive Branch)|hpsc|grad|gk,stategk,csat,essay|
ukpsc|state|UKPSC (Uttarakhand PCS)|यूकेपीएससी (उत्तराखंड पीसीएस)|Uttarakhand Combined State Civil / Upper Subordinate Services|ukpsc|grad|gk,stategk,csat,essay|
jpsc|state|JPSC|जेपीएससी|Jharkhand Combined Civil Services Examination|jpsc|grad|gk,stategk,csat,essay|
cgpsc|state|CGPSC|सीजीपीएससी|Chhattisgarh State Service Examination|cgpsc|grad|gk,stategk,csat,essay|
ppsc|state|PPSC (Punjab PCS)|पीपीएससी (पंजाब पीसीएस)|Punjab Civil Services Combined Competitive Examination|ppsc|grad|gk,stategk,csat,essay|
wbcs|state|WBCS|डब्ल्यूबीसीएस|West Bengal Civil Service Examination|wbpsc|grad|gk,stategk,english,essay|
gpsc|state|GPSC|जीपीएससी|Gujarat State Service Examination|gpsc|grad|gk,stategk,csat,essay|
mpsc|state|MPSC|एमपीएससी|Maharashtra State Service Examination|mpsc|grad|gk,stategk,csat,essay|
tnpsc-group-1|state|TNPSC Group 1|टीएनपीएससी ग्रुप 1|Tamil Nadu Combined Civil Services Examination I|tnpsc|grad|gk,stategk,essay|
tnpsc-group-4|state|TNPSC Group 4|टीएनपीएससी ग्रुप 4|Tamil Nadu Combined Civil Services Examination IV|tnpsc|10|gk,stategk,maths,lang|
kpsc-kas|state|KPSC KAS|केपीएससी केएएस|Karnataka Administrative Service Examination|kpsc|grad|gk,stategk,csat,essay|
appsc|state|APPSC Group 1|एपीपीएससी ग्रुप 1|Andhra Pradesh Group I Services|appsc|grad|gk,stategk,essay|
tgpsc|state|TGPSC Group 1|टीजीपीएससी ग्रुप 1|Telangana Group I Services|tgpsc|grad|gk,stategk,essay|
opsc-ocs|state|OPSC OCS|ओपीएससी ओसीएस|Odisha Civil Services Examination|opsc|grad|gk,stategk,essay|
kerala-psc|state|Kerala PSC|केरल पीएससी|Kerala Public Service Commission Recruitment|keralapsc|var|gk,stategk,maths,english|
hppsc|state|HPPSC HPAS|एचपीपीएससी एचपीएएस|Himachal Pradesh Administrative Services|hppsc|grad|gk,stategk,csat,essay|
jkpsc|state|JKPSC CCE|जेकेपीएससी सीसीई|Jammu & Kashmir Combined Competitive Examination|jkpsc|grad|gk,stategk,csat,essay|
upsssc-pet|subordinate|UPSSSC PET|यूपीएसएसएससी पीईटी|Preliminary Eligibility Test (Uttar Pradesh)|upsssc|10|gk,hindi,maths,reasoning,stategk|p
upsssc-lekhpal|subordinate|UP Lekhpal|यूपी लेखपाल|Uttar Pradesh Lekhpal|upsssc|12|gk,hindi,maths,reasoning|
upsssc-junior-assistant|subordinate|UPSSSC Junior Assistant|यूपीएसएसएससी जूनियर असिस्टेंट|Junior Assistant (Uttar Pradesh)|upsssc|12|gk,hindi,maths,reasoning,cs|
bssc-inter-level|subordinate|BSSC Inter Level|बीएसएससी इंटर लेवल|Bihar Inter Level Combined Competitive Examination|bssc|12|gk,maths,hindi,reasoning|
hssc-cet|subordinate|HSSC CET|एचएसएससी सीईटी|Haryana Common Eligibility Test|hssc|var|gk,stategk,maths,reasoning,hindi|p
rsmssb-patwari|subordinate|Rajasthan Patwari|राजस्थान पटवारी|Rajasthan Patwari|rsmssb|grad|gk,stategk,maths,reasoning,hindi|
rsmssb-junior-assistant|subordinate|Rajasthan Junior Assistant|राजस्थान जूनियर असिस्टेंट|Rajasthan Junior Assistant / Clerk Grade II|rsmssb|12|gk,stategk,maths,reasoning,cs|
mpesb-group-4|subordinate|MPESB Group 4|एमपीईएसबी ग्रुप 4|Madhya Pradesh Group 4 Services|mpesb|10|gk,stategk,maths,reasoning,hindi|
dsssb-assistant|subordinate|DSSSB Assistant / LDC|डीएसएसएसबी असिस्टेंट / एलडीसी|Delhi Subordinate Services (Assistant, LDC and others)|dsssb|12|gk,reasoning,maths,english,hindi|
pssssb-clerk|subordinate|PSSSB Clerk|पीएसएसएसबी क्लर्क|Punjab Clerk Recruitment|pssssb|12|gk,stategk,maths,reasoning,english|
uksssc|subordinate|UKSSSC|यूकेएसएसएससी|Uttarakhand Subordinate Service Selection Commission Exams|ukpolice|var|gk,stategk,maths,reasoning,hindi|
jssc-cgl|subordinate|JSSC CGL|जेएसएससी सीजीएल|Jharkhand Combined Graduate Level Examination|jssc|grad|gk,stategk,maths,reasoning,hindi|
cg-vyapam|subordinate|CG Vyapam|सीजी व्यापम|Chhattisgarh Vyapam Recruitment Exams|cgvyapam|var|gk,stategk,maths,reasoning|
gsssb-clerk|subordinate|GSSSB Clerk|जीएसएसएसबी क्लर्क|Gujarat Junior Clerk and allied posts|gsssb|12|gk,stategk,maths,reasoning,english|
ctet|teaching|CTET|सीटीईटी|Central Teacher Eligibility Test|cbse|teach|cdp,lang,maths,evs,sst|p
uptet|teaching|UPTET|यूपीटीईटी|Uttar Pradesh Teacher Eligibility Test|uptet|teach|cdp,lang,maths,evs,sst|p
up-supertet|teaching|UP Super TET|यूपी सुपर टेट|UP Assistant Teacher Recruitment (Super TET)|uptet|teach|cdp,lang,maths,evs|
up-tgt-pgt|teaching|UP TGT / PGT|यूपी टीजीटी / पीजीटी|Trained Graduate / Post Graduate Teacher (UP)|upessc|teach|gk,teach,subjpaper|
reet|teaching|REET / Rajasthan TET|रीट / राजस्थान टेट|Rajasthan Eligibility Examination for Teachers|rbse|teach|cdp,lang,maths,evs,sst|
btet|teaching|Bihar TET|बिहार टेट|Bihar Teacher Eligibility Test|bseb|teach|cdp,lang,maths,evs,sst|
htet|teaching|HTET|एचटीईटी|Haryana Teacher Eligibility Test|bseh|teach|cdp,lang,maths,evs,sst|
mptet|teaching|MP TET / Varg 3|एमपी टेट / वर्ग 3|Madhya Pradesh Teacher Eligibility / Primary Teacher Test|mpesb|teach|cdp,lang,maths,evs|
pstet|teaching|PSTET|पीएसटीईटी|Punjab State Teacher Eligibility Test|stateboard|teach|cdp,lang,maths,evs|
utet|teaching|Uttarakhand TET|उत्तराखंड टेट|Uttarakhand Teacher Eligibility Test|stateboard|teach|cdp,lang,maths,evs|
kvs-teacher|teaching|KVS Teacher|केवीएस शिक्षक|KVS PRT, TGT, PGT Recruitment|kvs|teach|gk,reasoning,english,hindi,subjpaper,cdp|p
nvs-teacher|teaching|NVS Teacher|एनवीएस शिक्षक|Navodaya TGT, PGT Recruitment|nvs|teach|gk,reasoning,english,hindi,subjpaper|
dsssb-teacher|teaching|DSSSB Teacher|डीएसएसएसबी शिक्षक|DSSSB PRT, TGT, PGT|dsssb|teach|gk,reasoning,english,hindi,subjpaper|
ugc-net|teaching|UGC NET|यूजीसी नेट|National Eligibility Test (Assistant Professor / JRF)|nta|pg|teach,subjpaper|p
gate|engineering|GATE|गेट|Graduate Aptitude Test in Engineering|gate|eng|ga,maths,tech|p
isro-scientist|engineering|ISRO Scientist/Engineer 'SC'|इसरो साइंटिस्ट / इंजीनियर 'एससी'|ISRO Centralised Recruitment|isro|eng|tech|also=central
drdo-ceptam|engineering|DRDO CEPTAM|डीआरडीओ सेप्टम|DRDO Centre for Personnel Talent Management Recruitment|drdo|eng|english,reasoning,tech|also=central
up-judiciary|law|UP PCS-J|यूपी पीसीएस-जे|Uttar Pradesh Judicial Services (Civil Judge, Junior Division)|uppsc|law|law,gk,english|
bihar-judiciary|law|Bihar Judicial Services|बिहार न्यायिक सेवा|Bihar Civil Judge (Junior Division)|bpsc|law|law,gk,english|
rajasthan-judiciary|law|Rajasthan Judicial Service|राजस्थान न्यायिक सेवा|Rajasthan Judicial Service (RJS)|hc|law|law,gk,english|
mp-civil-judge|law|MP Civil Judge|एमपी सिविल जज|Madhya Pradesh Civil Judge Class II|hc|law|law,gk,english|
delhi-judicial|law|Delhi Judicial Service|दिल्ली न्यायिक सेवा|Delhi Judicial Service Examination|hc|law|law,gk,english|
aiims-norcet|medical|AIIMS NORCET|एम्स नॉरसेट|Nursing Officer Recruitment Common Eligibility Test|aiims|med|medical,ga|p
aiims-cre|medical|AIIMS CRE|एम्स सीआरई|AIIMS Common Recruitment Examination|aiims|var|ga,english,reasoning|
esic-staff-nurse|medical|ESIC Staff Nurse|ईएसआईसी स्टाफ नर्स|Staff Nurse (ESIC)|esic|med|medical,ga,reasoning|
esic-pharmacist|medical|ESIC Pharmacist|ईएसआईसी फार्मासिस्ट|Pharmacist (ESIC)|esic|med|medical,ga|
up-cho|medical|UP CHO|यूपी सीएचओ|Community Health Officer (Uttar Pradesh)|uphealth|med|medical,gk|
epfo-ssa|central|EPFO SSA|ईपीएफओ एसएसए|Social Security Assistant / Stenographer|epfo|12|english,gk,reasoning,quant,cs|
esic-udc|central|ESIC UDC / MTS|ईएसआईसी यूडीसी / एमटीएस|Upper Division Clerk, Multi Tasking Staff|esic|12|english,gk,reasoning,quant|
fci-assistant|central|FCI Assistant Grade III|एफसीआई असिस्टेंट ग्रेड 3|Assistant Grade III (General, Depot, Accounts, Technical)|fci|grad|english,reasoning,quant,gk|
india-post-gds|central|India Post GDS|इंडिया पोस्ट जीडीएस|Gramin Dak Sevak (Merit-based selection)|indiapost|10||p
ib-acio|central|IB ACIO|आईबी एसीआईओ|Assistant Central Intelligence Officer Grade II/Executive|mha|grad|ga,quant,reasoning,english|
csir-asst|central|CSIR SO / ASO|सीएसआईआर एसओ / एएसओ|Section Officer and Assistant Section Officer|csir|grad|gk,reasoning,english,quant|
bsf-hc|central|BSF Head Constable|बीएसएफ हेड कांस्टेबल|BSF Head Constable (Ministerial / Radio Operator)|Border Security Force~सीमा सुरक्षा बल|12|gk,reasoning,maths,english,physical|also=police
"""
