// Ported verbatim from the KirtanSetu prototype (kirtansetu_source.html).
// Edit here; this is now the source of truth.
import type { Temple } from "../types";

export const INITIAL_TEMPLES: Temple[] = [
  {
    "id": "sankat-mochan-kashi",
    "spiritualCity": "kashi",
    "nameHi": "श्री संकट मोचन हनुमान मंदिर",
    "nameEn": "Sankat Mochan Hanuman Temple",
    "cityHi": "काशी (वाराणसी)",
    "cityEn": "Kashi (Varanasi)",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 25.2821,
    "lng": 83,
    "mode": "kirtan",
    "deityHi": "श्री संकट मोचन हनुमान जी",
    "deityEn": "Lord Hanuman (Sankat Mochan)",
    "timings": "5:00 AM – 10:00 PM",
    "scheduleHi": "प्रातः व संध्या सुंदरकांड, हनुमान चालीसा व मंगल-शनि महासंकीर्तन",
    "scheduleEn": "Daily Sundarkand, Hanuman Chalisa & vibrant Tue/Sat Sankirtan",
    "significanceHi": "16वीं शताब्दी में गोस्वामी तुलसीदास जी द्वारा अस्सी नदी के निकट स्थापित। मान्यता है कि यहीं तुलसीदास जी को भगवान हनुमान के प्रत्यक्ष दर्शन हुए थे। यहाँ की अनूठी विशेषता यह है कि श्री हनुमान जी अपने आराध्य प्रभु श्रीराम के ठीक सम्मुख विराजमान हैं। बेसन के लड्डू का विशेष प्रसाद अर्पित होता है।",
    "significanceEn": "Established in the early 16th century by saint-poet Goswami Tulsidas near the Assi River, where he had a divine vision of Lord Hanuman. Uniquely, Lord Hanuman faces Lord Rama directly. Besan ke ladoo is offered as prasad.",
    "dosHi": [
      "मंगलवार व शनिवार को कीर्तन मंडली के साथ खुलकर ताली बजाएँ और सुंदरकांड गाएँ",
      "कोई वाद्ययंत्र न हो तो भाव से ताली बजाकर संकीर्तन में सहभागी बनें",
      "परिसर की स्वच्छता बनाए रखें और शांत कतार में दर्शन करें"
    ],
    "dosEn": [
      "Join the kirtan mandali wholeheartedly with clapping and Sundarkand chanting",
      "Even without an instrument, clap rhythmically and sing along in devotion",
      "Keep the courtyard clean and follow the darshan queue patiently"
    ],
    "dontsHi": [
      "मोबाइल फोन व कैमरा मंदिर के मुख्य परिसर में ले जाना वर्जित है",
      "परिसर के वानरों को छेड़ें नहीं और प्रसाद सुरक्षित रखें"
    ],
    "dontsEn": [
      "Mobile phones and cameras are strictly prohibited inside the main premises",
      "Do not tease monkeys around the courtyard; keep prasad covered"
    ],
    "equipNeedHi": "नई शीशम ढोलक, 4 जोड़ी पीतल मंजीरा व पोर्टेबल साउंड माइक",
    "equipNeedEn": "New Sheesham Dholak, 4 pairs brass manjeera & portable mic",
    "equipRaised": 0,
    "equipTarget": 4000,
    "updatedAt": "25 Nov 2026",
    "updatedBy": "कीर्तन मंडली (काशी)",
    "image": "kirtan"
  },
  {
    "id": "kashi-vishwanath-kashi",
    "spiritualCity": "kashi",
    "nameHi": "श्री काशी विश्वनाथ ज्योतिर्लिंग मंदिर",
    "nameEn": "Shri Kashi Vishwanath Temple",
    "cityHi": "काशी (वाराणसी)",
    "cityEn": "Kashi (Varanasi)",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 25.3108,
    "lng": 83.0106,
    "mode": "both",
    "deityHi": "बाबा श्री काशी विश्वनाथ (द्वादश ज्योतिर्लिंग)",
    "deityEn": "Lord Vishwanath (Shiva Jyotirlinga)",
    "timings": "3:00 AM – 11:00 PM",
    "scheduleHi": "मंगला आरती 3:30 AM, भोग आरती 12:00 PM, सप्तर्षि आरती 7:30 PM व शृंगार आरती 11:00 PM",
    "scheduleEn": "Mangala Aarti 3:30 AM, Bhog 12:00 PM, Saptarishi Aarti 7:30 PM, Shringar 11:00 PM",
    "significanceHi": "स्कंद पुराण के काशी खंड में वर्णित द्वादश ज्योतिर्लिंगों में प्रमुख। वर्तमान भव्य मंदिर का पुनर्निर्माण 1780 में महारानी अहिल्याबाई होलकर ने कराया और 1835 में महाराजा रणजीत सिंह ने शिखर पर स्वर्ण पत्र चढ़वाया। 2021 में काशी विश्वनाथ धाम कॉरिडोर से इसे सीधे माँ गंगा से जोड़ा गया।",
    "significanceEn": "One of the twelve sacred Jyotirlingas celebrated in the Kashi Khanda of the Skanda Purana. Rebuilt in 1780 by Maharani Ahilyabai Holkar and gold-plated in 1835 by Maharaja Ranjit Singh, with the Ganga-connecting Dham Corridor inaugurated in 2021.",
    "dosHi": [
      "सप्तर्षि आरती के समय वैदिक मंत्रोच्चार व डमरू नाद का श्रद्धापूर्वक श्रवण करें",
      "विश्वनाथ धाम चौक में शांत मन से शिव पंचाक्षरी मंत्र ('ॐ नमः शिवाय') का जप करें",
      "मुख्य दर्शन से पूर्व मोबाइल व इलेक्ट्रॉनिक सामान लॉकर में जमा करें"
    ],
    "dosEn": [
      "Experience the Vedic Saptarishi Aarti and sacred damru resonance reverently",
      "Chant 'Om Namah Shivaya' calmly in the Kashi Vishwanath Dham courtyard",
      "Deposit mobile phones and electronics at the cloakroom before entry"
    ],
    "dontsHi": [
      "गर्भगृह के भीतर अत्यधिक शोर, धक्का-मुक्की या फोटोग्राफी बिल्कुल न करें",
      "कतार तोड़कर आगे बढ़ने का प्रयास न करें"
    ],
    "dontsEn": [
      "Do not crowd, shout loudly, or attempt photography inside the sanctum",
      "Do not break the darshan queue"
    ],
    "equipNeedHi": "संध्या शिव स्तुति मंडली हेतु पारंपरिक डमरू व शंख सेट",
    "equipNeedEn": "Traditional damru & conch set for evening Shiva stuti mandali",
    "equipRaised": 0,
    "equipTarget": 3500,
    "image": "hero"
  },
  {
    "id": "tulsi-manas-kashi",
    "spiritualCity": "kashi",
    "nameHi": "तुलसी मानस मंदिर",
    "nameEn": "Tulsi Manas Mandir",
    "cityHi": "काशी (वाराणसी)",
    "cityEn": "Kashi (Varanasi)",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 25.2872,
    "lng": 83.0004,
    "mode": "kirtan",
    "deityHi": "प्रभु श्रीराम, माता सीता, लक्ष्मण व हनुमान जी",
    "deityEn": "Lord Rama, Mata Sita & Goswami Tulsidas Heritage",
    "timings": "5:30 AM – 12:00 PM, 3:30 PM – 9:00 PM",
    "scheduleHi": "नियमित श्रीरामचरितमानस चौपाई पाठ एवं सायंकालीन रामनाम संकीर्तन",
    "scheduleEn": "Daily Ramcharitmanas chaupai recitation & evening Ram-Naam kirtan",
    "significanceHi": "यह वही पावन स्थान है जहाँ 16वीं शताब्दी में गोस्वामी तुलसीदास जी ने अवधी भाषा में 'श्रीरामचरितमानस' महाकाव्य की रचना की थी। वर्ष 1964 में सुरेका परिवार द्वारा निर्मित इस श्वेत संगमरमर मंदिर की भीतरी दीवारों पर संपूर्ण रामचरितमानस की चौपाइयाँ उत्कीर्ण हैं।",
    "significanceEn": "Built in 1964 at the exact sacred spot where Goswami Tulsidas composed the Ramcharitmanas in the 16th century. The entire text of the Ramcharitmanas is engraved across its white marble inner walls.",
    "dosHi": [
      "दीवारों पर उत्कीर्ण रामचरितमानस की चौपाइयों का लयबद्ध पाठ व कीर्तन करें",
      "संध्या मानस गायन में ताली बजाकर मधुर स्वर में सम्मिलित हों"
    ],
    "dosEn": [
      "Recite the engraved Ramcharitmanas verses and join evening Ram-Naam kirtan",
      "Participate gently with rhythmic clapping during collective Manas singing"
    ],
    "dontsHi": [
      "संगमरमर की उत्कीर्ण दीवारों को स्पर्श कर गंदा न करें",
      "प्रदर्शनी कक्ष में शांति भंग न करें"
    ],
    "dontsEn": [
      "Do not touch or mark the engraved marble scripture walls",
      "Maintain decorum in the upper diorama gallery"
    ],
    "equipNeedHi": "मानस पाठ मंडली हेतु हारमोनियम, ढोलक व रामचरितमानस प्रतियाँ",
    "equipNeedEn": "Harmonium, dholak & Ramcharitmanas copies for chanting group",
    "equipRaised": 0,
    "equipTarget": 2800,
    "image": "kirtan"
  },
  {
    "id": "dashashwamedh-ghat-kashi",
    "spiritualCity": "kashi",
    "nameHi": "दशाश्वमेध घाट (संध्या गंगा आरती)",
    "nameEn": "Dashashwamedh Ghat (Ganga Aarti)",
    "cityHi": "काशी (वाराणसी)",
    "cityEn": "Kashi (Varanasi)",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 25.3072,
    "lng": 83.0103,
    "mode": "kirtan",
    "deityHi": "माँ गंगा एवं बाबा विश्वनाथ",
    "deityEn": "Maa Ganga & Kashi Heritage",
    "timings": "24 घंटे खुला • संध्या गंगा आरती सूर्यास्त पर (6:00–7:00 PM)",
    "scheduleHi": "प्रतिदिन संध्या भव्य गंगा आरती, शंखनाद, घंटा-घड़ियाल व सामूहिक भजन",
    "scheduleEn": "Daily dusk Maha Ganga Aarti, conch resonance & collective devotional chanting",
    "significanceHi": "काशी का सबसे प्राचीन व जीवंत घाट। पौराणिक मान्यता है कि भगवान ब्रह्मा ने यहाँ भगवान शिव के स्वागत हेतु दस अश्वमेध यज्ञ (दशाश्वमेध) किए थे। प्रतिदिन संध्या समय यहाँ हजारों श्रद्धालु एक स्वर में माँ गंगा की आरती व संकीर्तन में सहभागी होते हैं।",
    "significanceEn": "Varanasi's most iconic riverfront ghat, believed to be where Lord Brahma performed the ten-horse Dashashwamedha Yajna to welcome Lord Shiva. Every evening at dusk, priests lead the famous multi-tiered Ganga Aarti with thousands chanting together.",
    "dosHi": [
      "आरती से 45 मिनट पूर्व स्थान ग्रहण करें और सामूहिक भजन-ताली में जुड़ें",
      "आरती के समय शंखनाद और गंगा स्तुति में पूरे उत्साह से भाग लें"
    ],
    "dosEn": [
      "Arrive 45 minutes before sunset and join the collective clapping and Ganga hymns",
      "Sing along wholeheartedly with the rhythmic bells and evening chants"
    ],
    "dontsHi": [
      "गंगा जल में प्लास्टिक, पॉलीथिन या कचरा कदापि न फेंकें",
      "भीड़भाड़ वाली सीढ़ियों पर धक्का-मुक्की से बचें"
    ],
    "dontsEn": [
      "Never litter or throw plastic into the sacred Ganga",
      "Avoid pushing on the crowded stone steps during dusk"
    ],
    "equipNeedHi": "घाट भजन मंडली हेतु पीतल झांझ, मंजीरा व बैकअप बैटरी स्पीकर",
    "equipNeedEn": "Brass jhanjh, manjeera & backup speaker for ghat bhajan group",
    "equipRaised": 0,
    "equipTarget": 3500,
    "image": "hero"
  },
  {
    "id": "assi-ghat-kashi",
    "spiritualCity": "kashi",
    "nameHi": "अस्सी घाट (सुबह-ए-बनारस)",
    "nameEn": "Assi Ghat (Subah-e-Banaras)",
    "cityHi": "काशी (वाराणसी)",
    "cityEn": "Kashi (Varanasi)",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 25.2886,
    "lng": 83.0068,
    "mode": "both",
    "deityHi": "माँ गंगा, अस्सी संगम एवं वैदिक प्रभात साधना",
    "deityEn": "Maa Ganga, Assi Confluence & Vedic Dawn",
    "timings": "24 घंटे खुला • सुबह-ए-बनारस प्रातः 5:00 AM से",
    "scheduleHi": "प्रातः 5:00 AM वैदिक मंत्रोच्चार, यज्ञ, शास्त्रीय राग-भजन व ध्यान-योग; संध्या आरती",
    "scheduleEn": "5:00 AM Subah-e-Banaras Vedic chanting, yagna, classical morning raga & yoga",
    "significanceHi": "वाराणसी का सबसे दक्षिणी घाट, जहाँ अस्सी और गंगा नदी का संगम होता है। मान्यता है कि यहीं संत गोस्वामी तुलसीदास जी ने अपनी देह त्यागकर परमधाम प्राप्त किया था। वर्ष 2014 से प्रतिदिन सूर्योदय से पूर्व 'सुबह-ए-बनारस' में वैदिक पाठ, शास्त्रीय संगीत व ध्यान का निःशुल्क आयोजन होता है।",
    "significanceEn": "Varanasi's southernmost ghat at the confluence of the Assi and Ganga rivers, where Goswami Tulsidas left for his heavenly abode. Since 2014, it hosts the free daily dawn 'Subah-e-Banaras' featuring Vedic recitation, yagna, classical ragas, and meditation.",
    "dosHi": [
      "प्रातः 5:00 बजे शांत भाव से बैठकर वैदिक मंत्रोच्चार, शास्त्रीय भजन व ध्यान का अनुभव करें",
      "संध्या गंगा आरती के समय सामूहिक कीर्तन में ताली बजाकर जुड़ें"
    ],
    "dosEn": [
      "Arrive at 5:00 AM for peaceful Vedic chanting, morning ragas, and sunrise meditation",
      "Join the joyful evening aarti and kirtan with rhythmic clapping"
    ],
    "dontsHi": [
      "प्रातःकालीन वैदिक पाठ व शास्त्रीय गायन के समय ऊँची बातचीत न करें",
      "घाट की सीढ़ियों पर गंदगी न फैलाएँ"
    ],
    "dontsEn": [
      "Avoid loud conversation during the dawn Vedic recitation and classical music",
      "Keep the historic ghat steps clean"
    ],
    "equipNeedHi": "प्रातः शास्त्रीय भजन मंच हेतु तानपूरा, तबला व माइक स्टैंड",
    "equipNeedEn": "Tanpura, tabla & mic stand for dawn devotional music circle",
    "equipRaised": 0,
    "equipTarget": 2600,
    "image": "meditation"
  },
  {
    "id": "iskcon-vrindavan",
    "spiritualCity": "vrindavan",
    "nameHi": "इस्कॉन श्री श्री कृष्ण बलराम मंदिर (24x7 अखंड कीर्तन)",
    "nameEn": "ISKCON Sri Krishna Balaram Mandir (24-Hr Kirtan)",
    "cityHi": "वृंदावन",
    "cityEn": "Vrindavan",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 27.5724,
    "lng": 77.6778,
    "mode": "kirtan",
    "deityHi": "श्री श्री कृष्ण बलराम, श्री राधा श्यामसुंदर एवं गौर-निताई",
    "deityEn": "Sri Sri Krishna Balaram, Radha Shyamsundar & Gaura Nitai",
    "timings": "4:10 AM – 12:45 PM, 4:00 PM – 8:45 PM (कीर्तन 24 घंटे)",
    "scheduleHi": "24 घंटे अखंड 'हरे कृष्ण महामंत्र' कीर्तन — मृदंग, करताल व सामूहिक नृत्य-संकीर्तन",
    "scheduleEn": "Non-stop 24-Hour Hare Krishna Mahamantra Kirtan with mridanga & kartals",
    "significanceHi": "20 अप्रैल 1975 (रामनवमी) को श्रील ए.सी. भक्तिवेदांत स्वामी प्रभुपाद द्वारा रमण रेती, वृंदावन में स्थापित। वर्ष 1986 में श्रीपाद ऐन्द्र प्रभु द्वारा पुनर्जीवित यहाँ का 24 घंटे का अखंड कीर्तन विश्व भर के कीर्तन प्रेमियों का प्रमुख केंद्र है।",
    "significanceEn": "Inaugurated on Ram Navami (April 20, 1975) by Srila A.C. Bhaktivedanta Swami Prabhupada in Raman Reti, Vrindavan. Revitalized by Sripad Aindra Prabhu in 1986, its continuous 24-hour kirtan attracts devotees globally.",
    "dosHi": [
      "मुख्य कीर्तन हॉल में खुलकर हाथ उठाकर ताली बजाएँ और महामंत्र गाएँ",
      "मृदंग व करताल की लय के साथ सामूहिक संकीर्तन में सहभागी बनें",
      "श्रील प्रभुपाद समाधि स्थल पर शांत प्रणाम करें"
    ],
    "dosEn": [
      "Clap joyfully and sing the Hare Krishna Mahamantra in the main kirtan hall",
      "Join the rhythmic 24-hour kirtan circle with full devotion",
      "Pay peaceful respects at Srila Prabhupada's Samadhi Mandir"
    ],
    "dontsHi": [
      "कीर्तन हॉल में खड़े होकर फोन पर बात न करें",
      "आरती के समय मुख्य गलियारे का मार्ग अवरुद्ध न करें"
    ],
    "dontsEn": [
      "Do not talk on phones inside the kirtan hall",
      "Keep main walkways clear during crowded evening arati"
    ],
    "equipNeedHi": "अखंड कीर्तन मंडली हेतु 2 मृदंग, 6 जोड़ी करताल व हारमोनियम मरम्मत",
    "equipNeedEn": "2 mridangas, 6 pairs kartals & harmonium servicing for 24-hr kirtan",
    "equipRaised": 0,
    "equipTarget": 4500,
    "image": "kirtan"
  },
  {
    "id": "banke-bihari-vrindavan",
    "spiritualCity": "vrindavan",
    "nameHi": "श्री बांके बिहारी मंदिर",
    "nameEn": "Banke Bihari Temple",
    "cityHi": "वृंदावन",
    "cityEn": "Vrindavan",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 27.5798,
    "lng": 77.6905,
    "mode": "kirtan",
    "deityHi": "ठाकुर श्री बांके बिहारी जी (राधा-कृष्ण युगल स्वरूप)",
    "deityEn": "Thakur Shri Banke Bihari Ji",
    "timings": "प्रातः व संध्या दर्शन (ऋतु अनुसार)",
    "scheduleHi": "निरंतर 'राधे-राधे' व 'बांके बिहारी लाल की जय' संकीर्तन",
    "scheduleEn": "Continuous 'Radhe Radhe' chanting & festive Pad-Gayan",
    "significanceHi": "16वीं शताब्दी के महान संगीतज्ञ संत स्वामी हरिदास जी को निधिवन में श्री राधा-कृष्ण का संयुक्त विग्रह 'कुंज बिहारी' रूप में प्रकट हुआ था। त्रिभंगी मुद्रा के कारण भक्त इन्हें 'बांके बिहारी' कहते हैं। वर्तमान मंदिर लगभग 1864 में निर्मित हुआ और यहाँ की फूल बंगला सेवा व बिहार पंचमी प्रसिद्ध हैं।",
    "significanceEn": "The self-manifested united form of Radha-Krishna in Tribhanga posture appeared to 16th-century musician-saint Swami Haridas at Nidhivan. Moved to the present temple around 1864, it is celebrated for Phool Bangla Seva and Bihar Panchami.",
    "dosHi": [
      "भक्ति भाव से 'राधे-राधे' व बिहारी जी के संकीर्तन में ताली बजाकर जुड़ें",
      "झांकी दर्शन (पर्दा खुलने-बंद होने की परंपरा) का सम्मान करें"
    ],
    "dosEn": [
      "Chant 'Radhe Radhe' joyfully with clapping during darshan",
      "Respect the traditional Jhanki curtain darshan intervals"
    ],
    "dontsHi": [
      "दर्शन के समय एकटक घूरने के बजाय संक्षिप्त दर्शन कर आगे बढ़ें",
      "चश्मा व कीमती सामान संकरी गलियों में सुरक्षित रखें"
    ],
    "dontsEn": [
      "Keep moving smoothly after brief darshan so all devotees get a view",
      "Secure eyeglasses and valuables carefully in the old kunj lanes"
    ],
    "equipNeedHi": "ब्रज कीर्तन मंडली हेतु पखावज, करताल व हैंडहेल्ड साउंड सिस्टम",
    "equipNeedEn": "Pakhawaj, kartal & portable sound unit for Braj kirtan group",
    "equipRaised": 0,
    "equipTarget": 5500,
    "updatedAt": "23 Nov 2026",
    "updatedBy": "श्रद्धालु सत्यापन",
    "image": "kirtan"
  },
  {
    "id": "prem-mandir-vrindavan",
    "spiritualCity": "vrindavan",
    "nameHi": "प्रेम मंदिर, वृंदावन",
    "nameEn": "Prem Mandir, Vrindavan",
    "cityHi": "वृंदावन",
    "cityEn": "Vrindavan",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 27.5725,
    "lng": 77.6725,
    "mode": "kirtan",
    "deityHi": "श्री राधा-कृष्ण (प्रथम तल) एवं श्री सीताराम (द्वितीय तल)",
    "deityEn": "Shri Radha-Krishna & Shri Sita-Ram",
    "timings": "8:30 AM – 12:00 PM, 4:30 PM – 8:30 PM",
    "scheduleHi": "दैनिक राधे-राधे संकीर्तन, संध्या आरती एवं संगीतमय फव्वारा",
    "scheduleEn": "Daily Radhe-Radhe sankirtan, evening aarti & musical fountain",
    "significanceHi": "जगद्गुरु श्री कृपालु जी महाराज द्वारा स्थापित और 17 फरवरी 2012 को लोकार्पित। सफेद इटैलियन करारा संगमरमर से 11 वर्षों में निर्मित इस भव्य मंदिर के प्रथम तल पर श्री राधा-कृष्ण और द्वितीय तल पर श्री सीताराम जी विराजमान हैं।",
    "significanceEn": "Established by Jagadguru Shri Kripalu Ji Maharaj and inaugurated on February 17, 2012. Carved from white Italian Carrara marble over 11 years, it enshrines Radha-Krishna on the first level and Sita-Ram on the second.",
    "dosHi": [
      "मंदिर प्रांगण में मधुर राधे-राधे संकीर्तन व आरती में ताली के साथ जुड़ें",
      "प्रथम व द्वितीय दोनों तलों के दर्शन शांतिपूर्वक करें"
    ],
    "dosEn": [
      "Join the melodious Radhe-Radhe sankirtan and evening aarti",
      "Visit both the Radha-Krishna and Sita-Ram shrine levels reverently"
    ],
    "dontsHi": [
      "संध्या प्रकाश प्रदर्शनी के दौरान लॉन या सजावट को नुकसान न पहुँचाएँ",
      "दर्शन कक्ष में धक्का-मुक्की न करें"
    ],
    "dontsEn": [
      "Do not step on manicured gardens during evening illumination",
      "Avoid crowding inside the marble sanctum"
    ],
    "equipNeedHi": "सत्संग मंडली हेतु वायरलेस माइक व पीतल मंजीरा सेट",
    "equipNeedEn": "Wireless mic & brass manjeera set for satsang kirtan group",
    "equipRaised": 0,
    "equipTarget": 3000,
    "updatedAt": "24 Nov 2026",
    "updatedBy": "मंदिर आयोजक (कानपुर)",
    "image": "hero"
  },
  {
    "id": "hanuman-garhi-ayodhya",
    "spiritualCity": "ayodhya",
    "nameHi": "श्री हनुमान गढ़ी मंदिर, अयोध्या",
    "nameEn": "Hanuman Garhi Temple, Ayodhya",
    "cityHi": "अयोध्या",
    "cityEn": "Ayodhya",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 26.7956,
    "lng": 82.2016,
    "mode": "kirtan",
    "deityHi": "बाल हनुमान जी (माता अंजनी की गोद में विराजमान)",
    "deityEn": "Lord Hanuman (with Mata Anjani)",
    "timings": "4:00 AM – 10:00 PM",
    "scheduleHi": "निरंतर हनुमान चालीसा, सुंदरकांड पाठ व 'जय श्री राम / जय बजरंगबली' संकीर्तन",
    "scheduleEn": "Continuous Hanuman Chalisa, Sundarkand & vibrant devotional chanting",
    "significanceHi": "अयोध्या के मध्य स्थित 10वीं शताब्दी का ऐतिहासिक दुर्ग-शैली मंदिर। मान्यता है कि लंका विजय के बाद भगवान श्रीराम के साथ लौटने पर हनुमान जी यहीं निवास कर रामकोट की रक्षा करते थे। परंपरा के अनुसार राम मंदिर दर्शन से पूर्व हनुमान गढ़ी के दर्शन किए जाते हैं।",
    "significanceEn": "A 10th-century hilltop fortress-style shrine in central Ayodhya where Lord Hanuman is believed to guard Ramkot, enshrined in the lap of Mata Anjani. Traditionally visited before Ram Janmabhoomi darshan.",
    "dosHi": [
      "भक्ति भाव से हनुमान चालीसा व कीर्तन गाते हुए 76 सीढ़ियाँ चढ़ें",
      "मंगलवार-शनिवार को स्थानीय मंडली के साथ ताली बजाकर सुंदरकांड में जुड़ें"
    ],
    "dosEn": [
      "Chant Hanuman Chalisa joyfully while ascending the 76 steps",
      "Join local mandalis for clapping Sundarkand kirtan on Tue/Sat"
    ],
    "dontsHi": [
      "सीढ़ियों पर रुककर भीड़ अवरुद्ध न करें",
      "प्रसाद चढ़ाते समय धैर्य रखें व स्वच्छता बनाए रखें"
    ],
    "dontsEn": [
      "Do not block the narrow stairs during peak hours",
      "Maintain cleanliness while offering prasad"
    ],
    "equipNeedHi": "हनुमान गढ़ी संकीर्तन मंडली हेतु 2 ढोलक, झांझ व लाउडस्पीकर यूनिट",
    "equipNeedEn": "2 dholaks, jhanjh & PA unit for Hanuman Garhi kirtan mandali",
    "equipRaised": 0,
    "equipTarget": 3600,
    "image": "kirtan"
  },
  {
    "id": "ram-mandir-ayodhya",
    "spiritualCity": "ayodhya",
    "nameHi": "श्री राम जन्मभूमि मंदिर, अयोध्या",
    "nameEn": "Shri Ram Janmabhoomi Mandir",
    "cityHi": "अयोध्या",
    "cityEn": "Ayodhya",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 26.7956,
    "lng": 82.1943,
    "mode": "both",
    "deityHi": "प्रभु श्री रामलला सरकार",
    "deityEn": "Prabhu Shri Ram Lalla",
    "timings": "7:00 AM – 10:00 PM",
    "scheduleHi": "श्रृंगार, भोग एवं संध्या आरती; शांत व अनुशासित रामनाम स्मरण",
    "scheduleEn": "Shringar, Bhog & Sandhya Aarti with reverent Ram-Naam chanting",
    "significanceHi": "सप्तपुरियों में प्रथम पवित्र अयोध्या धाम में भगवान श्रीराम की जन्मभूमि पर नागर शैली में निर्मित भव्य मंदिर। 22 जनवरी 2024 को श्री रामलला की प्राण-प्रतिष्ठा संपन्न हुई। यह सनातन आस्था, मर्यादा और भक्ति का वैश्विक केंद्र है।",
    "significanceEn": "Built in classical Nagara architecture at Lord Rama's birthplace in Ayodhya (first among the seven Sapta Puri cities) and consecrated on January 22, 2024 as a global center of Ram Bhakti.",
    "dosHi": [
      "गर्भगृह में शांत भाव से प्रभु रामलला का दर्शन व मानसिक नाम-जप करें",
      "परिसर के निर्धारित मार्ग व सुरक्षा निर्देशों का पूर्ण पालन करें"
    ],
    "dosEn": [
      "Observe serene, focused darshan and gentle Ram-Naam remembrance inside",
      "Follow the designated darshan pathways and volunteer guidance"
    ],
    "dontsHi": [
      "मोबाइल फोन, कैमरा, स्मार्टवॉच या बड़े बैग अंदर ले जाना पूर्णतः प्रतिबंधित है",
      "दर्शन मार्ग पर रुककर नारेबाजी या भीड़ न लगाएँ"
    ],
    "dontsEn": [
      "Phones, cameras, smartwatches, and bags are strictly prohibited inside",
      "Do not halt or shout along the moving darshan corridor"
    ],
    "equipNeedHi": "अयोध्या परिक्रमा मार्ग कीर्तन मंडली हेतु पोर्टेबल हारमोनियम व मंजीरा",
    "equipNeedEn": "Portable harmonium & manjeera for Ayodhya Parikrama kirtan group",
    "equipRaised": 0,
    "equipTarget": 4000,
    "image": "hero"
  },
  {
    "id": "kanak-bhawan-ayodhya",
    "spiritualCity": "ayodhya",
    "nameHi": "कनक भवन मंदिर, अयोध्या",
    "nameEn": "Kanak Bhawan Temple, Ayodhya",
    "cityHi": "अयोध्या",
    "cityEn": "Ayodhya",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 26.7981,
    "lng": 82.1992,
    "mode": "kirtan",
    "deityHi": "श्री सीताराम जी (तीन युगल विग्रह)",
    "deityEn": "Shri Sita-Ram (Three Sacred Pairs)",
    "timings": "8:00 AM – 12:00 PM, 4:30 PM – 9:45 PM",
    "scheduleHi": "प्रातः व संध्या मधुर अवधी सीताराम भजन, बधाई गीत व संकीर्तन",
    "scheduleEn": "Morning & evening Awadhi Sita-Ram bhajans, badhai songs & kirtan",
    "significanceHi": "रामकोट के उत्तर-पूर्व में स्थित 'स्वर्ण महल'। पौराणिक मान्यता है कि माता कैकेयी ने विवाह उपरांत माता सीता को यह भवन मुँह-दिखाई में भेंट किया था। द्वापर में श्रीकृष्ण व मध्यकाल में महाराज विक्रमादित्य द्वारा जीर्णोद्धार के पश्चात वर्तमान भव्य रूप महारानी वृषभानु कुँवरि ने बनवाया।",
    "significanceEn": "Known as the 'Golden Palace' northeast of Ramkot, believed to have been gifted by Queen Kaikeyi to Mata Sita after her marriage. Renovated across eras including by Maharani Vrishabhanu Kunwari, enshrining three sacred pairs of Rama and Sita.",
    "dosHi": [
      "प्रांगण में बैठकर मधुर 'सीताराम-सीताराम' भजन व ताली संकीर्तन में शामिल हों",
      "अवधी भक्ति संगीत व आरती का शांत आनंद लें"
    ],
    "dosEn": [
      "Sit in the courtyard and join the melodious 'Sitaram' bhajan & clapping",
      "Enjoy traditional Awadhi devotional songs during evening aarti"
    ],
    "dontsHi": [
      "गर्भगृह के बिल्कुल समीप अत्यधिक शोर न करें",
      "भवन की नक्काशी व दीवारों को हानि न पहुँचाएँ"
    ],
    "dontsEn": [
      "Avoid loud noise directly in front of the sanctum",
      "Respect the historic palace carvings and courtyard"
    ],
    "equipNeedHi": "अवधी भजन मंडली हेतु नई ढोलक, मंजीरा व ध्वनि विस्तारक",
    "equipNeedEn": "New dholak, manjeera & sound box for Awadhi bhajan group",
    "equipRaised": 0,
    "equipTarget": 2500,
    "image": "kirtan"
  },
  {
    "id": "jk-temple-kanpur",
    "spiritualCity": "kanpur",
    "nameHi": "श्री राधाकृष्ण मंदिर (जे.के. मंदिर)",
    "nameEn": "Shri Radhakrishna Temple (JK Temple)",
    "cityHi": "कानपुर",
    "cityEn": "Kanpur",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 26.4738,
    "lng": 80.3062,
    "mode": "both",
    "deityHi": "श्री राधाकृष्ण, श्री लक्ष्मीनारायण व श्री अर्धनारीश्वर",
    "deityEn": "Shri Radhakrishna & Pancha-Shrine Deities",
    "timings": "6:00 AM – 12:00 PM, 4:30 PM – 9:00 PM",
    "scheduleHi": "प्रातः शांत ध्यान एवं संध्या 7:00 PM मधुर भजन-आरती",
    "scheduleEn": "Morning quiet meditation & 7:00 PM devotional evening bhajan-aarti",
    "significanceHi": "1960 में जे.के. ट्रस्ट द्वारा सर्वोदय नगर, कानपुर में निर्मित यह मंदिर प्राचीन और आधुनिक स्थापत्य कला का अद्वितीय संगम है। इसके ऊँचे व समतल छत वाले मंडपों में प्राकृतिक वायु व प्रकाश का सुंदर प्रवाह रहता है, जो इसे कानपुर के सबसे शांत आध्यात्मिक केंद्रों में से एक बनाता है।",
    "significanceEn": "Built in 1960 by the JK Trust in Sarvodaya Nagar, Kanpur, blending ancient and modern temple architecture. Its airy mandaps and landscaped lawns make it ideal for both bhajan and quiet reflection.",
    "dosHi": [
      "संध्या आरती में मधुर स्वर में भजन व ताली के साथ भाग लें",
      "प्रातःकाल के शांत मंडप व उद्यान में ध्यान एवं नाम-जप करें",
      "जूते-चप्पल निर्धारित स्टैंड पर रखें"
    ],
    "dosEn": [
      "Participate gently in evening aarti and devotional bhajans",
      "Use the airy morning mandap and lawns for quiet japa and meditation",
      "Deposit footwear neatly at the designated stand"
    ],
    "dontsHi": [
      "गर्भगृह के सामने अत्यधिक शोर या धक्का-मुक्की न करें",
      "मुख्य दर्शन कक्ष के भीतर फ्लैश फोटोग्राफी से बचें"
    ],
    "dontsEn": [
      "Avoid loud shouting or crowding in front of the sanctum",
      "Avoid flash photography inside the main prayer hall"
    ],
    "equipNeedHi": "संध्या भजन हेतु हारमोनियम ट्यूनिंग व 2 पीतल झाल सेट",
    "equipNeedEn": "Harmonium tuning & 2 brass jhaal sets for evening bhajans",
    "equipRaised": 0,
    "equipTarget": 3000,
    "image": "hero"
  },
  {
    "id": "panki-hanuman-kanpur",
    "spiritualCity": "kanpur",
    "nameHi": "पनकी पंचमुखी हनुमान मंदिर",
    "nameEn": "Panki Panchmukhi Hanuman Mandir",
    "cityHi": "कानपुर",
    "cityEn": "Kanpur",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 26.4691,
    "lng": 80.2379,
    "mode": "kirtan",
    "deityHi": "श्री पंचमुखी बजरंगबली हनुमान जी",
    "deityEn": "Lord Panchmukhi Hanuman",
    "timings": "5:00 AM – 12:00 PM, 2:00 PM – 10:00 PM (मंगलवार 4:00 AM से)",
    "scheduleHi": "मंगलवार-शनिवार व बुढ़वा मंगल पर अखंड सुंदरकांड, हनुमान चालीसा व ढोलक-मंजीरा संकीर्तन",
    "scheduleEn": "Tuesday/Saturday & Budhwa Mangal continuous Sundarkand & vibrant kirtan",
    "significanceHi": "लगभग 400 वर्ष प्राचीन इस सिद्ध मंदिर की स्थापना श्री 1008 महंत पुरुषोत्तम दास जी ने चित्रकूट से लौटते समय स्वयंभू हनुमान स्वरूप शिला के दर्शन के बाद की थी। बुढ़वा मंगल और हर मंगलवार यहाँ कानपुर के सबसे बड़े हनुमान कीर्तन का आयोजन होता है।",
    "significanceEn": "Around 400 years old, believed to be established by Shri 1008 Mahant Purushottam Das Ji upon discovering a sacred Hanuman-form rock while returning from Chitrakoot. Famous across Kanpur for Tuesday and Budhwa Mangal kirtans.",
    "dosHi": [
      "मंगलवार व शनिवार को भक्त मंडली के साथ ज़ोरदार ताली बजाकर सुंदरकांड व कीर्तन गाएँ",
      "प्रांगण में सामूहिक हनुमान चालीसा पाठ में सहभागी बनें"
    ],
    "dosEn": [
      "Join Tuesday/Saturday Sundarkand and kirtan with wholehearted clapping",
      "Participate in collective Hanuman Chalisa recitations in the courtyard"
    ],
    "dontsHi": [
      "बुढ़वा मंगल की भारी भीड़ में धक्का-मुक्की न करें",
      "मंदिर परिसर में पॉलीथिन या कचरा न छोड़ें"
    ],
    "dontsEn": [
      "Stay patient in queues during heavy Budhwa Mangal crowds",
      "Keep the courtyard free of plastic litter"
    ],
    "equipNeedHi": "मंगलवार सुंदरकांड मंडली हेतु 2 ढोलक, झाल व कॉर्डलेस माइक",
    "equipNeedEn": "2 dholaks, jhaal & cordless mic for Tuesday Sundarkand mandali",
    "equipRaised": 0,
    "equipTarget": 2800,
    "image": "kirtan"
  },
  {
    "id": "parmarth-niketan-rishikesh",
    "spiritualCity": "rishikesh-haridwar",
    "nameHi": "परमार्थ निकेतन आश्रम (गंगा घाट)",
    "nameEn": "Parmarth Niketan Ashram",
    "cityHi": "ऋषिकेश",
    "cityEn": "Rishikesh",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 30.1192,
    "lng": 78.3122,
    "mode": "both",
    "deityHi": "माँ गंगा, भगवान शिव एवं सार्वभौमिक प्रार्थना",
    "deityEn": "Maa Ganga & Universal Prayer",
    "timings": "8:00 AM – 10:00 PM",
    "scheduleHi": "प्रातः योग-ध्यान तथा सूर्यास्त पर विश्व प्रसिद्ध संध्या गंगा आरती (5:00–6:30 PM)",
    "scheduleEn": "Morning yoga-meditation & daily sunset Ganga Aarti (5:00–6:30 PM)",
    "significanceHi": "1942 में पूज्य स्वामी शुकदेवानंद जी महाराज द्वारा स्वर्ग आश्रम, गंगा तट पर स्थापित यह ऋषिकेश का सबसे बड़ा आश्रम है। वर्ष 1997 से यहाँ प्रतिदिन संध्या समय हवन, वैदिक मंत्रोच्चार और सामूहिक गंगा आरती का आयोजन होता है।",
    "significanceEn": "Founded in 1942 by Pujya Swami Shukdevanandji Maharaj on the Ganga banks in Swarg Ashram, it is Rishikesh's largest ashram. Since 1997, its daily sunset Ganga Aarti, yagna, and meditation welcome seekers worldwide.",
    "dosHi": [
      "संध्या गंगा आरती से 30 मिनट पूर्व पहुँचें और आरती-कीर्तन में ताली के साथ भाग लें",
      "प्रातःकाल गंगा तट पर मौन ध्यान व प्राणायाम का लाभ लें"
    ],
    "dosEn": [
      "Arrive 30 minutes before sunset to join the Ganga Aarti & rhythmic bhajans",
      "Enjoy silent morning meditation and pranayama along the riverfront"
    ],
    "dontsHi": [
      "माँ गंगा में प्लास्टिक या कोई अपशिष्ट न डालें",
      "संध्या हवन और शांति पाठ के दौरान अनावश्यक शोर न करें"
    ],
    "dontsEn": [
      "Never litter or dispose of plastic near or into the Ganga River",
      "Avoid distracting chatter during the sacred yagna and peace prayers"
    ],
    "equipNeedHi": "घाट संकीर्तन हेतु वेदरप्रूफ स्पीकर, हारमोनियम व पीतल आरती दीप",
    "equipNeedEn": "Weatherproof ghat speakers, harmonium & brass aarti lamps",
    "equipRaised": 0,
    "equipTarget": 5000,
    "updatedAt": "25 Nov 2026",
    "updatedBy": "गंगा आरती टीम",
    "image": "hero"
  },
  {
    "id": "har-ki-pauri-haridwar",
    "spiritualCity": "rishikesh-haridwar",
    "nameHi": "हर की पौड़ी (ब्रह्मकुंड गंगा आरती)",
    "nameEn": "Har Ki Pauri, Haridwar",
    "cityHi": "हरिद्वार",
    "cityEn": "Haridwar",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 29.9567,
    "lng": 78.1708,
    "mode": "kirtan",
    "deityHi": "माँ गंगा एवं भगवान श्रीहरि विष्णु (चरण चिह्न)",
    "deityEn": "Maa Ganga & Lord Vishnu's Footprints",
    "timings": "24 घंटे खुला • प्रातः व संध्या गंगा आरती (सूर्योदय एवं सूर्यास्त)",
    "scheduleHi": "प्रतिदिन प्रातः व संध्या 'ॐ जय गंगे माता' सामूहिक आरती व भजन-कीर्तन",
    "scheduleEn": "Daily sunrise & sunset collective 'Om Jai Gange Mata' Aarti & bhajans",
    "significanceHi": "सप्तपुरियों में एक हरिद्वार का सबसे पावन घाट, जहाँ माँ गंगा हिमालय से उतरकर मैदानी क्षेत्र में प्रवेश करती हैं। ब्रह्मकुंड पर समुद्र मंथन के अमृत की बूँद गिरने और भगवान विष्णु के चरण चिह्न की मान्यता है।",
    "significanceEn": "The sacred heart of Haridwar (one of the seven Sapta Puri cities) where the Ganga enters the plains, home to Brahmakund and revered for Lord Vishnu's footprints and its iconic daily Ganga Aarti.",
    "dosHi": [
      "संध्या आरती में हजारों श्रद्धालुओं के साथ एक स्वर में गंगा स्तुति व ताली कीर्तन गाएँ",
      "पत्तों के दीपदान के साथ माँ गंगा की स्वच्छता का संकल्प लें"
    ],
    "dosEn": [
      "Sing 'Om Jai Gange Mata' in unison with thousands of devotees at sunset",
      "Use biodegradable leaf diyas and honor river cleanliness"
    ],
    "dontsHi": [
      "गंगा जल में साबुन, प्लास्टिक या अपशिष्ट बिल्कुल न डालें",
      "घाट की सीढ़ियों पर फिसलन से सावधान रहें"
    ],
    "dontsEn": [
      "Never use soap or throw plastic into the sacred river",
      "Watch your step on wet stone steps near the fast current"
    ],
    "equipNeedHi": "घाट भजन मंडली हेतु पीतल घंटियाँ, झांझ व पोर्टेबल एम्पलीफायर",
    "equipNeedEn": "Brass bells, cymbals & portable amplifier for ghat bhajan group",
    "equipRaised": 0,
    "equipTarget": 3200,
    "image": "hero"
  },
  {
    "id": "iskcon-mayapur",
    "spiritualCity": "mayapur",
    "nameHi": "श्री मायापुर चंद्रोदय मंदिर (इस्कॉन / वैदिक तारामंडल)",
    "nameEn": "ISKCON Mayapur (Chandrodaya Mandir / TOVP)",
    "cityHi": "मायापुर, नदिया",
    "cityEn": "Mayapur, West Bengal",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 23.4248,
    "lng": 88.3888,
    "mode": "kirtan",
    "deityHi": "श्री श्री राधा माधव, पंचतत्व एवं श्री नृसिंहदेव",
    "deityEn": "Sri Sri Radha Madhava, Pancha Tattva & Narasimhadeva",
    "timings": "4:30 AM – 1:00 PM, 4:00 PM – 8:30 PM",
    "scheduleHi": "विश्व प्रसिद्ध गौर-निताई महासंकीर्तन, मृदंग-करताल के साथ दैनिक नगर संकीर्तन",
    "scheduleEn": "World-renowned Gaura-Nitai Mahasankirtan with mridangas, kartals & dance",
    "significanceHi": "गंगा और जलंगी नदी के संगम पर स्थित श्री चैतन्य महाप्रभु की जन्मभूमि (1894 में श्रील भक्तिविनोद ठाकुर द्वारा चिह्नित)। यहीं से महाप्रभु ने सार्वजनिक हरिनाम संकीर्तन आंदोलन का विश्वव्यापी प्रसार किया। यहाँ भव्य वैदिक तारामंडल मंदिर (TOVP) स्थित है।",
    "significanceEn": "Located at the confluence of the Ganga and Jalangi rivers in Nadia, birthplace of Sri Chaitanya Mahaprabhu who pioneered ecstatic public sankirtan. Home to the Radha Madhava Mandir and the grand Temple of the Vedic Planetarium.",
    "dosHi": [
      "पंचतत्व व राधा माधव के समक्ष पूरे भाव से हाथ उठाकर कीर्तन व नृत्य में शामिल हों",
      "शाम की गौर आरती में मृदंग व करताल के साथ खुलकर ताली बजाएँ"
    ],
    "dosEn": [
      "Raise your hands, clap, and sing wholeheartedly during Gaura Arati",
      "Join the ecstatic Pancha Tattva sankirtan in the main temple hall"
    ],
    "dontsHi": [
      "मुख्य दर्शन के समय वेदी के बहुत करीब फोटोग्राफी न करें",
      "परिसर में सात्विक व शांत आचरण बनाए रखें"
    ],
    "dontsEn": [
      "Respect photography restrictions near the main deity altars",
      "Maintain sattvic conduct throughout the dham campus"
    ],
    "equipNeedHi": "मायापुर नगर संकीर्तन हेतु बंगाल खोल (मृदंग) व 8 जोड़ी करताल",
    "equipNeedEn": "Bengal khol (mridangas) & 8 pairs kartals for Mayapur nagar sankirtan",
    "equipRaised": 0,
    "equipTarget": 3800,
    "image": "kirtan"
  },
  {
    "id": "mahakaleshwar-ujjain",
    "spiritualCity": "ujjain",
    "nameHi": "श्री महाकालेश्वर ज्योतिर्लिंग मंदिर",
    "nameEn": "Shri Mahakaleshwar Jyotirlinga",
    "cityHi": "उज्जैन",
    "cityEn": "Ujjain",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 23.1828,
    "lng": 75.7772,
    "mode": "both",
    "deityHi": "बाबा श्री महाकालेश्वर (दक्षिणमुखी स्वयंभू ज्योतिर्लिंग)",
    "deityEn": "Lord Mahakaleshwar (Svayambhu Jyotirlinga)",
    "timings": "4:00 AM – 11:00 PM",
    "scheduleHi": "प्रातः भस्म आरती, वैदिक रुद्राभिषेक एवं संध्या महाकाल शृंगार आरती",
    "scheduleEn": "Pre-dawn Bhasma Aarti, Vedic Rudrabhishek & evening Shringar Aarti",
    "significanceHi": "प्राचीन अवंतिका नगरी (सप्तपुरियों में प्रमुख) में रुद्रसागर झील के तट पर स्थित द्वादश ज्योतिर्लिंगों में एकमात्र दक्षिणमुखी स्वयंभू ज्योतिर्लिंग। यहाँ की प्रातःकालीन भस्म आरती और गर्भगृह की छत पर स्थित श्री यंत्र अद्वितीय आध्यात्मिक महत्व रखते हैं।",
    "significanceEn": "Situated beside Rudra Sagar Lake in ancient Avanti (one of the seven Sapta Puris), it is the only south-facing (Dakshinamukhi) Svayambhu shrine among the twelve Jyotirlingas, famed for its sacred Bhasma Aarti.",
    "dosHi": [
      "भस्म आरती व संध्या आरती में वैदिक मंत्रोच्चार व झांझ-डमरू के साथ एकाग्र रहें",
      "महाकाल लोक परिसर में शांत भाव से शिव स्तुति व जप करें"
    ],
    "dosEn": [
      "Stay absorbed in Vedic hymns and sacred bells during Bhasma & Sandhya Aarti",
      "Observe reverent Shiva japa in the Mahakal Lok corridor"
    ],
    "dontsHi": [
      "भस्म आरती के लिए बिना पूर्व पंजीकरण व पारंपरिक वस्त्र के प्रवेश संभव नहीं",
      "गर्भगृह के सामने शोर या वीडियो रिकॉर्डिंग न करें"
    ],
    "dontsEn": [
      "Bhasma Aarti requires advance registration and traditional attire",
      "Do not shout or record video in front of the sanctum"
    ],
    "equipNeedHi": "संध्या शिव तांडव स्तोत्र मंडली हेतु डमरू, नगाड़ा व पीतल झांझ",
    "equipNeedEn": "Damru, nagada & brass cymbals for evening Shiva Stotram mandali",
    "equipRaised": 0,
    "equipTarget": 3200,
    "image": "hero"
  },
  {
    "id": "jagannath-puri",
    "spiritualCity": "puri",
    "nameHi": "श्री जगन्नाथ मंदिर, पुरी (चार धाम)",
    "nameEn": "Shree Jagannath Temple, Puri",
    "cityHi": "पुरी",
    "cityEn": "Puri",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 19.8047,
    "lng": 85.8183,
    "mode": "kirtan",
    "deityHi": "महाप्रभु श्री जगन्नाथ, श्री बलभद्र एवं देवी सुभद्रा",
    "deityEn": "Lord Jagannath, Balabhadra & Devi Subhadra",
    "timings": "5:00 AM – 11:00 PM",
    "scheduleHi": "नियमित मंगला आरती, संध्या धूप एवं सिंहद्वार प्रांगण में हरिनाम संकीर्तन",
    "scheduleEn": "Daily Mangala Alati, Sandhya Dhupa & traditional Harinaam Sankirtan",
    "significanceHi": "12वीं शताब्दी (1161 ई.) में कलिंग स्थापत्य शैली में निर्मित यह पवित्र मंदिर भारत के चार धामों में से एक है। विश्व प्रसिद्ध रथ यात्रा, महाप्रसाद (आनंद बाज़ार) और श्री चैतन्य महाप्रभु की संकीर्तन परंपरा का यह प्रमुख केंद्र है।",
    "significanceEn": "Built in 1161 CE in classic Kalinga architecture, Shree Jagannath Dham is one of India's four sacred Char Dhams — renowned for the annual Rath Yatra, Mahaprasad, and centuries of devotional sankirtan.",
    "dosHi": [
      "सिंहद्वार व बाहरी प्रांगण में 'जय जगन्नाथ' और हरिनाम संकीर्तन में ताली के साथ जुड़ें",
      "पारंपरिक व शालीन वस्त्र धारण कर दर्शन करें"
    ],
    "dosEn": [
      "Join 'Jai Jagannath' and Harinaam Sankirtan around the outer courtyard",
      "Wear modest traditional attire for temple entry"
    ],
    "dontsHi": [
      "मंदिर परिसर के भीतर मोबाइल फोन, कैमरा और चमड़े की वस्तुएँ पूर्णतः वर्जित हैं",
      "महाप्रसाद का अनादर या अपव्यय न करें"
    ],
    "dontsEn": [
      "Phones, cameras, and leather items are strictly prohibited inside",
      "Respect the sacred Mahaprasad and temple traditions"
    ],
    "equipNeedHi": "सिंहद्वार संकीर्तन मंडली हेतु ओडिसी मर्दल (मृदंग) व गिनी (मंजीरा)",
    "equipNeedEn": "Odissi mardala & gini (cymbals) for Singhadwara sankirtan mandali",
    "equipRaised": 0,
    "equipTarget": 3400,
    "image": "kirtan"
  },
  {
    "id": "ramanasramam-tiruvannamalai",
    "spiritualCity": "tiruvannamalai",
    "nameHi": "श्री रमणाश्रमम् (अरुणाचल)",
    "nameEn": "Sri Ramanasramam",
    "cityHi": "तिरुवन्नमलाई",
    "cityEn": "Tiruvannamalai",
    "countryHi": "भारत",
    "countryEn": "India",
    "lat": 12.2236,
    "lng": 79.0567,
    "mode": "meditation",
    "deityHi": "भगवान श्री रमण महर्षि समाधि एवं अरुणाचल शिव",
    "deityEn": "Bhagavan Sri Ramana Maharshi Samadhi & Arunachala",
    "timings": "आश्रम 5:00 AM – 12:30 PM, 2:00 PM – 9:00 PM (ध्यान कक्ष 4:00 AM से)",
    "scheduleHi": "निरंतर मौन ध्यान व निर्धारित समय पर वेद पारायण",
    "scheduleEn": "All-day silent meditation & scheduled Veda Parayana",
    "significanceHi": "28 दिसंबर 1922 को पवित्र अरुणाचल पर्वत की तलहटी में स्थापित। यह 20वीं सदी के महान अद्वैत वेदांत संत भगवान श्री रमण महर्षि (1879–1950) की साधना भूमि है। उनका 'मैं कौन हूँ?' (आत्म-विचार) और मौन उपदेश विश्व भर के साधकों को गहन आंतरिक शांति प्रदान करता है।",
    "significanceEn": "Established on December 28, 1922 at the foot of sacred Arunachala Hill, Sri Ramanasramam preserves the silent spiritual presence of sage Bhagavan Sri Ramana Maharshi (1879–1950), revered worldwide for Advaita Vedanta and Self-Enquiry.",
    "dosHi": [
      "ओल्ड हॉल और समाधि कक्ष में पूर्ण मौन (Silence) रखकर आत्म-विचार व ध्यान करें",
      "आश्रम की सादगी व शांत वातावरण के अनुरूप शालीन वस्त्र पहनें",
      "वेद पारायण के समय शांत भाव से बैठकर श्रवण करें"
    ],
    "dosEn": [
      "Maintain complete silence inside the Old Hall and Samadhi Meditation Hall",
      "Dress modestly in harmony with the serene ashram atmosphere",
      "Listen quietly during scheduled Veda Parayana chanting"
    ],
    "dontsHi": [
      "यहाँ ज़ोर से जयकारा लगाना, ताली बजाना या समूह में ऊँचे स्वर में कीर्तन करना सख्त वर्जित है",
      "ध्यान कक्ष में मोबाइल की घंटी, बातचीत या फोटोग्राफी बिल्कुल न करें"
    ],
    "dontsEn": [
      "Loud slogans (jaikara), clapping, or vocal group kirtan are strictly prohibited here",
      "Do not talk, take photos, or leave phone ringers on inside meditation halls"
    ],
    "equipNeedHi": "साधकों हेतु सूती ध्यान आसन व पुस्तकालय वैदिक ग्रंथ संरक्षण",
    "equipNeedEn": "Cotton meditation mats & Vedic library preservation",
    "equipRaised": 0,
    "equipTarget": 3200,
    "updatedAt": "22 Nov 2026",
    "updatedBy": "आश्रम साधक",
    "image": "meditation"
  },
  {
    "id": "baps-neasden-london",
    "spiritualCity": "global",
    "nameHi": "बीएपीएस श्री स्वामीनारायण मंदिर (नेस्डेन)",
    "nameEn": "BAPS Shri Swaminarayan Mandir (Neasden)",
    "cityHi": "लंदन",
    "cityEn": "London",
    "countryHi": "यूनाइटेड किंगडम",
    "countryEn": "United Kingdom",
    "lat": 51.5475,
    "lng": -0.2617,
    "mode": "meditation",
    "deityHi": "भगवान स्वामीनारायण, श्री राधा-कृष्ण, श्री सीताराम व श्री शिव-पार्वती",
    "deityEn": "Bhagwan Swaminarayan, Radha-Krishna & Vedic Shrines",
    "timings": "9:00 AM – 6:00 PM",
    "scheduleHi": "शांत गर्भगृह दर्शन, मध्याह्न आरती एवं सप्ताहांत संकीर्तन सभा",
    "scheduleEn": "Quiet sanctum darshan, daily arti & weekend kirtan assembly",
    "significanceHi": "1995 में प्रमुख स्वामी महाराज द्वारा उद्घाटित यह ब्रिटेन का पहला प्रामाणिक हिंदू मंदिर और यूरोप का पहला पारंपरिक पत्थर का हिंदू मंदिर है। बल्गेरियाई चूना पत्थर और भारतीय-इतालवी संगमरमर पर भारत में नक्काशी कर इसे लंदन में स्थापित किया गया।",
    "significanceEn": "Inaugurated in 1995 by Pramukh Swami Maharaj, Neasden Temple is Britain's first authentic traditional Hindu mandir and Europe's first traditional stone Hindu temple, hand-carved from Bulgarian limestone and marble.",
    "dosHi": [
      "मुख्य पत्थर मंदिर कक्ष में शांत स्वर व विनम्रता बनाए रखें",
      "सप्ताहांत की हवेली सभा में भक्ति-कीर्तन का आनंद लें",
      "कंधे व घुटने ढकने वाले शालीन वस्त्र धारण करें"
    ],
    "dosEn": [
      "Maintain hushed reverence and peaceful reflection inside the stone sanctum",
      "Join the weekend Haveli assembly for community devotional kirtan",
      "Wear modest attire covering shoulders and knees"
    ],
    "dontsHi": [
      "गर्भगृह के अंदर ऊँचे स्वर में नारे या फोटोग्राफी न करें",
      "परिसर में बाहरी भोजन या बड़े बैग अंदर न ले जाएँ"
    ],
    "dontsEn": [
      "Do not shout slogans or take photographs inside the main sanctum",
      "Avoid bringing outside food or large backpacks inside the prayer hall"
    ],
    "equipNeedHi": "युवा कीर्तन मंडली हेतु तबला जोड़ी व हारमोनियम कवर",
    "equipNeedEn": "Tabla pair & harmonium case for youth kirtan mandali",
    "equipRaised": 0,
    "equipTarget": 4000,
    "updatedAt": "20 Nov 2026",
    "updatedBy": "लंदन भक्ति मंडली",
    "image": "meditation"
  },
  {
    "id": "akshardham-robbinsville-usa",
    "spiritualCity": "global",
    "nameHi": "बीएपीएस स्वामीनारायण अक्षरधाम",
    "nameEn": "BAPS Swaminarayan Akshardham",
    "cityHi": "रॉबिंसविल, न्यूज़र्सी",
    "cityEn": "Robbinsville, New Jersey",
    "countryHi": "अमेरिका",
    "countryEn": "USA",
    "lat": 40.2542,
    "lng": -74.5778,
    "mode": "meditation",
    "deityHi": "भगवान स्वामीनारायण एवं सनातन परंपरा के विग्रह",
    "deityEn": "Bhagwan Swaminarayan & Classical Shrines",
    "timings": "9:00 AM – 7:30 PM (मंगलवार बंद)",
    "scheduleHi": "शांत दर्शन, नीलकंठ अभिषेक एवं संध्या आरती प्रार्थना",
    "scheduleEn": "Serene darshan, Nilkanth abhishek & evening arti prayers",
    "significanceHi": "8 अक्टूबर 2023 को महंत स्वामी महाराज द्वारा प्रतिष्ठित यह पश्चिमी गोलार्ध का सबसे बड़ा हिंदू मंदिर है। वास्तु शास्त्र और पांचरात्र शास्त्र के अनुरूप 12,500 से अधिक स्वयंसेवकों की निस्वार्थ सेवा से निर्मित। इसके परिसर में भारत की 108 पवित्र नदियों के जल से युक्त पारंपरिक बावड़ी स्थित है।",
    "significanceEn": "Consecrated on October 8, 2023 by Mahant Swami Maharaj, this is the largest Hindu mandir in the Western Hemisphere. Built by over 12,500 volunteers following Vastu and Pancharatra Shastras, it features a traditional stepwell filled with water from 108 sacred rivers.",
    "dosHi": [
      "महामंदिर परिसर में शांत चिंतन व आध्यात्मिक एकाग्रता का अनुभव करें",
      "स्वयंसेवकों के निर्देशों का पालन करें और जूते निर्धारित स्थान पर रखें"
    ],
    "dosEn": [
      "Experience quiet contemplation and spiritual stillness inside the Mahamandir",
      "Follow volunteer guidance and leave footwear in the heated entry cloakroom"
    ],
    "dontsHi": [
      "महामंदिर के भीतर ज़ोर से बात करना, जयकारा लगाना या मोबाइल उपयोग न करें",
      "मंगलवार को मंदिर बंद रहता है, यात्रा से पूर्व समय अवश्य जांचें"
    ],
    "dontsEn": [
      "Do not talk loudly, chant loudly, or use phones inside the Mahamandir",
      "Closed on Tuesdays — plan your visit accordingly"
    ],
    "equipNeedHi": "संध्या भजन मंडली हेतु वायरलेस माइक्रोफोन व मंजीरा सेट",
    "equipNeedEn": "Wireless microphone & manjeera set for evening bhajan group",
    "equipRaised": 0,
    "equipTarget": 4500,
    "updatedAt": "21 Nov 2026",
    "updatedBy": "स्वयंसेवक डेस्क",
    "image": "meditation"
  }
];
