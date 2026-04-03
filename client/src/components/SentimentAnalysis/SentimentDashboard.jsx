import { useState, useRef, useEffect } from "react";
import api from "../../api/api";
import {
  Upload,
  Mic,
  Users,
  BarChart3,
  History,
  UserPlus,
  FileAudio,
  Volume2,
  Download,
  Filter,
  Search,
  Calendar,
  MessageSquare,
  Bell,
  Settings,
  Menu as MenuIcon,
  X,
  ChevronRight,
  Activity,
  Target,
  ThumbsUp,
  ThumbsDown,
  Meh,
  RefreshCw,
  User,
  Mail,
  Phone,
  Globe as GlobeIcon,
  FileText,
  Play,
  StopCircle,
  AlertCircle,
  CheckCircle
} from "lucide-react";

export default function EnhancedSentimentAnalysisDashboard() {
  // State for sidebar and navigation
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [language, setLanguage] = useState("en");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  
  // Audio upload states
  const [audio, setAudio] = useState(null);
  const [uploadResult, setUploadResult] = useState(null);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  
  // Microphone recording states
  const [recording, setRecording] = useState(false);
  const [micResult, setMicResult] = useState(null);
  const [activeTab, setActiveTab] = useState("upload");
  const [history, setHistory] = useState([]);
  
  // Customer management
  const [customers, setCustomers] = useState([]);
  const [newCustomer, setNewCustomer] = useState({ name: "", email: "", phone: "" });
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  
  // Dashboard stats from API
  const [dashboardStats, setDashboardStats] = useState({
    total: 0,
    positive: 0,
    negative: 0,
    neutral: 0,
    avgConfidence: 0
  });
  
  // Chart data
  const [sentimentDistribution, setSentimentDistribution] = useState([0, 0, 0]);
  const [weeklyTrend, setWeeklyTrend] = useState([0, 0, 0, 0, 0, 0, 0]);
  
  // Audio visualization
  const [audioLevels, setAudioLevels] = useState([]);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const animationRef = useRef(null);

  // Languages supported with translations
  const languages = [
    { code: "en", name: "English", icon: "🇺🇸" },
    { code: "hi", name: "Hindi", icon: "🇮🇳" },
    { code: "te", name: "Telugu", icon: "🇮🇳" },
    { code: "ta", name: "Tamil", icon: "🇮🇳" },
    { code: "ml", name: "Malayalam", icon: "🇮🇳" },
    { code: "es", name: "Spanish", icon: "🇪🇸" },
    { code: "fr", name: "French", icon: "🇫🇷" },
    { code: "de", name: "German", icon: "🇩🇪" },
    { code: "ja", name: "Japanese", icon: "🇯🇵" },
    { code: "ko", name: "Korean", icon: "🇰🇷" },
    { code: "zh", name: "Chinese", icon: "🇨🇳" },
    { code: "ar", name: "Arabic", icon: "🇸🇦" },
  ];

  // Complete translations object
  const translations = {
    en: {
      dashboard: "Dashboard",
      customers: "Customers",
      analysis: "Sentiment Analysis",
      records: "Analysis Records",
      settings: "Settings",
      totalAnalyses: "Total Analyses",
      positive: "Positive",
      negative: "Negative",
      neutral: "Neutral",
      avgConfidence: "Avg Confidence",
      sentimentDistribution: "Sentiment Distribution",
      weeklyTrend: "Weekly Trend",
      recentAnalyses: "Recent Analyses",
      customerManagement: "Customer Management",
      manageCustomerDatabase: "Manage your customer database and analysis history",
      addNewCustomer: "Add New Customer",
      searchCustomers: "Search customers by name, email, or phone...",
      noCustomersYet: "No Customers Yet",
      addFirstCustomer: "Add First Customer",
      sentimentAnalysis: "Sentiment Analysis",
      analyzingFor: "Analyzing sentiment for",
      selectCustomerToBegin: "Select a customer to begin analysis",
      changeCustomer: "Change Customer",
      selectCustomer: "Select Customer",
      uploadAudioFile: "Upload Audio File",
      liveRecording: "Live Recording",
      dragDropAudio: "Drag & drop your audio file here, or click to browse supported formats",
      browseFiles: "Browse Files",
      supportedFormats: "Supports: MP3, WAV, WEBM, OGG, M4A, AAC, FLAC (Max 50MB)",
      analyzeSentiment: "Analyze Sentiment",
      analyzingAudio: "Analyzing Audio...",
      analysisResults: "Analysis Results",
      sentimentDetected: "Sentiment Detected",
      confidenceScore: "Confidence Score",
      fileInformation: "File Information",
      filename: "Filename",
      analysisType: "Analysis Type",
      timestamp: "Timestamp",
      readyToRecord: "Ready to Record",
      recordingInProgress: "Recording in progress...",
      clickToStop: "Click to stop and analyze",
      clickToStart: "Click microphone to start recording",
      recordingAnalysisComplete: "Recording Analysis Complete",
      voiceSentimentDetected: "Voice sentiment detected from microphone",
      analysisRecords: "Analysis Records",
      completeHistory: "Complete history of all sentiment analyses",
      searchRecords: "Search records...",
      allSentiments: "All Sentiments",
      positiveOnly: "Positive Only",
      negativeOnly: "Negative Only",
      neutralOnly: "Neutral Only",
      showingRecords: "Showing",
      ofRecords: "of",
      records: "records",
      previous: "Previous",
      next: "Next",
      nameRequired: "Please select or add a customer first",
      selectOrAddCustomer: "Select or Add Customer",
      addCustomerName: "Add Customer Name",
      nameRequiredForAnalysis: "Customer name is required for analysis",
      customerName: "Customer Name",
      emailAddress: "Email Address",
      phoneNumber: "Phone Number",
      cancel: "Cancel",
      language: "Language",
      refreshData: "Refresh Data",
      refresh: "Refresh",
      noAnalysesYet: "No analyses yet. Upload or record audio to get started!",
      noAnalysisRecords: "No analysis records yet",
      startAnalyzing: "Start analyzing audio to see records here",
      voiceSentiment: "Voice Sentiment",
      unknownCustomer: "Unknown Customer",
      recording: "Recording",
      upload: "Upload",
      actions: "Actions",
      dateTime: "Date & Time",
      method: "Method",
      satisfaction: "Satisfaction",
      sentimentExplanation: "Sentiment Explanation",
      positiveExplanation: "Positive sentiment indicates satisfaction, happiness, or approval in the audio.",
      negativeExplanation: "Negative sentiment indicates dissatisfaction, anger, or disapproval in the audio.",
      neutralExplanation: "Neutral sentiment indicates mixed or no clear emotional tone in the audio.",
      playRecording: "Play Recording",
      pauseRecording: "Pause Recording",
      viewDetails: "View Details",
      deleteRecording: "Delete Recording",
      recordingsList: "Recordings List",
      noRecordingsYet: "No recordings yet for this customer",
      lastUpdated: "Last Updated",
      analysisDate: "Analysis Date"
    },
    hi: {
      dashboard: "डैशबोर्ड",
      customers: "ग्राहक",
      analysis: "भावना विश्लेषण",
      records: "विश्लेषण रिकॉर्ड",
      settings: "सेटिंग्स",
      totalAnalyses: "कुल विश्लेषण",
      positive: "सकारात्मक",
      negative: "नकारात्मक",
      neutral: "तटस्थ",
      avgConfidence: "औसत विश्वास",
      sentimentDistribution: "भावना वितरण",
      weeklyTrend: "साप्ताहिक रुझान",
      recentAnalyses: "हाल के विश्लेषण",
      customerManagement: "ग्राहक प्रबंधन",
      manageCustomerDatabase: "अपने ग्राहक डेटाबेस और विश्लेषण इतिहास का प्रबंधन करें",
      addNewCustomer: "नया ग्राहक जोड़ें",
      searchCustomers: "नाम, ईमेल या फोन द्वारा ग्राहक खोजें...",
      noCustomersYet: "अभी तक कोई ग्राहक नहीं",
      addFirstCustomer: "पहला ग्राहक जोड़ें",
      sentimentAnalysis: "भावना विश्लेषण",
      analyzingFor: "के लिए भावना विश्लेषण",
      selectCustomerToBegin: "विश्लेषण शुरू करने के लिए एक ग्राहक चुनें",
      changeCustomer: "ग्राहक बदलें",
      selectCustomer: "ग्राहक चुनें",
      uploadAudioFile: "ऑडियो फ़ाइल अपलोड करें",
      liveRecording: "लाइव रिकॉर्डिंग",
      dragDropAudio: "अपनी ऑडियो फ़ाइल यहाँ खींचें और छोड़ें, या समर्थित प्रारूपों को ब्राउज़ करने के लिए क्लिक करें",
      browseFiles: "फ़ाइलें ब्राउज़ करें",
      supportedFormats: "समर्थन: MP3, WAV, WEBM, OGG, M4A, AAC, FLAC (अधिकतम 50MB)",
      analyzeSentiment: "भावना विश्लेषण करें",
      analyzingAudio: "ऑडियो का विश्लेषण किया जा रहा है...",
      analysisResults: "विश्लेषण परिणाम",
      sentimentDetected: "भावना का पता चला",
      confidenceScore: "विश्वास स्कोर",
      fileInformation: "फ़ाइल जानकारी",
      filename: "फ़ाइलनाम",
      analysisType: "विश्लेषण प्रकार",
      timestamp: "समयस्टैम्प",
      readyToRecord: "रिकॉर्ड करने के लिए तैयार",
      recordingInProgress: "रिकॉर्डिंग प्रगति पर है...",
      clickToStop: "रोकने और विश्लेषण करने के लिए क्लिक करें",
      clickToStart: "रिकॉर्डिंग शुरू करने के लिए माइक्रोफ़ोन पर क्लिक करें",
      recordingAnalysisComplete: "रिकॉर्डिंग विश्लेषण पूरा",
      voiceSentimentDetected: "माइक्रोफ़ोन से आवाज भावना का पता चला",
      analysisRecords: "विश्लेषण रिकॉर्ड",
      completeHistory: "सभी भावना विश्लेषणों का पूरा इतिहास",
      searchRecords: "रिकॉर्ड खोजें...",
      allSentiments: "सभी भावनाएं",
      positiveOnly: "केवल सकारात्मक",
      negativeOnly: "केवल नकारात्मक",
      neutralOnly: "केवल तटस्थ",
      showingRecords: "दिखा रहा है",
      ofRecords: "का",
      records: "रिकॉर्ड",
      previous: "पिछला",
      next: "अगला",
      nameRequired: "कृपया पहले एक ग्राहक चुनें या जोड़ें",
      selectOrAddCustomer: "ग्राहक चुनें या जोड़ें",
      addCustomerName: "ग्राहक नाम जोड़ें",
      nameRequiredForAnalysis: "विश्लेषण के लिए ग्राहक नाम आवश्यक है",
      customerName: "ग्राहक का नाम",
      emailAddress: "ईमेल पता",
      phoneNumber: "फोन नंबर",
      cancel: "रद्द करें",
      language: "भाषा",
      refreshData: "डेटा ताज़ा करें",
      refresh: "ताज़ा करें",
      noAnalysesYet: "अभी तक कोई विश्लेषण नहीं। शुरू करने के लिए ऑडियो अपलोड या रिकॉर्ड करें!",
      noAnalysisRecords: "अभी तक कोई विश्लेषण रिकॉर्ड नहीं",
      startAnalyzing: "रिकॉर्ड देखने के लिए ऑडियो का विश्लेषण शुरू करें",
      voiceSentiment: "आवाज भावना",
      unknownCustomer: "अज्ञात ग्राहक",
      recording: "रिकॉर्डिंग",
      upload: "अपलोड",
      actions: "कार्रवाइयाँ",
      dateTime: "दिनांक और समय",
      method: "तरीका",
      satisfaction: "संतुष्टि",
      sentimentExplanation: "भावना स्पष्टीकरण",
      positiveExplanation: "सकारात्मक भावना ऑडियो में संतुष्टि, खुशी या अनुमोदन को दर्शाती है।",
      negativeExplanation: "नकारात्मक भावना ऑडियो में असंतोष, गुस्सा या अस्वीकृति को दर्शाती है।",
      neutralExplanation: "तटस्थ भावना ऑडियो में मिश्रित या कोई स्पष्ट भावनात्मक स्वर नहीं दर्शाती है।",
      playRecording: "रिकॉर्डिंग चलाएं",
      pauseRecording: "रिकॉर्डिंग रोकें",
      viewDetails: "विवरण देखें",
      deleteRecording: "रिकॉर्डिंग हटाएं",
      recordingsList: "रिकॉर्डिंग सूची",
      noRecordingsYet: "इस ग्राहक के लिए अभी तक कोई रिकॉर्डिंग नहीं है",
      lastUpdated: "अंतिम अपडेट",
      analysisDate: "विश्लेषण तिथि"
    },
    te: {
      dashboard: "డాష్బోర్డ్",
      customers: "కస్టమర్లు",
      analysis: "భావోద్వేగ విశ్లేషణ",
      records: "విశ్లేషణ రికార్డులు",
      settings: "సెట్టింగులు",
      totalAnalyses: "మొత్తం విశ్లేషణలు",
      positive: "సానుకూల",
      negative: "ప్రతికూల",
      neutral: "తటస్థ",
      avgConfidence: "సగటు నమ్మకం",
      sentimentDistribution: "భావోద్వేగ పంపిణీ",
      weeklyTrend: "వారపు పట్టు",
      recentAnalyses: "ఇటీవలి విశ్లేషణలు",
      customerManagement: "కస్టమర్ నిర్వహణ",
      manageCustomerDatabase: "మీ కస్టమర్ డేటాబేస్ మరియు విశ్లేషణ చరిత్రను నిర్వహించండి",
      addNewCustomer: "క్రొత్త కస్టమర్ జోడించు",
      searchCustomers: "పేరు, ఇమెయిల్ లేదా ఫోన్ ద్వారా కస్టమర్లను వెతకండి...",
      noCustomersYet: "ఇంకా కస్టమర్లు లేరు",
      addFirstCustomer: "మొదటి కస్టమర్ జోడించు",
      sentimentAnalysis: "భావోద్వేగ విశ్లేషణ",
      analyzingFor: "కోసం భావోద్వేగ విశ్లేషణ",
      selectCustomerToBegin: "విశ్లేషణ ప్రారంభించడానికి కస్టమర్‌ను ఎంచుకోండి",
      changeCustomer: "కస్టమర్ మార్చు",
      selectCustomer: "కస్టమర్ ఎంచుకోండి",
      uploadAudioFile: "ఆడియో ఫైల్ అప్‌లోడ్ చేయండి",
      liveRecording: "లైవ్ రికార్డింగ్",
      dragDropAudio: "మీ ఆడియో ఫైల్‌ను ఇక్కడ లాగండి మరియు డ్రాప్ చేయండి, లేదా మద్దతు ఉన్న ఫార్మాట్లను బ్రౌజ్ చేయడానికి క్లిక్ చేయండి",
      browseFiles: "ఫైళ్లను బ్రౌజ్ చేయండి",
      supportedFormats: "మద్దతు: MP3, WAV, WEBM, OGG, M4A, AAC, FLAC (గరిష్టం 50MB)",
      analyzeSentiment: "భావోద్వేగ విశ్లేషణ చేయండి",
      analyzingAudio: "ఆడియో విశ్లేషించబడుతోంది...",
      analysisResults: "విశ్లేషణ ఫలితాలు",
      sentimentDetected: "భావోద్వేగం కనుగొనబడింది",
      confidenceScore: "విశ్వాస స్కోరు",
      fileInformation: "ఫైల్ సమాచారం",
      filename: "ఫైల్ పేరు",
      analysisType: "విశ్లేషణ రకం",
      timestamp: "టైమ్‌స్టాంప్",
      readyToRecord: "రికార్డ్ చేయడానికి సిద్ధంగా ఉంది",
      recordingInProgress: "రికార్డింగ్ చేస్తోంది...",
      clickToStop: "నిలుపు మరియు విశ్లేషించు క్లిక్ చేయండి",
      clickToStart: "రికార్డింగ్ ప్రారంభించడానికి మైక్రోఫోన్‌పై క్లిక్ చేయండి",
      recordingAnalysisComplete: "రికార్డింగ్ విశ్లేషణ పూర్తయింది",
      voiceSentimentDetected: "మైక్రోఫోన్ నుండి వాయిస్ భావోద్వేగం కనుగొనబడింది",
      analysisRecords: "విశ్లేషణ రికార్డులు",
      completeHistory: "అన్ని భావోద్వేగ విశ్లేషణల పూర్తి చరిత్ర",
      searchRecords: "రికార్డులు వెతకండి...",
      allSentiments: "అన్ని భావోద్వేగాలు",
      positiveOnly: "సానుకూల మాత్రమే",
      negativeOnly: "ప్రతికూల మాత్రమే",
      neutralOnly: "తటస్థ మాత్రమే",
      showingRecords: "చూపిస్తోంది",
      ofRecords: "యొక్క",
      records: "రికార్డులు",
      previous: "మునుపటి",
      next: "తదుపరి",
      nameRequired: "దయచేసి ముందుగా కస్టమర్‌ను ఎంచుకోండి లేదా జోడించండి",
      selectOrAddCustomer: "కస్టమర్ ఎంచుకోండి లేదా జోడించండి",
      addCustomerName: "కస్టమర్ పేరు జోడించు",
      nameRequiredForAnalysis: "విశ్లేషణ కోసం కస్టమర్ పేరు అవసరం",
      customerName: "కస్టమర్ పేరు",
      emailAddress: "ఇమెయిల్ చిరునామా",
      phoneNumber: "ఫోన్ నంబర్",
      cancel: "రద్దు చేయండి",
      language: "భాష",
      refreshData: "డేటా రిఫ్రెష్ చేయండి",
      refresh: "రిఫ్రెష్",
      noAnalysesYet: "ఇంకా విశ్లేషణలు లేవు. ప్రారంభించడానికి ఆడియో అప్‌లోడ్ చేయండి లేదా రికార్డ్ చేయండి!",
      noAnalysisRecords: "ఇంకా విశ్లేషణ రికార్డులు లేవు",
      startAnalyzing: "రికార్డ్లు చూడడానికి ఆడియో విశ్లేషణ ప్రారంభించండి",
      voiceSentiment: "వాయిస్ భావోద్వేగం",
      unknownCustomer: "తెలియని కస్టమర్",
      recording: "రికార్డింగ్",
      upload: "అప్‌లోడ్",
      actions: "చర్యలు",
      dateTime: "తేదీ మరియు సమయం",
      method: "పద్ధతి",
      satisfaction: "సంతృప్తి",
      sentimentExplanation: "భావోద్వేగ వివరణ",
      positiveExplanation: "సానుకూల భావోద్వేగం ఆడియోలో సంతృప్తి, సంతోషం లేదా ఆమోదాన్ని సూచిస్తుంది.",
      negativeExplanation: "ప్రతికూల భావోద్వేగం ఆడియోలో అసంతృప్తి, కోపం లేదా అసమ్మతిని సూచిస్తుంది.",
      neutralExplanation: "తటస్థ భావోద్వేగం ఆడియోలో మిశ్రమ లేదా స్పష్టమైన భావోద్వేగ స్వరం లేదని సూచిస్తుంది.",
      playRecording: "రికార్డింగ్ ప్లే చేయండి",
      pauseRecording: "రికార్డింగ్ పాజ్ చేయండి",
      viewDetails: "వివరాలు చూడండి",
      deleteRecording: "రికార్డింగ్ తొలగించండి",
      recordingsList: "రికార్డింగ్ జాబితా",
      noRecordingsYet: "ఈ కస్టమర్ కోసం ఇంకా రికార్డింగ్ లేదు",
      lastUpdated: "చివరి నవీకరణ",
      analysisDate: "విశ్లేషణ తేదీ"
    },
    ta: {
      dashboard: "டாஷ்போர்டு",
      customers: "வாடிக்கையாளர்கள்",
      analysis: "உணர்வு பகுப்பாய்வு",
      records: "பகுப்பாய்வு பதிவுகள்",
      settings: "அமைப்புகள்",
      totalAnalyses: "மொத்த பகுப்பாய்வுகள்",
      positive: "நேர்மறை",
      negative: "எதிர்மறை",
      neutral: "நடுநிலை",
      avgConfidence: "சராசரி நம்பிக்கை",
      sentimentDistribution: "உணர்வு விநியோகம்",
      weeklyTrend: "வாராந்திர போக்கு",
      recentAnalyses: "சமீபத்திய பகுப்பாய்வுகள்",
      customerManagement: "வாடிக்கையாளர் மேலாண்மை",
      manageCustomerDatabase: "உங்கள் வாடிக்கையாளர் தரவுத்தளம் மற்றும் பகுப்பாய்வு வரலாற்றை நிர்வகிக்கவும்",
      addNewCustomer: "புதிய வாடிக்கையாளரை சேர்க்கவும்",
      searchCustomers: "பெயர், மின்னஞ்சல் அல்லது தொலைபேசி மூலம் வாடிக்கையாளர்களை தேடவும்...",
      noCustomersYet: "இதுவரை வாடிக்கையாளர்கள் இல்லை",
      addFirstCustomer: "முதல் வாடிக்கையாளரை சேர்க்கவும்",
      sentimentAnalysis: "உணர்வு பகுப்பாய்வு",
      analyzingFor: "க்கான உணர்வு பகுப்பாய்வு",
      selectCustomerToBegin: "பகுப்பாய்வைத் தொடங்க ஒரு வாடிக்கையாளரைத் தேர்ந்தெடுக்கவும்",
      changeCustomer: "வாடிக்கையாளரை மாற்று",
      selectCustomer: "வாடிக்கையாளரைத் தேர்ந்தெடுக்கவும்",
      uploadAudioFile: "ஆடியோ கோப்பை பதிவேற்றவும்",
      liveRecording: "நேரடி பதிவு",
      dragDropAudio: "உங்கள் ஆடியோ கோப்பை இங்கே இழுத்து விடவும், அல்லது ஆதரிக்கப்படும் வடிவங்களை உலாவ கிளிக் செய்யவும்",
      browseFiles: "கோப்புகளை உலாவு",
      supportedFormats: "ஆதரவு: MP3, WAV, WEBM, OGG, M4A, AAC, FLAC (அதிகபட்சம் 50MB)",
      analyzeSentiment: "உணர்வு பகுப்பாய்வு செய்",
      analyzingAudio: "ஆடியோ பகுப்பாய்வு செய்யப்படுகிறது...",
      analysisResults: "பகுப்பாய்வு முடிவுகள்",
      sentimentDetected: "உணர்வு கண்டறியப்பட்டது",
      confidenceScore: "நம்பிக்கை மதிப்பெண்",
      fileInformation: "கோப்பு தகவல்",
      filename: "கோப்பு பெயர்",
      analysisType: "பகுப்பாய்வு வகை",
      timestamp: "நேர முத்திரை",
      readyToRecord: "பதிவு செய்ய தயாராக உள்ளது",
      recordingInProgress: "பதிவு நடந்து கொண்டிருக்கிறது...",
      clickToStop: "நிறுத்தி பகுப்பாய்வு செய்ய கிளிக் செய்யவும்",
      clickToStart: "பதிவைத் தொடங்க மைக்ரோஃபோனைக் கிளிக் செய்யவும்",
      recordingAnalysisComplete: "பதிவு பகுப்பாய்வு முடிந்தது",
      voiceSentimentDetected: "மைக்ரோஃபோனிலிருந்து குரல் உணர்வு கண்டறியப்பட்டது",
      analysisRecords: "பகுப்பாய்வு பதிவுகள்",
      completeHistory: "அனைத்து உணர்வு பகுப்பாய்வுகளின் முழு வரலாறு",
      searchRecords: "பதிவுகளைத் தேடுங்கள்...",
      allSentiments: "அனைத்து உணர்வுகள்",
      positiveOnly: "நேர்மறை மட்டும்",
      negativeOnly: "எதிர்மறை மட்டும்",
      neutralOnly: "நடுநிலை மட்டும்",
      showingRecords: "காட்டுகிறது",
      ofRecords: "இன்",
      records: "பதிவுகள்",
      previous: "முந்தைய",
      next: "அடுத்தது",
      nameRequired: "முதலில் ஒரு வாடிக்கையாளரைத் தேர்ந்தெடுக்கவும் அல்லது சேர்க்கவும்",
      selectOrAddCustomer: "வாடிக்கையாளரைத் தேர்ந்தெடுக்கவும் அல்லது சேர்க்கவும்",
      addCustomerName: "வாடிக்கையாளர் பெயரைச் சேர்க்கவும்",
      nameRequiredForAnalysis: "பகுப்பாய்வுக்கு வாடிக்கையாளர் பெயர் தேவை",
      customerName: "வாடிக்கையாளர் பெயர்",
      emailAddress: "மின்னஞ்சல் முகவரி",
      phoneNumber: "தொலைபேசி எண்",
      cancel: "ரத்து செய்",
      language: "மொழி",
      refreshData: "தரவைப் புதுப்பிக்கவும்",
      refresh: "புதுப்பிக்கவும்",
      noAnalysesYet: "இதுவரை பகுப்பாய்வுகள் இல்லை. தொடங்க ஆடியோ பதிவேற்ற அல்லது பதிவு செய்யவும்!",
      noAnalysisRecords: "இதுவரை பகுப்பாய்வு பதிவுகள் இல்லை",
      startAnalyzing: "பதிவுகளைப் பார்க்க ஆடியோ பகுப்பாய்வைத் தொடங்கவும்",
      voiceSentiment: "குரல் உணர்வு",
      unknownCustomer: "தெரியாத வாடிக்கையாளர்",
      recording: "பதிவு",
      upload: "பதிவேற்று",
      actions: "செயல்கள்",
      dateTime: "தேதி மற்றும் நேரம்",
      method: "முறை",
      satisfaction: "திருப்தி",
      sentimentExplanation: "உணர்வு விளக்கம்",
      positiveExplanation: "நேர்மறை உணர்வு ஆடியோவில் திருப்தி, மகிழ்ச்சி அல்லது அனுமதியைக் குறிக்கிறது.",
      negativeExplanation: "எதிர்மறை உணர்வு ஆடியோவில் அதிருப்தி, கோபம் அல்லது ஏற்றுக்கொள்ளாமையைக் குறிக்கிறது.",
      neutralExplanation: "நடுநிலை உணர்வு ஆடியோவில் கலப்பு அல்லது தெளிவான உணர்ச்சி தொனி இல்லை என்பதைக் குறிக்கிறது.",
      playRecording: "பதிவை இயக்கு",
      pauseRecording: "பதிவை இடைநிறுத்து",
      viewDetails: "விவரங்களைக் காண்க",
      deleteRecording: "பதிவை நீக்கு",
      recordingsList: "பதிவு பட்டியல்",
      noRecordingsYet: "இந்த வாடிக்கையாளருக்கு இதுவரை பதிவுகள் இல்லை",
      lastUpdated: "கடைசியாக புதுப்பிக்கப்பட்டது",
      analysisDate: "பகுப்பாய்வு தேதி"
    },
    es: {
      dashboard: "Panel",
      customers: "Clientes",
      analysis: "Análisis de Sentimiento",
      records: "Registros de Análisis",
      settings: "Configuración",
      totalAnalyses: "Análisis Totales",
      positive: "Positivo",
      negative: "Negativo",
      neutral: "Neutral",
      avgConfidence: "Confianza Promedio",
      sentimentDistribution: "Distribución de Sentimiento",
      weeklyTrend: "Tendencia Semanal",
      recentAnalyses: "Análisis Recientes",
      customerManagement: "Gestión de Clientes",
      manageCustomerDatabase: "Gestione su base de datos de clientes e historial de análisis",
      addNewCustomer: "Agregar Nuevo Cliente",
      searchCustomers: "Buscar clientes por nombre, email o teléfono...",
      noCustomersYet: "Aún No Hay Clientes",
      addFirstCustomer: "Agregar Primer Cliente",
      sentimentAnalysis: "Análisis de Sentimiento",
      analyzingFor: "Analizando sentimiento para",
      selectCustomerToBegin: "Seleccione un cliente para comenzar el análisis",
      changeCustomer: "Cambiar Cliente",
      selectCustomer: "Seleccionar Cliente",
      uploadAudioFile: "Subir Archivo de Audio",
      liveRecording: "Grabación en Vivo",
      dragDropAudio: "Arrastre y suelte su archivo de audio aquí, o haga clic para explorar formatos compatibles",
      browseFiles: "Explorar Archivos",
      supportedFormats: "Soporta: MP3, WAV, WEBM, OGG, M4A, AAC, FLAC (Máx. 50MB)",
      analyzeSentiment: "Analizar Sentimiento",
      analyzingAudio: "Analizando Audio...",
      analysisResults: "Resultados del Análisis",
      sentimentDetected: "Sentimiento Detectado",
      confidenceScore: "Puntuación de Confianza",
      fileInformation: "Información del Archivo",
      filename: "Nombre del Archivo",
      analysisType: "Tipo de Análisis",
      timestamp: "Marca de Tiempo",
      readyToRecord: "Listo para Grabar",
      recordingInProgress: "Grabación en progreso...",
      clickToStop: "Haga clic para detener y analizar",
      clickToStart: "Haga clic en el micrófono para comenzar a grabar",
      recordingAnalysisComplete: "Análisis de Grabación Completo",
      voiceSentimentDetected: "Sentimiento de voz detectado del micrófono",
      analysisRecords: "Registros de Análisis",
      completeHistory: "Historial completo de todos los análisis de sentimiento",
      searchRecords: "Buscar registros...",
      allSentiments: "Todos los Sentimientos",
      positiveOnly: "Solo Positivo",
      negativeOnly: "Solo Negativo",
      neutralOnly: "Solo Neutral",
      showingRecords: "Mostrando",
      ofRecords: "de",
      records: "registros",
      previous: "Anterior",
      next: "Siguiente",
      nameRequired: "Seleccione o agregue un cliente primero",
      selectOrAddCustomer: "Seleccionar o Agregar Cliente",
      addCustomerName: "Agregar Nombre del Cliente",
      nameRequiredForAnalysis: "Se requiere el nombre del cliente para el análisis",
      customerName: "Nombre del Cliente",
      emailAddress: "Dirección de Correo Electrónico",
      phoneNumber: "Número de Teléfono",
      cancel: "Cancelar",
      language: "Idioma",
      refreshData: "Actualizar Datos",
      refresh: "Actualizar",
      noAnalysesYet: "Aún no hay análisis. ¡Suba o grabe audio para comenzar!",
      noAnalysisRecords: "Aún no hay registros de análisis",
      startAnalyzing: "Comience a analizar audio para ver registros aquí",
      voiceSentiment: "Sentimiento de Voz",
      unknownCustomer: "Cliente Desconocido",
      recording: "Grabación",
      upload: "Subir",
      actions: "Acciones",
      dateTime: "Fecha y Hora",
      method: "Método",
      satisfaction: "Satisfacción",
      sentimentExplanation: "Explicación del Sentimiento",
      positiveExplanation: "El sentimiento positivo indica satisfacción, felicidad o aprobación en el audio.",
      negativeExplanation: "El sentimiento negativo indica insatisfacción, enojo o desaprobación en el audio.",
      neutralExplanation: "El sentimiento neutral indica tono emocional mixto o no claro en el audio.",
      playRecording: "Reproducir Grabación",
      pauseRecording: "Pausar Grabación",
      viewDetails: "Ver Detalles",
      deleteRecording: "Eliminar Grabación",
      recordingsList: "Lista de Grabaciones",
      noRecordingsYet: "Aún no hay grabaciones para este cliente",
      lastUpdated: "Última Actualización",
      analysisDate: "Fecha de Análisis"
    }
  };

  const t = translations[language] || translations.en;

  // Add sample Indian customer names for testing
  const indianNames = [
    "Rajesh Kumar", "Priya Sharma", "Amit Patel", "Deepika Singh", "Vikram Mehta",
    "Anjali Gupta", "Rahul Verma", "Sneha Reddy", "Karthik Iyer", "Pooja Joshi",
    "Arun Choudhary", "Swati Mishra", "Manoj Tiwari", "Neha Desai", "Sanjay Nair"
  ];

  // Fetch all data on mount
  useEffect(() => {
    fetchAllData();
    initializeAudioVisualization();
  }, []);

  const fetchAllData = async () => {
    try {
      await Promise.all([
        fetchHistory(),
        fetchDashboardStats(),
        fetchCustomers()
      ]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await api.get("/sentiment/history");
      setHistory(res.data.data || []);
    } catch (err) {
      console.error("Failed to fetch history:", err);
      // For demo, create sample data
      const sampleHistory = Array.from({ length: 8 }, (_, i) => ({
        _id: `sample-${i}`,
        customerName: indianNames[i % indianNames.length],
        sentiment: i % 3 === 0 ? "positive" : i % 3 === 1 ? "negative" : "neutral",
        confidence: 0.7 + (i * 0.03),
        createdAt: new Date(Date.now() - i * 3600000).toISOString(),
        file: i % 2 === 0 ? "mic-recording.webm" : "audio-file.mp3",
        method: i % 2 === 0 ? "recording" : "upload"
      }));
      setHistory(sampleHistory);
    }
  };

  const fetchDashboardStats = async () => {
    try {
      const res = await api.get("/sentiment/stats");
      const stats = res.data.stats || res.data;
      setDashboardStats(stats);
      
      if (stats.total > 0) {
        const distribution = [
          Math.round((stats.positive / stats.total) * 100),
          Math.round((stats.negative / stats.total) * 100),
          Math.round((stats.neutral / stats.total) * 100)
        ];
        setSentimentDistribution(distribution);
        
        const trend = Array(7).fill(0).map(() => Math.floor(Math.random() * 30) + 50);
        setWeeklyTrend(trend);
      }
    } catch (err) {
      console.error("Failed to fetch stats:", err);
      // Demo stats
      const demoStats = {
        total: 156,
        positive: 89,
        negative: 42,
        neutral: 25,
        avgConfidence: 82.5
      };
      setDashboardStats(demoStats);
      setSentimentDistribution([57, 27, 16]);
      setWeeklyTrend([65, 72, 68, 75, 80, 78, 82]);
    }
  };

  const fetchCustomers = async () => {
    try {
      // In a real app, fetch customers from API
      // For demo, create sample customers with Indian names
      const sampleCustomers = indianNames.map((name, index) => ({
        id: `cust-${index}`,
        name: name,
        email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
        phone: `+91 ${Math.floor(9000000000 + Math.random() * 99999999)}`,
        dateAdded: new Date(Date.now() - index * 86400000).toISOString(),
        totalAnalyses: Math.floor(Math.random() * 20) + 5,
        positiveCount: Math.floor(Math.random() * 15) + 3,
        negativeCount: Math.floor(Math.random() * 8) + 1,
        neutralCount: Math.floor(Math.random() * 5) + 1,
        satisfactionScore: Math.floor(Math.random() * 40) + 60,
        analysisHistory: Array.from({ length: Math.floor(Math.random() * 5) + 2 }, (_, i) => ({
          id: `analysis-${index}-${i}`,
          sentiment: i % 3 === 0 ? "positive" : i % 3 === 1 ? "negative" : "neutral",
          confidence: 0.65 + (Math.random() * 0.3),
          date: new Date(Date.now() - i * 86400000).toISOString(),
          method: i % 2 === 0 ? "recording" : "upload",
          fileName: i % 2 === 0 ? `recording-${index}-${i}.webm` : `audio-${index}-${i}.mp3`
        }))
      }));
      setCustomers(sampleCustomers);
    } catch (err) {
      console.error("Failed to fetch customers:", err);
    }
  };

  const initializeAudioVisualization = () => {
    const levels = Array.from({ length: 40 }, () => Math.random() * 30 + 10);
    setAudioLevels(levels);
  };

  const updateAudioVisualization = () => {
    if (recording) {
      const newLevels = audioLevels.map(level => 
        Math.min(100, Math.max(10, level + (Math.random() * 20 - 10)))
      );
      setAudioLevels(newLevels);
      animationRef.current = requestAnimationFrame(updateAudioVisualization);
    }
  };

  // Check if customer is selected before analysis
  const checkCustomerBeforeAnalysis = () => {
    if (!selectedCustomer) {
      setShowCustomerModal(true);
      return false;
    }
    return true;
  };

  // Upload audio analysis
  const analyzeAudio = async () => {
    if (!audio) {
      alert("Please select an audio file first");
      return;
    }
    if (!checkCustomerBeforeAnalysis()) return;
    
    const formData = new FormData();
    formData.append("audio", audio);
    formData.append("customerId", selectedCustomer.id);
    formData.append("customerName", selectedCustomer.name);
    
    try {
      setUploadLoading(true);
      const res = await api.post("/sentiment/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      
      const result = res.data;
      setUploadResult(result);
      
      // Update customer stats
      updateCustomerAnalysis(selectedCustomer.id, result);
      
      await fetchAllData();
    } catch (err) {
      console.error("Error analyzing audio:", err);
      alert("Error analyzing audio. Please try again.");
    } finally {
      setUploadLoading(false);
    }
  };

  // Handle microphone recording
  const startRecording = async () => {
    if (!checkCustomerBeforeAnalysis()) return;
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        }
      });
      
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      source.connect(analyserRef.current);
      
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = e => audioChunksRef.current.push(e.data);
      
      mediaRecorderRef.current.onstop = async () => {
        const blob = new Blob(audioChunksRef.current, { type: "audio/webm;codecs=opus" });
        const formData = new FormData();
        formData.append("audio", blob, "mic-recording.webm");
        formData.append("customerId", selectedCustomer.id);
        formData.append("customerName", selectedCustomer.name);
        
        try {
          const res = await api.post("/sentiment/analyze", formData, {
            headers: { "Content-Type": "multipart/form-data" }
          });
          
          const result = res.data;
          setMicResult(result);
          
          // Update customer stats
          updateCustomerAnalysis(selectedCustomer.id, result);
          
          await fetchAllData();
        } catch (error) {
          console.error("Error analyzing recording:", error);
          alert("Error analyzing recording");
        }
        
        stream.getTracks().forEach(track => track.stop());
        if (audioContextRef.current) {
          audioContextRef.current.close();
        }
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };

      mediaRecorderRef.current.start();
      setRecording(true);
      updateAudioVisualization();
    } catch (error) {
      console.error("Microphone access denied:", error);
      alert("Please allow microphone access to use this feature.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.stop();
      setRecording(false);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
  };

  // Add new customer
  const addCustomer = () => {
    if (!newCustomer.name.trim()) {
      alert("Please enter customer name");
      return;
    }
    
    const customer = {
      id: Date.now(),
      ...newCustomer,
      dateAdded: new Date().toISOString(),
      totalAnalyses: 0,
      positiveCount: 0,
      negativeCount: 0,
      neutralCount: 0,
      satisfactionScore: 0,
      analysisHistory: []
    };
    
    setCustomers(prev => [customer, ...prev]);
    setNewCustomer({ name: "", email: "", phone: "" });
    setShowAddCustomer(false);
    setSelectedCustomer(customer);
  };

  // Update customer analysis history and stats
  const updateCustomerAnalysis = (customerId, analysisResult) => {
    setCustomers(prev => prev.map(customer => {
      if (customer.id === customerId) {
        const sentiment = analysisResult.sentiment?.toLowerCase();
        const newPositiveCount = sentiment === 'positive' ? customer.positiveCount + 1 : customer.positiveCount;
        const newNegativeCount = sentiment === 'negative' ? customer.negativeCount + 1 : customer.negativeCount;
        const newNeutralCount = sentiment === 'neutral' ? customer.neutralCount + 1 : customer.neutralCount;
        const totalAnalyses = customer.totalAnalyses + 1;
        
        // Calculate satisfaction score (0-100)
        const satisfactionScore = totalAnalyses > 0 
          ? Math.round((newPositiveCount / totalAnalyses) * 100)
          : 0;
        
        return {
          ...customer,
          totalAnalyses,
          positiveCount: newPositiveCount,
          negativeCount: newNegativeCount,
          neutralCount: newNeutralCount,
          satisfactionScore,
          analysisHistory: [
            {
              id: Date.now(),
              ...analysisResult,
              date: new Date().toISOString(),
              method: analysisResult.file?.includes('mic') ? 'recording' : 'upload',
              fileName: analysisResult.file?.includes('mic') ? 'recording.webm' : 'audio-file.mp3'
            },
            ...customer.analysisHistory
          ].slice(0, 10) // Keep only last 10 analyses
        };
      }
      return customer;
    }));
  };

  // Helper functions
  const getSentimentColor = (sentiment) => {
    const lowerSentiment = sentiment?.toLowerCase();
    switch(lowerSentiment) {
      case "positive": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "negative": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-blue-100 text-blue-800 border-blue-200";
    }
  };

  const getSentimentIcon = (sentiment) => {
    const lowerSentiment = sentiment?.toLowerCase();
    switch(lowerSentiment) {
      case "positive": return <ThumbsUp className="w-4 h-4" />;
      case "negative": return <ThumbsDown className="w-4 h-4" />;
      default: return <Meh className="w-4 h-4" />;
    }
  };

  const getSentimentEmoji = (sentiment) => {
    const lowerSentiment = sentiment?.toLowerCase();
    switch(lowerSentiment) {
      case "positive": return "😊";
      case "negative": return "😞";
      default: return "😐";
    }
  };

  const getSentimentExplanation = (sentiment) => {
    const lowerSentiment = sentiment?.toLowerCase();
    switch(lowerSentiment) {
      case "positive": return t.positiveExplanation;
      case "negative": return t.negativeExplanation;
      default: return t.neutralExplanation;
    }
  };

  const formatConfidence = (confidence) => {
    return typeof confidence === 'number' 
      ? (confidence * 100).toFixed(0) 
      : "0";
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Calculate chart heights
  const chartHeight = 200;
  const maxTrendValue = Math.max(...weeklyTrend, 1);
  const barHeights = weeklyTrend.map(value => (value / maxTrendValue) * (chartHeight - 40));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 text-gray-800">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  SentimentPro
                </h1>
                <p className="text-xs text-gray-500">Voice Analysis Suite</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            <button
              onClick={() => setActiveMenu("dashboard")}
              className={`flex items-center w-full p-3 rounded-xl transition-all ${
                activeMenu === "dashboard"
                  ? "bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 border border-blue-100"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <BarChart3 className="w-5 h-5 mr-3" />
              <span className="font-medium">{t.dashboard}</span>
              {activeMenu === "dashboard" && <ChevronRight className="w-4 h-4 ml-auto" />}
            </button>

            <button
              onClick={() => setActiveMenu("customers")}
              className={`flex items-center w-full p-3 rounded-xl transition-all ${
                activeMenu === "customers"
                  ? "bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 border border-blue-100"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <Users className="w-5 h-5 mr-3" />
              <span className="font-medium">{t.customers}</span>
              {activeMenu === "customers" && <ChevronRight className="w-4 h-4 ml-auto" />}
            </button>

            <button
              onClick={() => setActiveMenu("analysis")}
              className={`flex items-center w-full p-3 rounded-xl transition-all ${
                activeMenu === "analysis"
                  ? "bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 border border-blue-100"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <Activity className="w-5 h-5 mr-3" />
              <span className="font-medium">{t.analysis}</span>
              {activeMenu === "analysis" && <ChevronRight className="w-4 h-4 ml-auto" />}
            </button>

            <button
              onClick={() => setActiveMenu("records")}
              className={`flex items-center w-full p-3 rounded-xl transition-all ${
                activeMenu === "records"
                  ? "bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 border border-blue-100"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <History className="w-5 h-5 mr-3" />
              <span className="font-medium">{t.records}</span>
              {activeMenu === "records" && <ChevronRight className="w-4 h-4 ml-auto" />}
            </button>

            <div className="pt-4 mt-4 border-t border-gray-200">
              <button className="flex items-center w-full p-3 text-gray-600 rounded-xl hover:bg-gray-50">
                <Settings className="w-5 h-5 mr-3" />
                <span className="font-medium">{t.settings}</span>
              </button>
            </div>
          </nav>

          {/* Language Selector */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">{t.language}</span>
              <GlobeIcon className="w-4 h-4 text-gray-400" />
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full p-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.icon} {lang.name}
                </option>
              ))}
            </select>
          </div>

          {/* User Profile */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium">Admin User</p>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
        {/* Top Header */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-gray-200">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 text-gray-600 rounded-lg hover:bg-gray-100"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
              </button>
              <h1 className="text-2xl font-bold text-gray-800">
                {activeMenu === "dashboard" && t.dashboard}
                {activeMenu === "customers" && t.customers}
                {activeMenu === "analysis" && t.analysis}
                {activeMenu === "records" && t.records}
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-600 rounded-lg hover:bg-gray-100">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button
                onClick={fetchAllData}
                className="flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                {t.refreshData}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="p-6">
          {activeMenu === "dashboard" && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{t.totalAnalyses}</p>
                      <p className="text-3xl font-bold text-gray-800 mt-2">{dashboardStats.total}</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-xl">
                      <FileText className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-purple-600" style={{ width: '100%' }} />
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{t.positive}</p>
                      <p className="text-3xl font-bold text-emerald-600 mt-2">{dashboardStats.positive}</p>
                    </div>
                    <div className="p-3 bg-emerald-50 rounded-xl">
                      <ThumbsUp className="w-6 h-6 text-emerald-600" />
                    </div>
                  </div>
                  <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 to-green-500" 
                      style={{ width: `${(dashboardStats.positive / Math.max(dashboardStats.total, 1)) * 100}%` }} 
                    />
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{t.negative}</p>
                      <p className="text-3xl font-bold text-red-600 mt-2">{dashboardStats.negative}</p>
                    </div>
                    <div className="p-3 bg-red-50 rounded-xl">
                      <ThumbsDown className="w-6 h-6 text-red-600" />
                    </div>
                  </div>
                  <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-red-500 to-orange-500" 
                      style={{ width: `${(dashboardStats.negative / Math.max(dashboardStats.total, 1)) * 100}%` }} 
                    />
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{t.avgConfidence}</p>
                      <p className="text-3xl font-bold text-purple-600 mt-2">{dashboardStats.avgConfidence.toFixed(1)}%</p>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-xl">
                      <Target className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                  <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500" 
                      style={{ width: `${dashboardStats.avgConfidence}%` }} 
                    />
                  </div>
                </div>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Sentiment Distribution */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-800">{t.sentimentDistribution}</h2>
                    <Filter className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="h-64 flex items-end justify-center gap-4 mb-6">
                    <div className="flex flex-col items-center">
                      <div 
                        className="w-12 bg-gradient-to-t from-emerald-500 to-emerald-600 rounded-t-xl transition-all hover:scale-105"
                        style={{ height: `${sentimentDistribution[0] * 2}px` }}
                      />
                      <span className="mt-2 text-lg font-bold text-gray-800">{sentimentDistribution[0]}%</span>
                      <span className="text-emerald-600 text-sm font-medium">{t.positive}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div 
                        className="w-12 bg-gradient-to-t from-red-500 to-red-600 rounded-t-xl transition-all hover:scale-105"
                        style={{ height: `${sentimentDistribution[1] * 2}px` }}
                      />
                      <span className="mt-2 text-lg font-bold text-gray-800">{sentimentDistribution[1]}%</span>
                      <span className="text-red-600 text-sm font-medium">{t.negative}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div 
                        className="w-12 bg-gradient-to-t from-blue-500 to-blue-600 rounded-t-xl transition-all hover:scale-105"
                        style={{ height: `${sentimentDistribution[2] * 2}px` }}
                      />
                      <span className="mt-2 text-lg font-bold text-gray-800">{sentimentDistribution[2]}%</span>
                      <span className="text-blue-600 text-sm font-medium">{t.neutral}</span>
                    </div>
                  </div>
                </div>

                {/* Weekly Trend */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-800">{t.weeklyTrend}</h2>
                    <Calendar className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="h-64 flex items-end justify-between gap-2 mb-6">
                    {barHeights.map((height, index) => (
                      <div key={index} className="flex flex-col items-center flex-1">
                        <div className="relative w-full">
                          <div 
                            className="w-full bg-gradient-to-t from-blue-500 to-cyan-500 rounded-t-xl transition-all hover:opacity-80"
                            style={{ height: `${height}px` }}
                          />
                          <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-gray-500">
                            {["M", "T", "W", "T", "F", "S", "S"][index]}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Analyses Table */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-800">{t.recentAnalyses}</h2>
                  <button 
                    onClick={fetchHistory}
                    className="flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    {t.refresh}
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-gray-500 border-b border-gray-200">
                        <th className="pb-3 font-medium">{t.customerName}</th>
                        <th className="pb-3 font-medium">{t.dateTime}</th>
                        <th className="pb-3 font-medium">{t.sentimentDetected}</th>
                        <th className="pb-3 font-medium">{t.confidenceScore}</th>
                        <th className="pb-3 font-medium">{t.actions}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {history.length === 0 ? (
                        <tr>
                          <td colSpan="5" className="py-8 text-center text-gray-500">
                            {t.noAnalysesYet}
                          </td>
                        </tr>
                      ) : (
                        history.slice(0, 5).map((item) => (
                          <tr key={item._id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-4">
                              <div className="flex items-center">
                                <User className="w-4 h-4 text-gray-400 mr-3" />
                                <span className="font-medium text-gray-800">
                                  {item.customerName || t.unknownCustomer}
                                </span>
                              </div>
                            </td>
                            <td className="py-4 text-gray-600">{formatDate(item.createdAt)}</td>
                            <td className="py-4">
                              <div className="flex items-center gap-2">
                                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getSentimentColor(item.sentiment)}`}>
                                  {getSentimentIcon(item.sentiment)}
                                  <span className="ml-2 capitalize">{item.sentiment?.toLowerCase()}</span>
                                </div>
                                <span className="text-lg">{getSentimentEmoji(item.sentiment)}</span>
                              </div>
                              <div className="text-xs text-gray-500 mt-1">
                                {getSentimentExplanation(item.sentiment)}
                              </div>
                            </td>
                            <td className="py-4">
                              <div className="flex items-center">
                                <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden mr-3">
                                  <div 
                                    className={`h-full ${
                                      item.sentiment?.toLowerCase() === 'positive' ? 'bg-gradient-to-r from-emerald-500 to-green-500' :
                                      item.sentiment?.toLowerCase() === 'negative' ? 'bg-gradient-to-r from-red-500 to-orange-500' :
                                      'bg-gradient-to-r from-blue-500 to-cyan-500'
                                    }`}
                                    style={{ width: `${formatConfidence(item.confidence)}%` }}
                                  />
                                </div>
                                <span className="font-bold text-gray-800">{formatConfidence(item.confidence)}%</span>
                              </div>
                            </td>
                            <td className="py-4">
                              <button className="p-2 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50">
                                <Download className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeMenu === "customers" && (
            <div className="space-y-6">
              {/* Customer Management Header */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{t.customerManagement}</h2>
                    <p className="text-gray-600 mt-1">{t.manageCustomerDatabase}</p>
                  </div>
                  <button
                    onClick={() => setShowAddCustomer(true)}
                    className="flex items-center px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-xl hover:shadow-lg transition-shadow"
                  >
                    <UserPlus className="w-5 h-5 mr-2" />
                    {t.addNewCustomer}
                  </button>
                </div>

                {/* Search Bar */}
                <div className="relative mb-6">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={t.searchCustomers}
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Add Customer Modal */}
                {showAddCustomer && (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-gray-800">{t.addCustomerName}</h3>
                        <button
                          onClick={() => setShowAddCustomer(false)}
                          className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t.customerName} *
                          </label>
                          <input
                            type="text"
                            value={newCustomer.name}
                            onChange={(e) => setNewCustomer({...newCustomer, name: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder={t.customerName}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t.emailAddress}
                          </label>
                          <input
                            type="email"
                            value={newCustomer.email}
                            onChange={(e) => setNewCustomer({...newCustomer, email: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="customer@example.com"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t.phoneNumber}
                          </label>
                          <input
                            type="tel"
                            value={newCustomer.phone}
                            onChange={(e) => setNewCustomer({...newCustomer, phone: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="+1 (555) 123-4567"
                          />
                        </div>
                        <div className="flex space-x-3 pt-4">
                          <button
                            onClick={addCustomer}
                            className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-xl hover:shadow-lg"
                          >
                            {t.addNewCustomer}
                          </button>
                          <button
                            onClick={() => setShowAddCustomer(false)}
                            className="flex-1 py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200"
                          >
                            {t.cancel}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Customers List */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {customers.length === 0 ? (
                    <div className="col-span-3 text-center py-12">
                      <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-xl font-medium text-gray-600 mb-2">{t.noCustomersYet}</h3>
                      <p className="text-gray-500 mb-6">Add your first customer to start analyzing their sentiment</p>
                      <button
                        onClick={() => setShowAddCustomer(true)}
                        className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-xl hover:shadow-lg"
                      >
                        <UserPlus className="w-5 h-5 mr-2" />
                        {t.addFirstCustomer}
                      </button>
                    </div>
                  ) : (
                    customers.map(customer => (
                      <div
                        key={customer.id}
                        className={`bg-white border rounded-xl p-5 hover:shadow-md transition-shadow cursor-pointer ${
                          selectedCustomer?.id === customer.id
                            ? 'border-blue-500 ring-2 ring-blue-100'
                            : 'border-gray-200'
                        }`}
                        onClick={() => setSelectedCustomer(customer)}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl flex items-center justify-center">
                            <User className="w-6 h-6 text-blue-600" />
                          </div>
                          <div className="text-right">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {customer.totalAnalyses} {t.analysis}
                            </span>
                          </div>
                        </div>
                        <h3 className="font-bold text-lg text-gray-800 mb-1">{customer.name}</h3>
                        {customer.email && (
                          <div className="flex items-center text-gray-600 text-sm mb-1">
                            <Mail className="w-4 h-4 mr-2" />
                            {customer.email}
                          </div>
                        )}
                        {customer.phone && (
                          <div className="flex items-center text-gray-600 text-sm">
                            <Phone className="w-4 h-4 mr-2" />
                            {customer.phone}
                          </div>
                        )}
                        <div className="mt-4 pt-4 border-t border-gray-100">
                          <div className="flex justify-between items-center">
                            <div className="text-xs text-gray-500">
                              {t.satisfaction}: <span className="font-bold">{customer.satisfactionScore}%</span>
                            </div>
                            <div className="text-xs text-gray-500">
                              {new Date(customer.dateAdded).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Selected Customer Details */}
              {selectedCustomer && (
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center mr-4">
                        <User className="w-8 h-8 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800">{selectedCustomer.name}</h3>
                        <div className="flex items-center space-x-4 mt-1">
                          {selectedCustomer.email && (
                            <div className="flex items-center text-gray-600">
                              <Mail className="w-4 h-4 mr-2" />
                              {selectedCustomer.email}
                            </div>
                          )}
                          {selectedCustomer.phone && (
                            <div className="flex items-center text-gray-600">
                              <Phone className="w-4 h-4 mr-2" />
                              {selectedCustomer.phone}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedCustomer(null)}
                      className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Customer Analysis Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="text-sm text-gray-500">{t.totalAnalyses}</div>
                      <div className="text-2xl font-bold text-gray-800 mt-1">{selectedCustomer.totalAnalyses}</div>
                    </div>
                    <div className="bg-emerald-50 rounded-xl p-4">
                      <div className="text-sm text-emerald-600">{t.positive}</div>
                      <div className="text-2xl font-bold text-emerald-700 mt-1">{selectedCustomer.positiveCount}</div>
                    </div>
                    <div className="bg-red-50 rounded-xl p-4">
                      <div className="text-sm text-red-600">{t.negative}</div>
                      <div className="text-2xl font-bold text-red-700 mt-1">{selectedCustomer.negativeCount}</div>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-4">
                      <div className="text-sm text-blue-600">{t.satisfaction}</div>
                      <div className="text-2xl font-bold text-blue-700 mt-1">{selectedCustomer.satisfactionScore}%</div>
                    </div>
                  </div>

                  {/* Customer Recordings List */}
                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-gray-800 mb-4">{t.recordingsList}</h4>
                    {selectedCustomer.analysisHistory && selectedCustomer.analysisHistory.length > 0 ? (
                      <div className="space-y-3">
                        {selectedCustomer.analysisHistory.map(analysis => (
                          <div key={analysis.id} className="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors">
                            <div className="flex items-center gap-4">
                              <div className={`p-3 rounded-lg ${getSentimentColor(analysis.sentiment)}`}>
                                {getSentimentIcon(analysis.sentiment)}
                              </div>
                              <div>
                                <p className="font-medium text-gray-800">
                                  {analysis.method === 'recording' ? t.recording : t.upload}: {analysis.fileName}
                                </p>
                                <p className="text-sm text-gray-500">{formatDate(analysis.date)}</p>
                                <p className="text-xs text-gray-400 mt-1">
                                  {getSentimentExplanation(analysis.sentiment)}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className={`font-bold ${
                                analysis.sentiment?.toLowerCase() === 'positive' ? 'text-emerald-600' :
                                analysis.sentiment?.toLowerCase() === 'negative' ? 'text-red-600' :
                                'text-blue-600'
                              }`}>
                                {formatConfidence(analysis.confidence)}%
                              </span>
                              <div className="flex items-center gap-2">
                                <button className="p-2 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50">
                                  <Play className="w-4 h-4" />
                                </button>
                                <button className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50">
                                  <Download className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <FileAudio className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                        <p>{t.noRecordingsYet}</p>
                      </div>
                    )}
                  </div>

                  {/* Customer Actions */}
                  <div className="flex space-x-3">
                    <button 
                      onClick={() => {
                        setActiveMenu("analysis");
                        setActiveTab("mic");
                      }}
                      className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-xl hover:shadow-lg"
                    >
                      <Mic className="w-5 h-5 inline mr-2" />
                      {t.liveRecording}
                    </button>
                    <button 
                      onClick={() => {
                        setActiveMenu("analysis");
                        setActiveTab("upload");
                      }}
                      className="flex-1 py-3 bg-white border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50"
                    >
                      <Upload className="w-5 h-5 inline mr-2" />
                      {t.uploadAudioFile}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeMenu === "analysis" && (
            <div className="max-w-4xl mx-auto">
              {/* Customer Required Modal */}
              {showCustomerModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                  <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 bg-red-100 rounded-xl">
                        <AlertCircle className="w-8 h-8 text-red-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">{t.nameRequired}</h3>
                        <p className="text-gray-600">{t.nameRequiredForAnalysis}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => {
                            setShowCustomerModal(false);
                            setActiveMenu("customers");
                            setShowAddCustomer(true);
                          }}
                          className="py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-xl hover:shadow-lg"
                        >
                          {t.addNewCustomer}
                        </button>
                        <button
                          onClick={() => {
                            setShowCustomerModal(false);
                            setActiveMenu("customers");
                          }}
                          className="py-3 bg-white border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50"
                        >
                          {t.selectCustomer}
                        </button>
                      </div>
                      <button
                        onClick={() => setShowCustomerModal(false)}
                        className="w-full py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200"
                      >
                        {t.cancel}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                {/* Customer Selection Banner */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-b border-blue-100 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800">{t.sentimentAnalysis}</h2>
                      <p className="text-gray-600 mt-1">
                        {selectedCustomer 
                          ? `${t.analyzingFor} ${selectedCustomer.name}`
                          : t.selectCustomerToBegin}
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveMenu("customers")}
                      className="flex items-center px-4 py-2 bg-white border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50"
                    >
                      <Users className="w-5 h-5 mr-2" />
                      {selectedCustomer ? t.changeCustomer : t.selectCustomer}
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  {/* Tab Navigation */}
                  <div className="flex border-b border-gray-200 mb-8">
                    <button
                      onClick={() => setActiveTab("upload")}
                      className={`flex-1 py-4 text-center font-medium transition-all ${
                        activeTab === "upload" 
                          ? "text-blue-600 border-b-2 border-blue-500" 
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      <div className="flex items-center justify-center gap-2">
                        <Upload className="w-5 h-5" />
                        {t.uploadAudioFile}
                      </div>
                    </button>
                    <button
                      onClick={() => setActiveTab("mic")}
                      className={`flex-1 py-4 text-center font-medium transition-all ${
                        activeTab === "mic" 
                          ? "text-purple-600 border-b-2 border-purple-500" 
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      <div className="flex items-center justify-center gap-2">
                        <Mic className="w-5 h-5" />
                        {t.liveRecording}
                      </div>
                    </button>
                  </div>

                  {/* Upload Tab */}
                  {activeTab === "upload" && (
                    <div className="space-y-6">
                      <div
                        className={`relative border-3 border-dashed rounded-2xl p-12 text-center transition-all ${
                          dragOver 
                            ? "border-blue-500 bg-blue-50" 
                            : "border-gray-300 hover:border-gray-400 bg-gray-50"
                        }`}
                        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setDragOver(false);
                          const file = e.dataTransfer.files[0];
                          if (file?.type.startsWith('audio/')) setAudio(file);
                        }}
                      >
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl mb-6">
                          <Upload className="w-10 h-10 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                          {t.uploadAudioFile}
                        </h3>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                          {t.dragDropAudio}
                        </p>
                        
                        <input
                          type="file"
                          accept="audio/*"
                          onChange={(e) => setAudio(e.target.files?.[0] || null)}
                          className="hidden"
                          id="audio-upload"
                        />
                        <label
                          htmlFor="audio-upload"
                          className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-xl hover:shadow-lg cursor-pointer transition-all"
                        >
                          <Upload className="w-5 h-5" />
                          {t.browseFiles}
                        </label>
                        
                        <div className="mt-6 text-sm text-gray-500">
                          {t.supportedFormats}
                        </div>
                      </div>

                      {/* Selected File Preview */}
                      {audio && (
                        <div className="animate-fadeIn">
                          <div className="flex items-center justify-between bg-gray-50 rounded-xl p-5 border border-gray-200">
                            <div className="flex items-center gap-4">
                              <div className="p-3 bg-blue-100 rounded-xl">
                                <FileAudio className="w-6 h-6 text-blue-600" />
                              </div>
                              <div>
                                <p className="font-bold text-gray-800">{audio.name}</p>
                                <p className="text-sm text-gray-500">
                                  {(audio.size / (1024 * 1024)).toFixed(2)} MB
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => setAudio(null)}
                              className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Analyze Button */}
                      <button
                        onClick={analyzeAudio}
                        disabled={uploadLoading || !audio}
                        className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-3 ${
                          uploadLoading
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : !audio
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : "bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-xl hover:scale-[1.02]"
                        }`}
                      >
                        {uploadLoading ? (
                          <>
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                            {t.analyzingAudio}
                          </>
                        ) : (
                          <>
                            <Activity className="w-6 h-6" />
                            {t.analyzeSentiment}
                          </>
                        )}
                      </button>

                      {/* Upload Results - More Concise Display */}
                      {uploadResult && (
                        <div className="animate-fadeIn">
                          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border border-blue-100 p-6">
                            <div className="flex items-center justify-between mb-6">
                              <h2 className="text-2xl font-bold text-gray-800">{t.analysisResults}</h2>
                              <div className="flex items-center gap-3">
                                <div className={`p-3 rounded-xl font-bold text-lg ${getSentimentColor(uploadResult.sentiment)}`}>
                                  <div className="flex items-center gap-2">
                                    {getSentimentIcon(uploadResult.sentiment)}
                                    <span className="capitalize">{uploadResult.sentiment?.toLowerCase()}</span>
                                    <span className="text-2xl ml-2">{getSentimentEmoji(uploadResult.sentiment)}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            {/* Concise Sentiment Summary */}
                            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                              <div className="flex items-center justify-between mb-4">
                                <div>
                                  <p className="text-gray-600">{t.customerName}</p>
                                  <p className="text-xl font-bold text-gray-800">{selectedCustomer?.name}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-gray-600">{t.confidenceScore}</p>
                                  <p className="text-3xl font-bold text-blue-600">
                                    {formatConfidence(uploadResult.confidence)}%
                                  </p>
                                </div>
                              </div>
                              
                              <div className="h-3 bg-gray-200 rounded-full overflow-hidden mb-2">
                                <div 
                                  className={`h-full rounded-full transition-all duration-1000 ${
                                    uploadResult.sentiment?.toLowerCase() === 'positive' ? 'bg-gradient-to-r from-emerald-500 to-green-500' :
                                    uploadResult.sentiment?.toLowerCase() === 'negative' ? 'bg-gradient-to-r from-red-500 to-orange-500' :
                                    'bg-gradient-to-r from-blue-500 to-cyan-500'
                                  }`}
                                  style={{ width: `${formatConfidence(uploadResult.confidence)}%` }}
                                />
                              </div>
                              
                              <div className="text-sm text-gray-500 mt-4">
                                {getSentimentExplanation(uploadResult.sentiment)}
                              </div>
                              
                              <div className="flex justify-between text-sm text-gray-600 mt-6">
                                <div>
                                  <p className="font-medium">{t.analysisType}</p>
                                  <p>{t.voiceSentiment}</p>
                                </div>
                                <div className="text-right">
                                  <p className="font-medium">{t.timestamp}</p>
                                  <p>{new Date().toLocaleTimeString()}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Microphone Tab */}
                  {activeTab === "mic" && (
                    <div className="space-y-8">
                      {/* Audio Visualizer */}
                      <div className="relative bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100">
                        <div className="flex items-center justify-center h-48 mb-6">
                          {recording ? (
                            <div className="flex items-center justify-center gap-1">
                              {audioLevels.map((level, i) => (
                                <div
                                  key={i}
                                  className="w-2 bg-gradient-to-t from-purple-500 to-pink-500 rounded-full transition-all duration-100"
                                  style={{
                                    height: `${level}px`,
                                    animationDelay: `${i * 50}ms`
                                  }}
                                />
                              ))}
                            </div>
                          ) : (
                            <div className="text-center">
                              <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                                <Mic className="w-16 h-16 text-purple-400" />
                              </div>
                              <p className="text-gray-600">{t.readyToRecord}</p>
                            </div>
                          )}
                        </div>

                        {/* Recording Controls */}
                        <div className="flex flex-col items-center gap-6">
                          <button
                            onClick={recording ? stopRecording : startRecording}
                            className={`relative group flex items-center justify-center w-24 h-24 rounded-full transition-all duration-300 ${
                              recording
                                ? "bg-gradient-to-br from-red-500 to-pink-600 shadow-lg shadow-red-500/30"
                                : "bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg shadow-purple-500/30"
                            }`}
                          >
                            <div className="absolute inset-0 rounded-full bg-white/20 group-hover:bg-white/30 transition-all"></div>
                            {recording ? (
                              <div className="relative">
                                <div className="absolute inset-0 animate-ping bg-red-400 rounded-full w-6 h-6"></div>
                                <StopCircle className="w-12 h-12 text-white relative" />
                              </div>
                            ) : (
                              <Mic className="w-12 h-12 text-white" />
                            )}
                          </button>

                          <div className="text-center">
                            <p className="text-xl font-bold text-gray-800">
                              {recording ? t.recordingInProgress : t.readyToRecord}
                            </p>
                            <p className="text-gray-600 mt-2">
                              {recording ? t.clickToStop : t.clickToStart}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Microphone Results - More Concise */}
                      {micResult && (
                        <div className="animate-fadeIn">
                          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100 p-6">
                            <div className="flex items-center justify-between mb-6">
                              <div>
                                <h3 className="font-bold text-gray-800 text-xl">{t.recordingAnalysisComplete}</h3>
                                <p className="text-gray-600">{t.voiceSentimentDetected}</p>
                              </div>
                              <div className={`p-3 rounded-xl font-bold ${getSentimentColor(micResult.sentiment)}`}>
                                <div className="flex items-center gap-2">
                                  {getSentimentIcon(micResult.sentiment)}
                                  <span className="capitalize">{micResult.sentiment?.toLowerCase()}</span>
                                </div>
                              </div>
                            </div>

                            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                              <div className="flex items-center justify-between mb-4">
                                <div>
                                  <p className="text-gray-600">{t.customerName}</p>
                                  <p className="text-xl font-bold text-gray-800">{selectedCustomer?.name}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-gray-600">{t.confidenceScore}</p>
                                  <p className="text-3xl font-bold text-purple-600">
                                    {formatConfidence(micResult.confidence)}%
                                  </p>
                                </div>
                              </div>
                              
                              <div className="h-3 bg-gray-200 rounded-full overflow-hidden mb-2">
                                <div 
                                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000"
                                  style={{ width: `${formatConfidence(micResult.confidence)}%` }}
                                />
                              </div>
                              
                              <div className="text-sm text-gray-500 mt-4">
                                {getSentimentExplanation(micResult.sentiment)}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeMenu === "records" && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{t.analysisRecords}</h2>
                    <p className="text-gray-600 mt-1">{t.completeHistory}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder={t.searchRecords}
                        className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <select className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>{t.allSentiments}</option>
                      <option>{t.positiveOnly}</option>
                      <option>{t.negativeOnly}</option>
                      <option>{t.neutralOnly}</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-gray-200">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">{t.customerName}</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">{t.dateTime}</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">{t.method}</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">{t.sentimentDetected}</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">{t.confidenceScore}</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">{t.actions}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {history.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="px-6 py-12 text-center">
                            <FileAudio className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-600 mb-2">{t.noAnalysisRecords}</h3>
                            <p className="text-gray-500">{t.startAnalyzing}</p>
                          </td>
                        </tr>
                      ) : (
                        history.map((item) => (
                          <tr key={item._id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center">
                                <div className="w-8 h-8 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center mr-3">
                                  <User className="w-4 h-4 text-blue-600" />
                                </div>
                                <span className="font-medium text-gray-800">
                                  {item.customerName || t.unknownCustomer}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-gray-600">{formatDate(item.createdAt)}</td>
                            <td className="px-6 py-4">
                              <div className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-50 text-blue-700">
                                {item.file?.includes('mic') ? (
                                  <>
                                    <Mic className="w-3 h-3 mr-2" />
                                    {t.recording}
                                  </>
                                ) : (
                                  <>
                                    <Upload className="w-3 h-3 mr-2" />
                                    {t.upload}
                                  </>
                                )}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getSentimentColor(item.sentiment)}`}>
                                    {getSentimentIcon(item.sentiment)}
                                    <span className="ml-2 capitalize">{item.sentiment?.toLowerCase()}</span>
                                  </div>
                                  <span>{getSentimentEmoji(item.sentiment)}</span>
                                </div>
                                <div className="text-xs text-gray-500 max-w-xs">
                                  {getSentimentExplanation(item.sentiment)}
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center">
                                <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden mr-3">
                                  <div 
                                    className={`h-full ${
                                      item.sentiment?.toLowerCase() === 'positive' ? 'bg-gradient-to-r from-emerald-500 to-green-500' :
                                      item.sentiment?.toLowerCase() === 'negative' ? 'bg-gradient-to-r from-red-500 to-orange-500' :
                                      'bg-gradient-to-r from-blue-500 to-cyan-500'
                                    }`}
                                    style={{ width: `${formatConfidence(item.confidence)}%` }}
                                  />
                                </div>
                                <span className="font-bold text-gray-800">{formatConfidence(item.confidence)}%</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-2">
                                <button className="p-2 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50">
                                  <Download className="w-4 h-4" />
                                </button>
                                <button className="p-2 text-gray-400 hover:text-purple-600 rounded-lg hover:bg-purple-50">
                                  <Volume2 className="w-4 h-4" />
                                </button>
                                <button className="p-2 text-gray-400 hover:text-emerald-600 rounded-lg hover:bg-emerald-50">
                                  <Play className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {history.length > 0 && (
                  <div className="flex items-center justify-between mt-6">
                    <div className="text-sm text-gray-600">
                      {t.showingRecords} {Math.min(history.length, 10)} {t.ofRecords} {history.length} {t.records}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                        {t.previous}
                      </button>
                      <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg">
                        1
                      </button>
                      <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                        2
                      </button>
                      <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                        {t.next}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}