// Ported verbatim from the KirtanSetu prototype (kirtansetu_source.html).
// Edit here; this is now the source of truth.
import type { KirtanEvent } from "../types";

export const INITIAL_EVENTS: KirtanEvent[] = [
  {
    "id": "ev-1",
    "templeId": "sankat-mochan-kashi",
    "titleHi": "शनिवार संध्या सामूहिक सुंदरकांड एवं महासंकीर्तन",
    "titleEn": "Saturday Evening Collective Sundarkand & Mahasankirtan",
    "dateHi": "शनिवार, 28 नवंबर 2026 • शाम 6:30 – 8:30 PM",
    "dateEn": "Saturday, Nov 28, 2026 • 6:30 PM – 8:30 PM",
    "mode": "kirtan",
    "organizerHi": "काशी हनुमत कीर्तन मंडली • ढोलक व मंजीरा के साथ खुला संकीर्तन",
    "organizerEn": "Kashi Hanumat Kirtan Mandali • Open clapping & dholak sankirtan",
    "rsvps": 84,
    "joined": false
  },
  {
    "id": "ev-2",
    "templeId": "jk-temple-kanpur",
    "titleHi": "मार्गशीर्ष एकादशी संध्या राधाकृष्ण भजन संध्या",
    "titleEn": "Margashirsha Ekadashi Evening Radhakrishna Bhajan Sandhya",
    "dateHi": "रविवार, 29 नवंबर 2026 • शाम 6:00 – 8:00 PM",
    "dateEn": "Sunday, Nov 29, 2026 • 6:00 PM – 8:00 PM",
    "mode": "kirtan",
    "organizerHi": "कानपुर भक्त सेवा समिति • मधुर हारमोनियम व नाम-संकीर्तन",
    "organizerEn": "Kanpur Bhakt Seva Samiti • Melodious harmonium & naam-sankirtan",
    "rsvps": 56,
    "joined": false,
    "reports": [
      {
        "reason": "ended",
        "note": "शाम 7:45 पर पहुँचा था, संध्या भजन समाप्त होने वाला था",
        "date": "26 Nov 2026"
      }
    ]
  },
  {
    "id": "ev-3",
    "templeId": "ramanasramam-tiruvannamalai",
    "titleHi": "प्रातःकालीन अरुणाचल मौन ध्यान एवं आत्म-विचार सत्र",
    "titleEn": "Dawn Arunachala Silent Meditation & Self-Enquiry Session",
    "dateHi": "सोमवार, 30 नवंबर 2026 • प्रातः 5:30 – 7:00 AM",
    "dateEn": "Monday, Nov 30, 2026 • 5:30 AM – 7:00 AM",
    "mode": "meditation",
    "organizerHi": "पूर्ण मौन सत्र • कृपया बिना शोर व बिना मोबाइल पधारें",
    "organizerEn": "Strict Silence Session • No phones or vocal chanting",
    "rsvps": 42,
    "joined": false
  },
  {
    "id": "ev-4",
    "templeId": "parmarth-niketan-rishikesh",
    "titleHi": "गंगा तट विशेष विश्व शांति दीपदान एवं संकीर्तन",
    "titleEn": "Ganga Bank World Peace Deepdaan & Sankirtan",
    "dateHi": "मंगलवार, 1 दिसंबर 2026 • शाम 5:00 – 6:30 PM",
    "dateEn": "Tuesday, Dec 1, 2026 • 5:00 PM – 6:30 PM",
    "mode": "kirtan",
    "organizerHi": "परमार्थ ऋषिकुमार मंडली • सूर्यास्त गंगा आरती के साथ",
    "organizerEn": "Parmarth Rishikumar Mandali • With daily sunset Ganga Aarti",
    "rsvps": 118,
    "joined": false
  },
  {
    "id": "ev-5",
    "templeId": "baps-neasden-london",
    "titleHi": "रविवार हवेली भक्ति-कीर्तन एवं शांति प्रार्थना सभा",
    "titleEn": "Sunday Haveli Devotional Kirtan & Peace Assembly",
    "dateHi": "रविवार, 6 दिसंबर 2026 • शाम 4:00 – 5:30 PM GMT",
    "dateEn": "Sunday, Dec 6, 2026 • 4:00 PM – 5:30 PM GMT",
    "mode": "meditation",
    "organizerHi": "लंदन युवा भक्ति मंडली • शांत प्रार्थना व पारंपरिक कीर्तन",
    "organizerEn": "London Youth Bhakti Group • Peaceful prayer & traditional kirtan",
    "rsvps": 63,
    "joined": false
  },
  {
    "id": "ev-6",
    "templeId": "iskcon-vrindavan",
    "titleHi": "24 घंटे अखंड हरे कृष्ण महामंत्र संकीर्तन महोत्सव",
    "titleEn": "24-Hour Non-Stop Hare Krishna Mahamantra Sankirtan",
    "dateHi": "प्रतिदिन निरंतर • विशेष संध्या गौर आरती 6:30 PM",
    "dateEn": "Daily Non-Stop • Special Evening Gaura Arati 6:30 PM",
    "mode": "kirtan",
    "organizerHi": "इस्कॉन वृंदावन 24x7 कीर्तन मंडली • मृदंग व करताल",
    "organizerEn": "ISKCON Vrindavan 24-Hr Kirtan Mandali • Mridanga & Kartals",
    "rsvps": 145,
    "joined": false
  },
  {
    "id": "ev-7",
    "templeId": "panki-hanuman-kanpur",
    "titleHi": "मंगलवार प्रातः पंचमुखी हनुमान सुंदरकांड महाकीर्तन",
    "titleEn": "Tuesday Morning Panchmukhi Hanuman Sundarkand Kirtan",
    "dateHi": "मंगलवार, 1 दिसंबर 2026 • प्रातः 6:00 – 9:00 AM",
    "dateEn": "Tuesday, Dec 1, 2026 • 6:00 AM – 9:00 AM",
    "mode": "kirtan",
    "organizerHi": "पनकी श्री हनुमत सेवा मंडली • ढोलक व मंजीरा",
    "organizerEn": "Panki Hanumat Seva Mandali • Dholak & Manjeera",
    "rsvps": 92,
    "joined": false
  }
];
