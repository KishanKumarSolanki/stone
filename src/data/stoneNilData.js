export const STONE_SIZES = [
  '5 mm से कम',
  '5 mm से 10 mm',
  '10 mm से 15 mm',
  '15 mm से अधिक',
  'साइज की जानकारी नहीं है',
];

export const STONE_TYPES = [
  {
    id: 'kidney',
    number: 1,
    label: 'किडनी की पथरी (Kidney Stone)',
    shortLabel: 'किडनी की पथरी',
    english: 'Kidney Stone',
    info: 'यह पथरी किडनी के अंदर खनिजों और लवणों के जमाव से बनती है। पीठ या कमर के किनारे दर्द और पेशाब में असुविधा इसके सामान्य लक्षण हो सकते हैं।',
  },
  {
    id: 'ureter',
    number: 2,
    label: 'यूरेटर की पथरी (Ureter Stone)',
    shortLabel: 'यूरेटर की पथरी',
    english: 'Ureter Stone',
    info: 'जब पथरी किडनी से निकलकर मूत्र नली (यूरेटर) में आ जाती है, तो इसे यूरेटर स्टोन कहते हैं। इससे पेट के निचले हिस्से में तेज दर्द या पेशाब में रुकावट महसूस हो सकती है।',
  },
  {
    id: 'bladder',
    number: 3,
    label: 'ब्लैडर की पथरी (Bladder Stone)',
    shortLabel: 'ब्लैडर की पथरी',
    english: 'Bladder Stone',
    info: 'मूत्राशय (ब्लैडर) में मूत्र के पूरी तरह खाली न होने पर खनिज जमा होकर पथरी बन सकते हैं। बार-बार पेशाब आना और जलन होना इसके लक्षण हो सकते हैं।',
  },
  {
    id: 'gallbladder',
    number: 4,
    label: 'गॉलब्लैडर की पथरी (Gallbladder Stone)',
    shortLabel: 'गॉलब्लैडर की पथरी',
    english: 'Gallbladder Stone',
    info: 'यह पित्त की थैली (गॉलब्लैडर) में बनने वाली पथरी है, जिसमें पेट के ऊपरी दाहिने हिस्से में भारीपन या दर्द हो सकता है। सही जाँच और उपचार के लिए डॉक्टर से परामर्श अवश्य लें।',
  },
];

export const PROBLEMS = [
  {
    title: 'पेट के निचले हिस्से या पीठ में तेज दर्द',
    image: '/images/symptom-pain.webp',
    alt: 'पेट के निचले हिस्से या पीठ में तेज दर्द',
  },
  {
    title: 'पेशाब करते समय जलन',
    image: '/images/symptom-burning.webp',
    alt: 'पेशाब करते समय जलन',
  },
  {
    title: 'बार-बार पेशाब आना',
    image: '/images/symptom-frequent.webp',
    alt: 'बार-बार पेशाब आना',
  },
  {
    title: 'पेशाब में खून आना',
    image: '/images/symptom-blood.webp',
    alt: 'पेशाब में खून आना',
  },
  {
    title: 'मतली या उल्टी जैसा महसूस होना',
    image: '/images/symptom-nausea.webp',
    alt: 'मतली या उल्टी जैसा महसूस होना',
  },
  {
    title: 'थकान महसूस होना',
    image: '/images/symptom-fatigue.webp',
    alt: 'थकान महसूस होना',
  },
];

export const ORDER_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzANMgdrLkdecjv97yscYDWVpnwtL-fc17mw3eybiobPFdWksmGaKqrISaaaYl97KT_/exec';

export const TESTIMONIAL_VIDEOS = [
  {
    id: 'nLYQOZEFwZA',
    title: 'ग्राहक अनुभव वीडियो 1',
    thumbnail: '/images/yt-nLYQOZEFwZA.webp',
    embedUrl:
      'https://www.youtube-nocookie.com/embed/nLYQOZEFwZA?playsinline=1&rel=0&autoplay=1',
  },
  {
    id: '_C6FSw3uiAI',
    title: 'ग्राहक अनुभव वीडियो 2',
    thumbnail: '/images/yt-_C6FSw3uiAI.webp',
    embedUrl:
      'https://www.youtube-nocookie.com/embed/_C6FSw3uiAI?playsinline=1&rel=0&autoplay=1',
  },
  {
    id: 'CCcbzF23BZI',
    title: 'ग्राहक अनुभव वीडियो 3',
    thumbnail: '/images/yt-CCcbzF23BZI.webp',
    embedUrl:
      'https://www.youtube-nocookie.com/embed/CCcbzF23BZI?playsinline=1&rel=0&autoplay=1',
  },
];

export const TRUST_BADGES = [
  { id: 'ayurvedic', label: '100% आयुर्वेदिक', icon: 'leaf' },
  { id: 'gmp', label: 'GMP निर्माण', icon: 'shield' },
  { id: 'tested', label: 'हेवी मेटल टेस्टेड', icon: 'flask' },
  { id: 'delivery', label: 'पूरे भारत में डिलीवरी', icon: 'truck' },
];

export const RIBBON_HIGHLIGHTS = [
  { icon: '🎁', text: 'आज ऑर्डर करें:', bold: '50% छूट' },
  { icon: '📋', text: '', bold: 'मुफ़्त डाइट चार्ट' },
  { icon: '💵', text: 'कैश ऑन डिलीवरी की सुविधा', bold: '' },
  { icon: '↩️', text: '30 दिन मनी-बैक गारंटी', bold: '' },
];

export const WHY_CARDS = [
  {
    icon: 'leaf',
    title: '10+ जड़ी-बूटियाँ',
    description: 'आयुर्वेद में पारंपरिक रूप से प्रयुक्त जड़ी-बूटियों का संतुलित मिश्रण।',
  },
  {
    icon: 'shield',
    title: 'GMP निर्माण',
    description: 'GMP प्रमाणित इकाई में तैयार किया गया।',
  },
  {
    icon: 'flask',
    title: 'हेवी मेटल टेस्टेड',
    description: 'लेड, मरकरी, आर्सेनिक और कैडमियम की जाँच स्वतंत्र लैब में।',
  },
  {
    icon: 'bottle',
    title: 'आसान दैनिक उपयोग',
    description: '30 टैबलेट का पैक। उपयोग की जानकारी लेबल पर।',
  },
  {
    icon: 'truck',
    title: 'घर पर डिलीवरी',
    description: 'पूरे भारत में डिलीवरी, कैश ऑन डिलीवरी की सुविधा के साथ।',
  },
  {
    icon: 'refund',
    title: '30 दिन मनी-बैक',
    description: 'उत्पाद पसंद न आने पर आसान रिफंड। नियम व शर्तें लागू।',
  },
];

export const HERBS = [
  {
    name: 'गोखरू',
    latin: 'Tribulus terrestris',
    image: '/images/Tribulus_terrestris_Russia_(fruit).webp',
    alt: 'गोखरू की वनस्पति',
    url: 'https://commons.wikimedia.org/wiki/File:Tribulus_terrestris_Russia_(fruit).jpg',
  },
  {
    name: 'पाषाणभेद',
    latin: 'Bergenia ligulata',
    image: '/images/20210605_Hortus_botanicus_Leiden_-_Bergenia_ligulata.webp',
    alt: 'पाषाणभेद की वनस्पति',
    url: 'https://commons.wikimedia.org/wiki/File:20210605_Hortus_botanicus_Leiden_-_Bergenia_ligulata.jpg',
  },
  {
    name: 'वरुण छाल',
    latin: 'Crateva nurvala',
    image: '/images/Obtuse-leaf_Crateva_(4022520308).webp',
    alt: 'वरुण की वनस्पति',
    url: 'https://commons.wikimedia.org/wiki/File:Obtuse-leaf_Crateva_(4022520308).jpg',
  },
  {
    name: 'पुनर्नवा',
    latin: 'Boerhavia diffusa',
    image: '/images/Boerhavia_diffusa_Punarnava.webp',
    alt: 'पुनर्नवा की वनस्पति',
    url: 'https://commons.wikimedia.org/wiki/File:Boerhavia_diffusa_Punarnava.jpg',
  },
  {
    name: 'कुलथी',
    latin: 'Macrotyloma uniflorum',
    image: '/images/Sa_horsegram.webp',
    alt: 'कुलथी के दाने',
    url: 'https://commons.wikimedia.org/wiki/File:Sa_horsegram.jpg',
  },
  {
    name: 'निर्गुंडी',
    latin: 'Vitex negundo',
    image: '/images/Vitex_negundo_leaves.webp',
    alt: 'निर्गुंडी की पत्तियाँ',
    url: 'https://commons.wikimedia.org/wiki/File:Vitex_negundo_leaves.jpg',
  },
  {
    name: 'चंदन',
    latin: 'Santalum album',
    image: '/images/Sandalwood_plant_(Santalum_album).webp',
    alt: 'चंदन का पौधा',
    url: 'https://commons.wikimedia.org/wiki/File:Sandalwood_plant_(Santalum_album).jpg',
  },
  {
    name: 'गुड़मार',
    latin: 'Gymnema sylvestre',
    image: '/images/Gymnema_sylvestre.webp',
    alt: 'गुड़मार की बेल',
    url: 'https://commons.wikimedia.org/wiki/File:Gymnema_sylvestre.jpg',
  },
  {
    name: 'भूम्यामलकी',
    latin: 'Phyllanthus niruri',
    image: '/images/Phyllanthus_niruri_2.webp',
    alt: 'भूम्यामलकी की वनस्पति',
    url: 'https://commons.wikimedia.org/wiki/File:Phyllanthus_niruri_2.jpg',
  },
  {
    name: 'अन्य जड़ी-बूटियाँ',
    latin: 'पूरी सूची लेबल पर',
    image: '/images/Medicinal_Herbs.webp',
    alt: 'अन्य जड़ी-बूटियाँ',
    url: 'https://commons.wikimedia.org/wiki/File:Medicinal_Herbs.jpg',
  },
];

export const LAB_RESULTS = [
  { element: 'लेड (Pb)', result: '2.04 mg/kg · सीमा 10' },
  { element: 'मरकरी (Hg)', result: 'पता लगाने की सीमा से कम' },
  { element: 'आर्सेनिक (As)', result: 'पता लगाने की सीमा से कम' },
  { element: 'कैडमियम (Cd)', result: 'पता लगाने की सीमा से कम' },
];

export const ORDER_STEPS = [
  {
    step: 1,
    title: 'फॉर्म भरें',
    description: 'अपना नाम, मोबाइल नंबर और पता नीचे दिए फॉर्म में भरें।',
  },
  {
    step: 2,
    title: 'कॉल पर पुष्टि',
    description: 'हमारी टीम कॉल करके ऑर्डर और भुगतान के विकल्प की पुष्टि करेगी।',
  },
  {
    step: 3,
    title: 'घर पर डिलीवरी',
    description: 'आपका पैक मुफ़्त डाइट चार्ट के साथ आपके पते पर पहुँचेगा।',
  },
];

export const ORDER_PERKS = [
  { icon: 'gift', text: 'आज ऑर्डर करने पर 50% छूट' },
  { icon: 'chart', text: 'मुफ़्त डाइट चार्ट' },
  { icon: 'cash', text: 'कैश ऑन डिलीवरी की सुविधा' },
  { icon: 'truck', text: 'पूरे भारत में डिलीवरी' },
];

export const FAQS = [
  {
    question: 'Stone Nil क्या है?',
    answer:
      'यह 10+ जड़ी-बूटियों से बना एक आयुर्वेदिक हर्बल सप्लीमेंट है। उपयोग की जानकारी उत्पाद के लेबल पर दी गई है।',
  },
  {
    question: 'इसमें कौन-सी जड़ी-बूटियाँ हैं?',
    answer:
      'गोखरू, पाषाणभेद, वरुण छाल, पुनर्नवा, कुलथी, निर्गुंडी, चंदन, गुड़मार, भूम्यामलकी और अन्य। पूरी सूची उत्पाद के लेबल पर दी गई है।',
  },
  {
    question: 'क्या डॉक्टर की सलाह जरूरी है?',
    answer:
      'हाँ। उपयोग से पहले, विशेष रूप से यदि आपको कोई स्वास्थ्य समस्या है, आप गर्भवती हैं या कोई अन्य दवा ले रहे हैं, तो डॉक्टर की सलाह लें।',
  },
  {
    question: 'इसे कितने समय तक लेना चाहिए?',
    answer: 'उत्पाद के लेबल और अपने डॉक्टर के निर्देशों का पालन करें।',
  },
  {
    question: 'क्या इसके कोई साइड इफेक्ट हैं?',
    answer:
      'हर्बल उत्पादों से भी दुष्प्रभाव हो सकते हैं। असुविधा होने पर उपयोग बंद करें और डॉक्टर से संपर्क करें।',
  },
  {
    question: 'डिलीवरी में कितना समय लगता है?',
    answer:
      'डिलीवरी का समय आपके पिन कोड पर निर्भर करता है। ऑर्डर की पुष्टि करते समय हमारी टीम आपको बताएगी।',
  },
  {
    question: 'पेमेंट का तरीका क्या है?',
    answer:
      'हमारी टीम ऑर्डर की पुष्टि करते समय भुगतान के उपलब्ध विकल्प बताएगी, जिसमें कैश ऑन डिलीवरी की सुविधा भी शामिल है।',
  },
  {
    question: 'यदि कोई समस्या हो तो किससे संपर्क करें?',
    answer:
      'हमें info@swasthbharatherbal.com पर ईमेल करें या ऑर्डर फॉर्म भरें, हमारी टीम आपसे संपर्क करेगी।',
  },
];
