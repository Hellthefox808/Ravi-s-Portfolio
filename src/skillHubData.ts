export interface ProjectIdea {
  id: string;
  title: string;
  desc: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
}

export interface IdeaCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  ideas: ProjectIdea[];
}

export interface TechStack {
  name: string;
  subtitle: string;
  items: string[];
}

export const SKILL_CATEGORIES_DATA: IdeaCategory[] = [
  {
    id: "fullstack",
    name: "Full-Stack Web Systems",
    description: "Multi-user web products centering on commerce, scheduling, collaborative pipelines, and full data flow pipelines.",
    icon: "Layers",
    ideas: [
      { id: "fs-1", title: "E-Commerce Platform", desc: "Product catalogs, shopping cart, order management, and Razorpay/Stripe payment integration.", difficulty: "Intermediate" },
      { id: "fs-2", title: "Freelancer Marketplace", desc: "Clients publish gigs; freelancers bid, collaborate, and receive payments.", difficulty: "Intermediate" },
      { id: "fs-3", title: "Job Portal System", desc: "Employer job postings, applicant profiles, resume uploads, search, and applications.", difficulty: "Intermediate" },
      { id: "fs-4", title: "Online Auction System", desc: "Real-time bidding for physical or digital goods with low latency.", difficulty: "Advanced" },
      { id: "fs-5", title: "Real Estate Listing Platform", desc: "Map-based property discovery and agent–buyer messaging.", difficulty: "Intermediate" },
      { id: "fs-6", title: "Agriculture Marketplace", desc: "Connect farmers with wholesale buyers for multilingual price negotiation.", difficulty: "Advanced" },
      { id: "fs-7", title: "Barter and Exchange Platform", desc: "Users swap books, clothing, electronics, and other items locally.", difficulty: "Beginner" },
      { id: "fs-8", title: "Pet Adoption Finder", desc: "Shelters list animals; users search, shortlist, and submit adoption requests.", difficulty: "Beginner" },
      { id: "fs-9", title: "Cloud-Based Online Bookstore", desc: "Scalable storefront hosted using managed cloud services.", difficulty: "Intermediate" },
      { id: "fs-10", title: "Social Commerce Storefront", desc: "Full-stack shop integrated with social shopping features.", difficulty: "Advanced" },
      { id: "fs-11", title: "Restaurant Reservation System", desc: "Interactive floor plan, table booking, and food pre-orders.", difficulty: "Intermediate" },
      { id: "fs-12", title: "Hotel Management System", desc: "Room reservations, billing, check-in/check-out, and housekeeping status.", difficulty: "Advanced" },
      { id: "fs-13", title: "Travel Agency Planner", desc: "Itinerary creation, package booking, destination reviews, and payments.", difficulty: "Intermediate" },
      { id: "fs-14", title: "Event Management and Ticketing", desc: "Event creation, ticket booking, attendee management, and QR passes.", difficulty: "Intermediate" },
      { id: "fs-15", title: "Bus Ticketing and Payment System", desc: "Seat selection, online payment, booking history, and scalable deployment.", difficulty: "Beginner" },
      { id: "fs-16", title: "Smart Parking Reservation", desc: "Parking-slot availability, reservations, and payment tracking.", difficulty: "Intermediate" },
      { id: "fs-17", title: "Real-Time Chat Application", desc: "Secure group/private messaging using WebSocket, presence, and history.", difficulty: "Intermediate" },
      { id: "fs-18", title: "Social Media Network", desc: "Posts, likes, comments, follows, notifications, and direct messages.", difficulty: "Advanced" },
      { id: "fs-19", title: "Anonymous Confession & Moderation", desc: "Secure anonymous submissions with moderation workflows.", difficulty: "Beginner" },
      { id: "fs-20", title: "College/Campus News Portal", desc: "Student articles, notices, events, editorial review, and subscriptions.", difficulty: "Beginner" },
      { id: "fs-21", title: "Study Group Finder", desc: "Match learners by course, exam, city, schedule, and interests.", difficulty: "Beginner" },
      { id: "fs-22", title: "Blood Donation Network", desc: "Connect verified donors, patients, and hospitals using location and urgency.", difficulty: "Beginner" },
      { id: "fs-23", title: "Community Clean-Up Reporter", desc: "Report potholes, broken lights, and civic issues with location and images.", difficulty: "Beginner" },
      { id: "fs-24", title: "Online Library Management System", desc: "Issue/return books, late fees, catalog search, and digital memberships.", difficulty: "Beginner" },
      { id: "fs-25", title: "Online Quiz & Exam Platform", desc: "Question banks, timed tests, proctoring options, and automatic results.", difficulty: "Intermediate" },
      { id: "fs-26", title: "Flashcard Learning App", desc: "Create decks, spaced-repetition study sessions, and progress tracking.", difficulty: "Beginner" },
      { id: "fs-27", title: "Personalized Learning Tutor", desc: "Adaptive lessons based on a learner’s progress and performance.", difficulty: "Intermediate" },
      { id: "fs-28", title: "Virtual Whiteboard Canvas", desc: "Multi-user drawing, sticky notes, cursors, and real-time brainstorming.", difficulty: "Advanced" },
      { id: "fs-29", title: "Time-Blocking Productivity App", desc: "Schedule tasks into time blocks with reminders and progress reports.", difficulty: "Beginner" },
      { id: "fs-30", title: "Cloud-Based Online IDE", desc: "Browser coding environment with isolated containers and saved projects.", difficulty: "Advanced" },
      { id: "fs-31", title: "Smart Healthcare System", desc: "Appointments, patient records, prescriptions, doctor schedules, and access control.", difficulty: "Advanced" },
      { id: "fs-32", title: "Cloud Telemedicine Platform", desc: "Remote consultations and secure health-document exchange.", difficulty: "Advanced" },
      { id: "fs-33", title: "Fitness Tracking Hub", desc: "Nutrition logs, running routes, weight goals, and progress charts.", difficulty: "Intermediate" },
      { id: "fs-34", title: "Medication Reminder App", desc: "Prescription schedules, push notifications, adherence logs, and caregiver alerts.", difficulty: "Intermediate" },
      { id: "fs-35", title: "Mental Health & Mood Tracker", desc: "Mood logs, private journaling, breathing exercises, and meditation timers.", difficulty: "Beginner" },
      { id: "fs-36", title: "Music Streaming Web App", desc: "Playback controls, queues, playlists, search, and listening history.", difficulty: "Advanced" },
      { id: "fs-37", title: "Movie Recommendation Platform", desc: "User ratings and collaborative-filtering recommendations.", difficulty: "Intermediate" },
      { id: "fs-38", title: "Digital Media Storyboard Tool", desc: "Convert scripts into organized visual storyboard scenes.", difficulty: "Intermediate" }
    ]
  },
  {
    id: "ai_ml",
    name: "Artificial Intelligence & ML",
    description: "Regression modeling, NLP agents, deep computer vision pipelines, generative prompts, and speech classifiers.",
    icon: "Cpu",
    ideas: [
      { id: "ai-1", title: "Iris Flower Classification", desc: "Classify flower species from sepal and petal measurements.", difficulty: "Beginner" },
      { id: "ai-2", title: "Titanic Survival Prediction", desc: "Predict passenger survival using classification models.", difficulty: "Beginner" },
      { id: "ai-3", title: "SMS Spam Detection", desc: "Classify messages as spam or legitimate using Naive Bayes.", difficulty: "Beginner" },
      { id: "ai-4", title: "House Price Prediction", desc: "Estimate property prices using multivariate regression.", difficulty: "Beginner" },
      { id: "ai-5", title: "Wine Quality Prediction", desc: "Predict quality scores from physicochemical measurements.", difficulty: "Beginner" },
      { id: "ai-6", title: "Car Price Prediction", desc: "Estimate used-car prices from specifications and condition.", difficulty: "Beginner" },
      { id: "ai-7", title: "Heart Disease Risk Prediction", desc: "Predict cardiovascular risk from clinical attributes.", difficulty: "Beginner" },
      { id: "ai-8", title: "Loan Eligibility Checker", desc: "Estimate approval/default risk from borrower information.", difficulty: "Beginner" },
      { id: "ai-9", title: "Customer Churn Prediction", desc: "Identify customers likely to cancel a service.", difficulty: "Beginner" },
      { id: "ai-10", title: "Sales Forecasting", desc: "Forecast future retail demand from historical sales.", difficulty: "Beginner" },
      { id: "ai-11", title: "AI Customer Service Chatbot", desc: "Contextual FAQ and support assistant, optionally using RAG.", difficulty: "Intermediate" },
      { id: "ai-12", title: "Contextual E-Commerce Chatbot", desc: "Brand-specific assistant with memory and cart-recovery support.", difficulty: "Intermediate" },
      { id: "ai-13", title: "Automated Resume Screening", desc: "Extract candidate information and rank resumes against job descriptions.", difficulty: "Intermediate" },
      { id: "ai-14", title: "Fake News Detection", desc: "Classify articles using text and metadata features.", difficulty: "Intermediate" },
      { id: "ai-15", title: "Meeting Minutes Summarizer", desc: "Transcribe meetings and produce decisions, actions, and summaries.", difficulty: "Intermediate" },
      { id: "ai-16", title: "Legal Contract Analysis", desc: "Detect risky, missing, or unusual clauses in contracts.", difficulty: "Advanced" },
      { id: "ai-17", title: "Code Documentation Generator", desc: "Produce comments and documentation from source code.", difficulty: "Intermediate" },
      { id: "ai-18", title: "Personal Finance Assistant", desc: "Extract transactions and insights from statements and receipts.", difficulty: "Advanced" },
      { id: "ai-19", title: "Cyberbullying & Toxic Detection", desc: "Flag abusive or harmful user-generated text.", difficulty: "Intermediate" },
      { id: "ai-20", title: "Automated Email Composer", desc: "Draft context-aware replies, follow-ups, and outreach messages.", difficulty: "Intermediate" },
      { id: "ai-21", title: "Blog Post Summarizer", desc: "Convert long articles into short, readable summaries.", difficulty: "Beginner" },
      { id: "ai-22", title: "Content Repurposing Bot", desc: "Turn long-form material into short social posts and campaign assets.", difficulty: "Intermediate" },
      { id: "ai-23", title: "AI Plagiarism Checker", desc: "Identify semantic similarity and possible copying.", difficulty: "Advanced" },
      { id: "ai-24", title: "Multilingual Speech Translator", desc: "Speech-to-text, translation, and text-to-speech workflow.", difficulty: "Advanced" },
      { id: "ai-25", title: "Sales Call Summarizer", desc: "Transcribe and summarize calls while extracting next actions.", difficulty: "Intermediate" },
      { id: "ai-26", title: "Plant Disease Identification", desc: "Detect crop diseases from leaf images with CNNs.", difficulty: "Advanced" },
      { id: "ai-27", title: "Handwritten Digit Recognition", desc: "Recognize MNIST digits using basic neural networks.", difficulty: "Beginner" },
      { id: "ai-28", title: "Image Caption Generator", desc: "Combine vision and language models to describe images.", difficulty: "Advanced" },
      { id: "ai-29", title: "Pothole & Road-Lane Detector", desc: "Identify road hazards and lane markings from dashcam footage.", difficulty: "Advanced" },
      { id: "ai-30", title: "Driver Drowsiness Detection", desc: "Detect fatigue from real-time webcam video and trigger an alert.", difficulty: "Intermediate" },
      { id: "ai-31", title: "Human Fall Detection", desc: "Detect possible falls and notify caregivers using pose estimations.", difficulty: "Advanced" },
      { id: "ai-32", title: "Smart Surveillance Guard", desc: "Distinguish humans, animals, and routine motion in video streams.", difficulty: "Intermediate" },
      { id: "ai-33", title: "License Plate Recognition", desc: "Detect and read vehicle plates using OCR and CNNs.", difficulty: "Intermediate" },
      { id: "ai-34", title: "Medical Image Classification", desc: "Detect conditions from X-rays, scans, or MRIs with deep nets.", difficulty: "Advanced" },
      { id: "ai-35", title: "Fire and Smoke Detection", desc: "Identify early fire/smoke signals in real-time camera streams.", difficulty: "Intermediate" },
      { id: "ai-36", title: "Traffic Violation Detector", desc: "Detect red-light violations, speeding, or lane violations.", difficulty: "Advanced" },
      { id: "ai-37", title: "Face Recognition Attendance", desc: "Automate classroom attendance using face recognition.", difficulty: "Intermediate" },
      { id: "ai-38", title: "Object Detection and Counting", desc: "Detect, track, and count objects in a specific zone.", difficulty: "Intermediate" },
      { id: "ai-39", title: "Traffic Sign Recognition", desc: "Classify road signs using deep learning classifiers.", difficulty: "Beginner" },
      { id: "ai-40", title: "Sign Language Translator", desc: "Translate hand gestures into text or synthetic speech.", difficulty: "Advanced" },
      { id: "ai-41", title: "Yoga Pose Estimation", desc: "Detect and score body posture alignment using computer vision.", difficulty: "Intermediate" },
      { id: "ai-42", title: "Eye-Gaze Tracking Interface", desc: "Track gaze for accessibility and UX research.", difficulty: "Advanced" },
      { id: "ai-43", title: "Deepfake Detection Tool", desc: "Identify manipulated images or video using CNN architectures.", difficulty: "Advanced" },
      { id: "ai-44", title: "Visual Product Search Engine", desc: "Find similar products from uploaded shopper images.", difficulty: "Intermediate" },
      { id: "ai-45", title: "Virtual Fitting Room", desc: "Let users virtually try on apparel using overlay templates.", difficulty: "Advanced" },
      { id: "ai-46", title: "Recipe Suggester from Ingredients", desc: "Detect available ingredients in fridge images and recommend meals.", difficulty: "Intermediate" },
      { id: "ai-47", title: "Speech Emotion Recognition", desc: "Classify user emotions from vocal speech features.", difficulty: "Intermediate" },
      { id: "ai-48", title: "Music Genre Classification", desc: "Classify music tracks using spectrogram characteristics.", difficulty: "Beginner" },
      { id: "ai-49", title: "AI Music Composer", desc: "Generate melodies, chords, or background loops on demand.", difficulty: "Advanced" },
      { id: "ai-50", title: "Voice-Controlled Smart Home", desc: "Interpret voice commands to control IoT device states.", difficulty: "Intermediate" },
      { id: "ai-51", title: "Speech-to-Text Shopping Cart", desc: "Voice-based catalog navigation and cart control.", difficulty: "Intermediate" },
      { id: "ai-52", title: "Product Recommendation Engine", desc: "Collaborative or content-based product recommendations.", difficulty: "Intermediate" },
      { id: "ai-53", title: "Credit Card Fraud Detection", desc: "Detect anomalous transaction patterns with Isolation Forests.", difficulty: "Intermediate" },
      { id: "ai-54", title: "Traffic Congestion Forecast", desc: "Forecast travel conditions and suggest alternative routes.", difficulty: "Intermediate" },
      { id: "ai-55", title: "Customer Clustering Segmenter", desc: "Cluster customers by behavior and demographics using K-Means.", difficulty: "Beginner" },
      { id: "ai-56", title: "Market Basket Analyzer", desc: "Discover products frequently purchased together.", difficulty: "Beginner" },
      { id: "ai-57", title: "Employee Attrition Analysis", desc: "Predict employee turnover from HR logs and analytics.", difficulty: "Beginner" },
      { id: "ai-58", title: "Earthquake Activity Analysis", desc: "Track seismic patterns and build carefully scoped forecasting models.", difficulty: "Intermediate" },
      { id: "ai-59", title: "Wildfire Risk Predictor", desc: "Estimate risk from weather, location and vegetation data.", difficulty: "Intermediate" },
      { id: "ai-60", title: "Air Quality Index Forecasting", desc: "Predict AQI from historical pollution and weather measurements.", difficulty: "Intermediate" },
      { id: "ai-61", title: "Crop Yield Prediction Engine", desc: "Estimate production from weather, soil, and farm history.", difficulty: "Intermediate" },
      { id: "ai-62", title: "Energy Consumption Forecast", desc: "Predict power demand in homes or smart buildings.", difficulty: "Intermediate" },
      { id: "ai-63", title: "Epidemic Spread Modeler", desc: "Model geographic and demographic disease spread.", difficulty: "Advanced" },
      { id: "ai-64", title: "Dynamic Pricing Engine", desc: "Recommend prices based on demand, inventory, and competition.", difficulty: "Advanced" },
      { id: "ai-65", title: "Predictive Lifetime Value (LTV)", desc: "Estimate long-term customer revenue models.", difficulty: "Intermediate" },
      { id: "ai-66", title: "AI Art and Style Transfer", desc: "Re-render images in different historic artistic styles.", difficulty: "Beginner" },
      { id: "ai-67", title: "Automated Social Media Creator", desc: "Generate marketing campaign copy and supporting artwork.", difficulty: "Intermediate" },
      { id: "ai-68", title: "Text-to-Video Storyboard", desc: "Convert screenplays into structured shot-based visual storyboards.", difficulty: "Advanced" },
      { id: "ai-69", title: "AI Coding Assistant", desc: "Explain application runtime errors and generate project boilerplates.", difficulty: "Intermediate" },
      { id: "ai-70", title: "AI Sales Pitch Customizer", desc: "Personalize B2B outreach copy using account and CRM context.", difficulty: "Intermediate" },
      { id: "ai-71", title: "B2B Buyer Persona Generator", desc: "Produce structured customer personas from raw CRM data.", difficulty: "Intermediate" },
      { id: "ai-72", title: "Automated Ad Copywriter", desc: "Draft ad variants for selected demographic target groups.", difficulty: "Beginner" },
      { id: "ai-73", title: "Smart Teachable Machine", desc: "GUI-based dataset upload and simple web-model classifier training.", difficulty: "Advanced" }
    ]
  },
  {
    id: "security",
    name: "Cybersecurity & Networking",
    description: "End-to-end encryption prototypes, password vaults, port audit utilities, SIEM dashboards, and firewalls.",
    icon: "Shield",
    ideas: [
      { id: "sc-1", title: "Encrypted Email Prototype", desc: "End-to-end encrypted message exchange using public key cryptography.", difficulty: "Intermediate" },
      { id: "sc-2", title: "Secure Password Manager", desc: "Encrypted credential vault protected by PBKDF2 Master password.", difficulty: "Beginner" },
      { id: "sc-3", title: "Two-Factor Authentication API", desc: "TOTP enrollment, validation codes, backup indexes, and security logs.", difficulty: "Intermediate" },
      { id: "sc-4", title: "Secure Cloud File Vault", desc: "Client-side encrypted file upload with controlled sharing access keys.", difficulty: "Advanced" },
      { id: "sc-5", title: "Hybrid Cryptography Drive", desc: "AES-256 local file encryption with secure RSA/ECC envelope keys.", difficulty: "Advanced" },
      { id: "sc-6", title: "Secure Text Messenger", desc: "Encrypted point-to-point communication with identity signature audits.", difficulty: "Intermediate" },
      { id: "sc-7", title: "Credit Card Masking Service", desc: "Tokenization, dynamic redacting, and safe display of PCI identifiers.", difficulty: "Intermediate" },
      { id: "sc-8", title: "GDPR Consent Tracker", desc: "Store, update, and audit user consent and deletion logs securely.", difficulty: "Intermediate" },
      { id: "sc-9", title: "Adaptive Cloud MFA Router", desc: "Adaptive login checks, geography alerts, and multi-factor authentication.", difficulty: "Advanced" },
      { id: "sc-10", title: "Steganography Learning Tool", desc: "Embed and recover benign hidden binary messages inside images.", difficulty: "Beginner" },
      { id: "sc-11", title: "Phishing Website Detector", desc: "Analyze URLs and webpage structure to flag malicious domains.", difficulty: "Beginner" },
      { id: "sc-12", title: "Network Intrusion Monitor (NIDS)", desc: "Detect abnormal or malicious package behaviors in raw streams.", difficulty: "Advanced" },
      { id: "sc-13", title: "File Integrity Audit Tool", desc: "Alert when critical system configuration files change unexpectedly.", difficulty: "Beginner" },
      { id: "sc-14", title: "Local Lab Vulnerability Scanner", desc: "Detect common SQL injections and XSS errors in test application scopes.", difficulty: "Beginner" },
      { id: "sc-15", title: "Port Audit & Enumerator", desc: "Scan and report exposed network services on owned hosts.", difficulty: "Beginner" },
      { id: "sc-16", title: "DNS Filtering Resolver", desc: "Intercept DNS queries and block advertisement or malware nodes.", difficulty: "Advanced" },
      { id: "sc-17", title: "Firewall Rule Simulator", desc: "Model packet-filtering decisions based on customizable rule engines.", difficulty: "Beginner" },
      { id: "sc-18", title: "Syslog Log Analyzer", desc: "Aggregate system files and flag suspicious brute-force login patterns.", difficulty: "Intermediate" },
      { id: "sc-19", title: "Database Anomaly Auditor", desc: "Identify abnormal query patterns, injection tries, and bottlenecks.", difficulty: "Intermediate" },
      { id: "sc-20", title: "Cloud VM Intrusion Auditor", desc: "Inspect and log active SSH accesses, failed auths, and root changes.", difficulty: "Intermediate" },
      { id: "sc-21", title: "Data Leak Prevention (DLP)", desc: "Scan and redact sensitive fields (SSN, emails) from being transmitted.", difficulty: "Advanced" },
      { id: "sc-22", title: "Public Cloud Data Auditor", desc: "Verify cloud-hosted file integrity using digital signature blocks.", difficulty: "Advanced" },
      { id: "sc-23", title: "Secure Data Deduplicator", desc: "Reduce duplicate cloud storage via SHA-256 fingerprint matching.", difficulty: "Intermediate" },
      { id: "sc-24", title: "CAPTCHA Engine & Verifier", desc: "Deconstruct human challenges with accessible rendering options.", difficulty: "Beginner" },
      { id: "sc-25", title: "Malware Analysis Sandbox", desc: "Isolated environment to safely detonate and study authorized samples.", difficulty: "Advanced" },
      { id: "sc-26", title: "DDoS Resilience Lab", desc: "Controlled load testing script against local test nodes.", difficulty: "Intermediate" },
      { id: "sc-27", title: "Wi-Fi Traffic Analysis Lab", desc: "Capture and analyze wireless frame logs on authorized networks.", difficulty: "Intermediate" },
      { id: "sc-28", title: "VPN Learning Client", desc: "Tunnel encryption prototype for private local routing tests.", difficulty: "Advanced" },
      { id: "sc-29", title: "Blockchain Voting Audit", desc: "Tamper-evident distributed audit ledger with privacy gates.", difficulty: "Advanced" }
    ]
  },
  {
    id: "mobile",
    name: "Mobile App Development",
    description: "Compact Android/iOS applications featuring geolocation tracking, loyalty QR codes, budget management, and AR components.",
    icon: "Activity",
    ideas: [
      { id: "mb-1", title: "Smart Campus Navigation", desc: "University map layout, campus buildings list, accessibility paths, and routing.", difficulty: "Intermediate" },
      { id: "mb-2", title: "QR Attendance Tracker", desc: "Scan dynamic rotating session QR codes and synchronize student grids.", difficulty: "Intermediate" },
      { id: "mb-3", title: "Expense Splitter App", desc: "Group cost tracking, balances calculations, easy settlements, and reminders.", difficulty: "Beginner" },
      { id: "mb-4", title: "Local Tour Guide Guide", desc: "Geolocation-triggered audio playbacks and historical checkpoint popups.", difficulty: "Intermediate" },
      { id: "mb-5", title: "Carpooling Hub", desc: "Match commuters by common routes, times, and available seating grids.", difficulty: "Advanced" },
      { id: "mb-6", title: "Personal Safety SOS App", desc: "One-tap emergency alert that shares active GPS coordinates with trusted group.", difficulty: "Beginner" },
      { id: "mb-7", title: "Digital Business Card", desc: "NFC/QR scanner to exchange standard contact profiles instantly.", difficulty: "Beginner" },
      { id: "mb-8", title: "Local Weather Forecast", desc: "Active atmospheric stats, alerts, and 7-day outlook using Weather API.", difficulty: "Beginner" },
      { id: "mb-9", title: "Grocery Inventory Tracker", desc: "Pantry checklist, barcode scanning, expire logs, and smart cart generators.", difficulty: "Beginner" },
      { id: "mb-10", title: "Location-Based Offer App", desc: "Geofenced local deals and active merchant pushes with user consent.", difficulty: "Intermediate" },
      { id: "mb-11", title: "QR Loyalty Cards", desc: "Loyalty point scanner for local merchants and client check-in rewards.", difficulty: "Intermediate" },
      { id: "mb-12", title: "Voice-Activated Shopping", desc: "Interactive cart tracking that responds to verbal shopping commands.", difficulty: "Advanced" },
      { id: "mb-13", title: "Personal Budget Tracker", desc: "Record expenses, review category metrics, and set monthly limits.", difficulty: "Beginner" },
      { id: "mb-14", title: "AR Product Viewer", desc: "Preview furniture, frames, or clothing items in 3D camera space.", difficulty: "Advanced" }
    ]
  },
  {
    id: "iot",
    name: "IoT & Edge Computing",
    description: "Microcontroller integrations (ESP32/Arduino), environmental sensor dashboards, automation locks, and signal analysis.",
    icon: "Code",
    ideas: [
      { id: "iot-1", title: "Smart Home Automation", desc: "Control home lights, fans, and appliances via ESP32, MQTT, and a React app.", difficulty: "Intermediate" },
      { id: "iot-2", title: "Smart Door Lock System", desc: "Bluetooth-enabled encrypted unlock codes or biometric lock controller.", difficulty: "Advanced" },
      { id: "iot-3", title: "Automated Plant Irrigation", desc: "Water soil based on active humidity readings and weather metrics.", difficulty: "Beginner" },
      { id: "iot-4", title: "Pet Feeder Monitor", desc: "Schedule dispenser feeds and monitor animal feeding logs remotely.", difficulty: "Intermediate" },
      { id: "iot-5", title: "Smart Dustbin Leveler", desc: "Ultrasonic sensor logging fill percentage on a city dashboard.", difficulty: "Beginner" },
      { id: "iot-6", title: "Baby Monitoring System", desc: "Alert guardians when noise, heat, or movement spikes occur.", difficulty: "Intermediate" },
      { id: "iot-7", title: "Gesture-Controlled Slides", desc: "Computer vision hand-gesture monitor to cycle slide templates.", difficulty: "Intermediate" },
      { id: "iot-8", title: "Smart Agri & Irrigation", desc: "Multipoint soil analysis, weather-aware water routing, and valves control.", difficulty: "Advanced" },
      { id: "iot-9", title: "Greenhouse Climate Control", desc: "Automate misting and fans based on multi-variable target zones.", difficulty: "Intermediate" },
      { id: "iot-10", title: "Air Quality Tracker", desc: "Log CO, CO2, and particulate stats to a public Grafana layout.", difficulty: "Beginner" },
      { id: "iot-11", title: "Water Quality Testing station", desc: "Record pH, temperature, and turbidity from local water systems.", difficulty: "Beginner" },
      { id: "iot-12", title: "Weather Station Node", desc: "Solar-powered sensor array broadcasting metrics to cloud databases.", difficulty: "Beginner" },
      { id: "iot-13", title: "Flood Warning Network", desc: "Ultrasonic river height monitors notifying emergency networks.", difficulty: "Advanced" },
      { id: "iot-14", title: "Wildfire Monitoring Node", desc: "Combine heat, gas, and smoke detectors into low-power field sensors.", difficulty: "Advanced" },
      { id: "iot-15", title: "IoT Health Monitor", desc: "Heart-rate, O2, and temperature readings pushed to doctor dashboard.", difficulty: "Intermediate" },
      { id: "iot-16", title: "ECG Signal Monitor", desc: "Stream, capture, and filter active cardiovascular signals on screen.", difficulty: "Advanced" },
      { id: "iot-17", title: "Fire Detection Alarm", desc: "Log heat sensors and initiate smart SMS/email alarm procedures.", difficulty: "Beginner" },
      { id: "iot-18", title: "Personal Asset GPS Tracker", desc: "Mobile cellular track package coordinates and velocity logs.", difficulty: "Intermediate" },
      { id: "iot-19", title: "Automated Toll Collection", desc: "RFID toll gateway with automated wallet balance subtraction.", difficulty: "Intermediate" },
      { id: "iot-20", title: "Smart Parking Matrix", desc: "Identify vacant bays and coordinate driver arrivals via local nodes.", difficulty: "Beginner" },
      { id: "iot-21", title: "Obstacle-Avoiding Robot Car", desc: "Autonomous vehicle dodging walls with ultrasonic sensors.", difficulty: "Beginner" },
      { id: "iot-22", title: "Smart Energy Meter", desc: "Appliance-level consumption auditing and leak alert triggers.", difficulty: "Intermediate" },
      { id: "iot-23", title: "Smart Shopping Cart", desc: "RFID checkout basket calculating bill totals instantly on-cart.", difficulty: "Intermediate" },
      { id: "iot-24", title: "Remote Appliance Controller", desc: "Control power states across local equipment using MQTT brokers.", difficulty: "Beginner" },
      { id: "iot-25", title: "Robotic Multi-Motion Console", desc: "Orchestrate servo angles and arms from a centralized map GUI.", difficulty: "Advanced" },
      { id: "iot-26", title: "Offline Location Mesh Tracker", desc: "Coordinate asset grids in deep zones utilizing LoRa mesh networks.", difficulty: "Advanced" }
    ]
  },
  {
    id: "cloud_devops",
    name: "Cloud & DevOps Automation",
    description: "Serverless web pipelines, containerization architectures (Docker/K8s), infrastructure templates, and Grafana matrices.",
    icon: "Cloud",
    ideas: [
      { id: "cd-1", title: "Scalable Storefront Host", desc: "Deploy e-commerce apps with auto-scaling compute and CDN caches.", difficulty: "Intermediate" },
      { id: "cd-2", title: "Personal Cloud VM Storage", desc: "Private file system with folder structures hosted on isolated virtual machine.", difficulty: "Beginner" },
      { id: "cd-3", title: "Serverless URL Shortener", desc: "Serverless function routes returning short links with analytics logging.", difficulty: "Beginner" },
      { id: "cd-4", title: "Static Portfolio with CDN", desc: "Deploy fast client-side applications via cloud buckets and edge nodes.", difficulty: "Beginner" },
      { id: "cd-5", title: "Multi-Tenant SaaS Boilerplate", desc: "VPC tenant separation, custom subdomains, role access gates, and configs.", difficulty: "Advanced" },
      { id: "cd-6", title: "Real-Time Video Compiler", desc: "Ingest client recordings and convert files inside cloud worker pipelines.", difficulty: "Advanced" },
      { id: "cd-7", title: "Cloud Issue Tracker", desc: "Log development errors, track task sprints, and coordinate logs.", difficulty: "Intermediate" },
      { id: "cd-8", title: "Automated ETL Pipeline", desc: "Script extracting, cleaning, and transforming logs into structured database.", difficulty: "Intermediate" },
      { id: "cd-9", title: "Streaming Sentiment Pipeline", desc: "Analyze live API text streams using natural language web models.", difficulty: "Advanced" },
      { id: "cd-10", title: "IoT Event Ingest Stream", desc: "Aggregate high-frequency sensor ticks into cloud streaming queues.", difficulty: "Intermediate" },
      { id: "cd-11", title: "Deployed Model Monitor", desc: "Track latency, input size, predictions accuracy, and hardware logs.", difficulty: "Intermediate" },
      { id: "cd-12", title: "Dockerized ML API", desc: "Wrap trained weights in a fast Docker image serving a REST endpoint.", difficulty: "Beginner" },
      { id: "cd-13", title: "Continuous ML CI/CD Pipeline", desc: "Auto-train, validate, and register models on new git inputs.", difficulty: "Advanced" },
      { id: "cd-14", title: "Host Monitor & Failure Predictor", desc: "Audit server CPU, RAM, and logs to predict potential node downs.", difficulty: "Intermediate" },
      { id: "cd-15", title: "Dockerized K8s Microservices", desc: "Separate front, back, and DB services into Kubernetes pods.", difficulty: "Advanced" },
      { id: "cd-16", title: "CI/CD Deployment Actions", desc: "GitHub action scripts auditing syntax, running tests, and compiling.", difficulty: "Beginner" },
      { id: "cd-17", title: "Infrastructure as Code (IaC)", desc: "Provision complete multi-stage test environments using declarative configs.", difficulty: "Intermediate" },
      { id: "cd-18", title: "Auto-Scaling Server Matrix", desc: "Trigger server replicas based on API traffic thresholds.", difficulty: "Advanced" },
      { id: "cd-19", title: "Load-Balanced Server Pool", desc: "Distribute user requests evenly across multiple backend containers.", difficulty: "Intermediate" },
      { id: "cd-20", title: "Multi-Cloud Grafana Hub", desc: "Aggregate infrastructure metrics across multiple providers into one panel.", difficulty: "Intermediate" },
      { id: "cd-21", title: "Database Cloud Migration System", desc: "Replicate SQL datasets to cloud managed clusters with zero downtime.", difficulty: "Advanced" },
      { id: "cd-22", title: "Resource Allocator Engine", desc: "Dynamically assign compute capacity based on scheduled workflows.", difficulty: "Advanced" },
      { id: "cd-23", title: "Prometheus Monitoring Setup", desc: "Log application metrics and alert developers of high error counts.", difficulty: "Beginner" },
      { id: "cd-24", title: "Container-as-a-Service Portal", desc: "Private dashboard allowing users to launch isolated docker containers.", difficulty: "Advanced" },
      { id: "cd-25", title: "CI/CD Script Generator", desc: "Generate target yaml pipelines based on scanned repository folders.", difficulty: "Intermediate" },
      { id: "cd-26", title: "Dynamic Load Balancer", desc: "Route API inputs dynamically based on node latency measurements.", difficulty: "Advanced" }
    ]
  },
  {
    id: "martech",
    name: "MarTech & Analytics",
    description: "Sales funnels visualizers, lead scoring predictors, SEO scanners, URL attribution logs, and drip campaigns.",
    icon: "TrendingUp",
    ideas: [
      { id: "mt-1", title: "AI Sales Funnel Analyzer", desc: "Visualize the marketing funnel steps and predict drop-off percentages.", difficulty: "Intermediate" },
      { id: "mt-2", title: "Predictive Lead Scorer", desc: "Rank prospective client accounts based on their interaction histories.", difficulty: "Intermediate" },
      { id: "mt-3", title: "Customer Segmenter Hub", desc: "Cluster clients into cohorts using demographic and behavioral data.", difficulty: "Beginner" },
      { id: "mt-4", title: "Churn Prediction Analyzer", desc: "Identify accounts showing signs of cancellation risks.", difficulty: "Intermediate" },
      { id: "mt-5", title: "LTV Projection Calculator", desc: "Calculate expected lifetime values across customer groupings.", difficulty: "Beginner" },
      { id: "mt-6", title: "Voice of Customer Tracker", desc: "Categorize client reviews and feedback items into semantic themes.", difficulty: "Beginner" },
      { id: "mt-7", title: "Brand Sentiment Dashboard", desc: "Measure public sentiment ratings from social or customer reviews.", difficulty: "Beginner" },
      { id: "mt-8", title: "SEO Keyword Opportunity Scanner", desc: "Review domain metadata, check loading speeds, and flag missing tags.", difficulty: "Beginner" },
      { id: "mt-9", title: "SERP Competitor Tracker", desc: "Monitor keyword ranking positions on search engines over time.", difficulty: "Intermediate" },
      { id: "mt-10", title: "Campaign Attribution Modeler", desc: "Evaluate marketing channel efficiencies (first touch, last touch).", difficulty: "Intermediate" },
      { id: "mt-11", title: "URL UTM Attribution Tracker", desc: "Generate URLs with dynamic tracking tags and log click histories.", difficulty: "Beginner" },
      { id: "mt-12", title: "Drip Email Campaign Scheduler", desc: "Trigger scheduled outreach emails based on user registration triggers.", difficulty: "Intermediate" },
      { id: "mt-13", title: "Cart Recovery Automator", desc: "Trigger timely cart recovery reminders based on user preferences.", difficulty: "Intermediate" },
      { id: "mt-14", title: "Whitepaper Download Gate", desc: "Secure contact forms storing user permission and tracking files.", difficulty: "Beginner" }
    ]
  },
  {
    id: "finance",
    name: "Finance & Predictive Analytics",
    description: "Credit risk calculators, loan default modeling, fraud classifiers, dynamic pricing, and historical market analyses.",
    icon: "Sliders",
    ideas: [
      { id: "fn-1", title: "Credit Card Fraud Classifier", desc: "Detect high-risk transactions from numerical activity variables.", difficulty: "Intermediate" },
      { id: "fn-2", title: "Loan Default Predictor", desc: "Evaluate likelihood of default from applicant profiles and history.", difficulty: "Intermediate" },
      { id: "fn-3", title: "Personal Finance Assistant", desc: "Categorize expenditures, check balances, and forecast next budgets.", difficulty: "Beginner" },
      { id: "fn-4", title: "Dynamic Pricing Optimizer", desc: "Optimize inventory prices dynamically from supply and demand.", difficulty: "Advanced" },
      { id: "fn-5", title: "Market Forecasting Experiment", desc: "Analyze historical indexes to outline pricing ranges with clear risk.", difficulty: "Intermediate" },
      { id: "fn-6", title: "Retail Demand Forecaster", desc: "Predict product category stock requirements from seasonality metrics.", difficulty: "Intermediate" },
      { id: "fn-7", title: "Ad Spend Reconciliation", desc: "Match invoice expenditures directly with campaign analytics clicks.", difficulty: "Beginner" },
      { id: "fn-8", title: "Real Estate Value Predictor", desc: "Predict target property values from regional metrics and sizes.", difficulty: "Beginner" },
      { id: "fn-9", title: "Energy Cost Forecaster", desc: "Forecast monthly electrical demands and model saving options.", difficulty: "Intermediate" }
    ]
  }
];

export const TECH_STACKS_DATA: TechStack[] = [
  {
    name: "Full-Stack JavaScript/TypeScript",
    subtitle: "Ideal for modern SaaS applications, marketplaces, and interactive portals.",
    items: [
      "Frontend: React.js, Next.js, or Vite SPA",
      "Backend: Node.js with Express or NestJS",
      "Database: PostgreSQL (relational) or MongoDB (document)",
      "Caching & Queues: Redis, BullMQ",
      "Authentication: OAuth 2.0 / OpenID Connect, JWT session tokens",
      "Real-Time: WebSockets (Socket.IO)",
      "Payments: Razorpay, Stripe Integration",
      "Deployment: Docker containers on Google Cloud Run"
    ]
  },
  {
    name: "Python Web, AI, & Analytics",
    subtitle: "Optimized for machine learning pipelines, deep computer vision, and large data models.",
    items: [
      "Frontend: React.js / Next.js client",
      "Backend: FastAPI or Flask REST microservices",
      "Machine Learning: Scikit-learn, TensorFlow, PyTorch",
      "Data Manipulation: Pandas, NumPy, SQL",
      "Database: PostgreSQL for logs, Pinecone / ChromaDB for Vector Search",
      "Model Hosting: Containerized Docker images",
      "Experiment Tracking: MLflow, Weights & Biases"
    ]
  },
  {
    name: "AI Agents, RAG & LLM Systems",
    subtitle: "For grounded knowledge assistants, workflow automation, and tool-using agents.",
    items: [
      "Models & APIs: Gemini API, OpenAI-compatible endpoints",
      "Orchestration: LangChain, structured JSON schema validation",
      "Retrieval: Embeddings, chunking pipelines, pgvector / ChromaDB",
      "Streaming UX: Server-Sent Events (SSE) with AbortController",
      "Reliability: Timeouts, retries, deterministic offline fallbacks",
      "Safety: Prompt-injection guardrails, rate limits, zero leaked keys"
    ]
  },
  {
    name: "Mobile Ecosystem",
    subtitle: "Optimized for high performance client-side experiences on Android & iOS.",
    items: [
      "Cross-Platform framework: Flutter (Dart) or React Native (JS/TS)",
      "Local Databases: SQLite, Hive, Realm (Offline-first architecture)",
      "Authentication: Firebase Auth or OAuth custom pipelines",
      "Maps & Location Services: Google Maps SDK, Geofencing APIs",
      "Push Notifications: Firebase Cloud Messaging (FCM)"
    ]
  },
  {
    name: "IoT & Embedded Systems",
    subtitle: "Built for sensor mesh networks, automation controllers, and hardware bridges.",
    items: [
      "Hardware Platforms: ESP32, Arduino, Raspberry Pi",
      "Protocols & Brokers: MQTT (Mosquitto), WebSocket, HTTPS REST",
      "Telemetry Ingest: Node-RED, InfluxDB (Time-series data store)",
      "Edge Computing: Lightweight Python/C scripts, MicroPython",
      "Visual UI: React Dashboard with D3.js chart monitors"
    ]
  },
  {
    name: "Cloud & DevOps Architecture",
    subtitle: "Scale-ready configurations for continuous deployment, security gating, and metrics.",
    items: [
      "Container Engines: Docker Engine, Docker Compose",
      "Orchestration: Kubernetes (GKE, EKS)",
      "CI/CD Systems: GitHub Actions, GitLab Pipelines",
      "Infrastructure as Code (IaC): Terraform declarative templates",
      "Monitoring & Alarms: Prometheus server, Grafana visualization boards"
    ]
  }
];

export const SELECTION_MATRIX_DATA = {
  Beginner: [
    "Iris Classification: Learn multivariate datasets and basic classifiers.",
    "SMS Spam Detector: Perfect introduction to Naive Bayes and text preprocessing.",
    "Expense Splitter: Excellent for practice with local state, lists, and sharing math.",
    "Flashcard App: Best for practicing CRUD operations and client-side memory loops.",
    "URL Shortener: Understand client redirects and basic NoSQL/SQL schemas.",
    "Library Manager: Practice role validations (Student vs Librarian) and book indexes.",
    "Local Weather App: Learn asynchronous API fetching, caching, and cards layout."
  ],
  Intermediate: [
    "Job Portal System: Practice resume uploads, advanced searches, and applicant matching.",
    "Restaurant Booking Matrix: Implement dynamic table schedules and seat locks.",
    "Real-Time Chat Engine: Dive into WebSockets, rooms, and stateful connections.",
    "Customer Churn Dashboard: Model regression charts and build interactive tables.",
    "Product Recommendation: Combine collaborative algorithms with custom grid layouts.",
    "QR Attendance: Create rotating QR loops with real-time sync networks.",
    "Smart Parking Matrix: Integrate ultrasonic simulation grids with maps."
  ],
  Advanced: [
    "Multi-Tenant SaaS: Master database tenant isolation, subscriptions, and subdomains.",
    "Real-Time Auction System: Coordinate rapid low-latency bids with lock synchronization.",
    "RAG Customer Assistant: Integrate Gemini models with vector embeddings and database grounding.",
    "Medical Scan Classifier: Work with CNN convolutional layers, X-Ray datasets, and precision matrices.",
    "Sign-Language Translator: Map hand landmarks to letters with real-time webcam feed.",
    "IoT Health Hub: Stream micro-metrics to an encrypted cloud database dashboard.",
    "K8s Microservices: Deploy scalable web architectures with Docker container pools."
  ]
};

export const EVALUATION_CRITERIA_DATA = [
  { metric: "Problem Relevance", percent: "10%", desc: "Direct alignment with user requirements and real-world issues." },
  { metric: "Feature Completeness", percent: "20%", desc: "All core, secondary, and administrative workflows implemented." },
  { metric: "Architecture & Code Quality", percent: "15%", desc: "Structured folders, modular files, type safety, and documentation." },
  { metric: "User Experience (UX)", percent: "10%", desc: "Responsive views, high-contrast typography, and intuitive navigation." },
  { metric: "Security & Privacy", percent: "10%", desc: "Encrypted parameters, input validation, and secure authentication keys." },
  { metric: "Testing & Reliability", percent: "10%", desc: "Comprehensive unit testing, API checks, and failure recovery protocols." },
  { metric: "Data / ML Execution", percent: "10%", desc: "Clean preprocessing, appropriate model choice, and metrics scoring." },
  { metric: "Deployment & DevOps", percent: "5%", desc: "Multi-stage Dockerfiles, automation actions, and live hosting links." },
  { metric: "Documentation & Demos", percent: "10%", desc: "Concise README instructions, architecture diagrams, and clean demo guides." }
];

export const SPEC_TEMPLATE_MARKDOWN = `### Project Title
[Descriptive, high-fidelity engineering title]

### Problem Statement
[A clear definition of the user problem, current limitations, and target impacts]

### Core Target Users
1. **[Primary User]** — [Key actions & needs]
2. **[Secondary User]** — [Key actions & requirements]

### Key Engineering Objectives
- **Objective 1:** Implement [critical capability]
- **Objective 2:** Design a secure, scalable [component]
- **Objective 3:** Achieve [measurable reliability/speed target]

### Core Features & Modules
1. **Authentication & Access Gate:** Role-based controls.
2. **Primary Domain Engine:** [The central transactional/AI workflow]
3. **Analytics Dashboard:** Real-time metrics visualization.
4. **Task Scheduler/Reminders:** Dynamic automation.

### Suggested Architecture Blueprint
\`\`\`
[React Applet client] -> [Express API Gateway] -> [Redis Event Queue] -> [Task Processor] -> [Database Cluster]
\`\`\`

### Schema and Key Entities
- **User Record:** \`id\`, \`email\`, \`passwordHash\`, \`role\`, \`createdAt\`
- **Core Domain Entity:** \`id\`, \`userId\`, \`status\`, \`payload\`, \`updatedAt\`
- **Audit Logs:** \`id\`, \`action\`, \`sourceIp\`, \`timestamp\`

### Security, Compliance, & Privacy
- **AES-256 Envelope encryption** on storage at-rest.
- **Strict JWT verification** with secure cookie structures.
- **Sanitized parameters** preventing SQL and XSS vectors.
`;
