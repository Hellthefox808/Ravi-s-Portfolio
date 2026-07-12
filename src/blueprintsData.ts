import { Project } from "./types";

export const BLUEPRINT_PROJECTS: Project[] = [
  // ==========================================
  // 1. FULL-STACK & WEB SYSTEMS (20 Projects)
  // ==========================================
  {
    id: "bp-1",
    title: "E-Commerce Platform",
    category: "Full-Stack & Web Systems",
    description: "Build a complete shopping site with product catalogs, shopping carts, and Razorpay/Stripe API integrations.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Stripe API", "Razorpay SDK"],
    architecture: "React SPA -> Express Route Proxy -> Stripe/Razorpay Gating -> MongoDB Atlas",
    challenges: "Synchronizing high-frequency cart transactions while maintaining precise webhook verification protocols for payment completions.",
    modules: ["Dynamic Inventory Grid", "Secure Gateway Tokenizer", "Order Ledger Registry", "Transactional Webhook Handler"],
    githubUrl: "https://github.com/Hellthefox808/e-commerce-stripe-razorpay"
  },
  {
    id: "bp-2",
    title: "Real-Time Chat Application",
    category: "Full-Stack & Web Systems",
    description: "Use WebSocket/Socket.io for secure, multi-user group and private messaging with chat history.",
    techStack: ["React.js", "Node.js", "Socket.io", "Express.js", "Redis", "MongoDB"],
    architecture: "Web Client -> Socket.io Adapter -> Redis Pub/Sub Message Broker -> MongoDB Chat Log",
    challenges: "Preventing packet loss and tracking delivery ack signals under low-bandwidth networks.",
    modules: ["Event-Driven Gateway", "Redis Pub/Sub Channel Distributor", "Private Encrypted Tunneling", "Message History Cache Service"],
    githubUrl: "https://github.com/Hellthefox808/realtime-socket-chat"
  },
  {
    id: "bp-3",
    title: "Job Portal System",
    category: "Full-Stack & Web Systems",
    description: "A marketplace where employers post jobs and applicants build profiles and apply.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth", "Multer"],
    architecture: "Applicant Dashboard -> JWT Authorization -> Application Dispatcher -> Mongo GridFS Database",
    challenges: "Restricting multi-role resource access policies while managing heavy automated resume attachments.",
    modules: ["Employer Job Creator", "Interactive Applicant Builder", "Multi-Role ACL Gateway", "Application Attachment Ingester"],
    githubUrl: "https://github.com/Hellthefox808/job-portal-marketplace"
  },
  {
    id: "bp-4",
    title: "Smart Healthcare System",
    category: "Full-Stack & Web Systems",
    description: "Online appointment booking, patient health records management, and doctor schedules.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "Twilio API"],
    architecture: "Patient UI -> Calendar Engine Broker -> AES-256 Record Encrypter -> MongoDB Database",
    challenges: "Handling HIPAA compliance for digital records and scheduling conflicts across fluctuating timezone arrays.",
    modules: ["Atomic Calendar Matrix", "Encrypted Patient Ledger", "Notification Trigger Broker", "Tele-health Socket Sync"],
    githubUrl: "https://github.com/Hellthefox808/healthcare-booking-system"
  },
  {
    id: "bp-5",
    title: "Restaurant Reservation System",
    category: "Full-Stack & Web Systems",
    description: "An interactive floor/table booking app for users to reserve seats and pre-order food.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "Tailwind CSS"],
    architecture: "Interactive Visual Floor Map -> Socket.io State Tracker -> Pre-order Checkout Pipeline -> MongoDB",
    challenges: "Rendering precise concurrent table updates on the canvas grid during peak operation hours.",
    modules: ["Visual Floor Grid Canvas", "Real-Time Table Occupancy Hook", "Pre-order Kitchen Broker", "Atomic Seat Allocation Pipeline"],
    githubUrl: "https://github.com/Hellthefox808/restaurant-table-booking"
  },
  {
    id: "bp-6",
    title: "Hotel Management System",
    category: "Full-Stack & Web Systems",
    description: "Manage room bookings, billing, and customer check-in/check-out.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "PDFKit", "Cron Tasks"],
    architecture: "Frontdesk Interface -> Room Allocation Router -> Automatic Billing Engine -> Mongo Ledger",
    challenges: "Drafting robust invoice compilation workers that scale under simultaneous check-out stress spikes.",
    modules: ["Room Catalog Gating", "Billing & Invoice Compiler", "Live Frontdesk Visualizer", "Auto-clean Cron Broker"],
    githubUrl: "https://github.com/Hellthefox808/hotel-management-system"
  },
  {
    id: "bp-7",
    title: "Online Auction System",
    category: "Full-Stack & Web Systems",
    description: "Real-time bidding engine where users place bids on digital or physical goods.",
    techStack: ["React.js", "Node.js", "Express.js", "Socket.io", "Redis", "MongoDB"],
    architecture: "Bidding Client Console -> Redis Fast Store -> WebSockets Dispatcher -> MongoDB Ledger",
    challenges: "Mitigating late-arriving network bids and guaranteeing absolute ordering in millisecond increments.",
    modules: ["Ultra-Low Latency WebSocket Hub", "Atomic Bid Transaction Gating", "Active Countdown Chronometer", "Auction Completion Trigger"],
    githubUrl: "https://github.com/Hellthefox808/realtime-auction-bidding"
  },
  {
    id: "bp-8",
    title: "Real Estate Listing App",
    category: "Full-Stack & Web Systems",
    description: "Interactive map-integrated property finder with agent-buyer messaging.",
    techStack: ["React.js", "Google Maps API", "Node.js", "Express.js", "MongoDB"],
    architecture: "Map Locator -> Spatial Lookup Router -> Chat Coordinator Hub -> MongoDB",
    challenges: "Calculating fast geographical radius boundary circles on large sets of listing coordinates.",
    modules: ["Google Maps Core Integration", "Spatial Listing Gating", "Agent-Buyer Chat Channel", "Media Upload S3 Optimizer"],
    githubUrl: "https://github.com/Hellthefox808/real-estate-map-finder"
  },
  {
    id: "bp-9",
    title: "Event Management & Ticketing",
    category: "Full-Stack & Web Systems",
    description: "Create and manage events, book tickets, and issue QR-coded passes.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "QRCode Generator", "Nodemailer"],
    architecture: "Event Showcase -> Stripe Gateway -> QR Generator Pipe -> Email Dispatch Engine -> MongoDB",
    challenges: "Safeguarding tickets against scanning duplicate attempts under poor offline gate scanner status.",
    modules: ["Interactive Seat Compiler", "Dynamic QR Ticket Architect", "Nodemailer Automated Invoice", "Scanner API Security Gate"],
    githubUrl: "https://github.com/Hellthefox808/event-ticketing-qr"
  },
  {
    id: "bp-10",
    title: "Blood Donation Network",
    category: "Full-Stack & Web Systems",
    description: "A database connecting local donors with hospitals in real-time.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Twilio SMS", "Geolib"],
    architecture: "Request Portal -> Distance Radial Filter -> Twilio Alert Dispatch -> MongoDB Cluster",
    challenges: "Filtering distance maps with high precision to alert active donors within tight radius fields.",
    modules: ["Donor Registry Vault", "Geolib Radial Coordinator", "SMS Broadcast Router", "Hospital Emergency Desk"],
    githubUrl: "https://github.com/Hellthefox808/blood-donation-network"
  },
  {
    id: "bp-11",
    title: "Social Media Network",
    category: "Full-Stack & Web Systems",
    description: "A niche community site with posts, likes, comments, and direct messaging.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Zustand", "Cloudinary"],
    architecture: "Dynamic Post Feed -> Interceptor Auth -> Mongo Document Graph -> WS Message Link",
    challenges: "Optimizing nested comment threads and fast lookup times for user-driven relation states.",
    modules: ["Post & Media Canvas", "Recursive Comments Engine", "WebSocket Message Pipeline", "Activity Feed Aggregator"],
    githubUrl: "https://github.com/Hellthefox808/social-media-network"
  },
  {
    id: "bp-12",
    title: "Travel Agency Planner",
    category: "Full-Stack & Web Systems",
    description: "Build itineraries, book packages, and review destinations.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Google Places API"],
    architecture: "Itinerary Builder -> Google Places Auto-complete -> Day Route Aggregator -> MongoDB",
    challenges: "Representing flexible trip timelines so that modifications flow dynamically to all other travel blocks.",
    modules: ["Visual Timeline Creator", "Places SDK Autocompleter", "Expense Sharing Calculator", "Destination Review Matrix"],
    githubUrl: "https://github.com/Hellthefox808/travel-agency-planner"
  },
  {
    id: "bp-13",
    title: "Online Library Management",
    category: "Full-Stack & Web Systems",
    description: "Digitally issue and return books, track late fees, and manage digital memberships.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Cron Services"],
    architecture: "Book Ledger Interface -> Rental Status Router -> Late-Fee Billing Controller -> Mongo Storage",
    challenges: "Automating late-fee calculations and dispatching reminder hooks exactly on expiry triggers.",
    modules: ["Book Directory Index", "Membership Gating System", "Late-Fee Chron Engine", "Digital E-Book Server"],
    githubUrl: "https://github.com/Hellthefox808/library-management-system"
  },
  {
    id: "bp-14",
    title: "College/Campus News Portal",
    category: "Full-Stack & Web Systems",
    description: "A student-driven platform for campus events, articles, and notices.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Rich Text Editor"],
    architecture: "Notice Board Canvas -> Student Moderator Guard -> Category Router -> MongoDB Log",
    challenges: "Structuring customizable content moderation permissions for student and teacher roles.",
    modules: ["Interactive Rich Text Board", "Content Moderation Interface", "Urgent Notice Alert Banner", "Student Club Hub"],
    githubUrl: "https://github.com/Hellthefox808/college-campus-portal"
  },
  {
    id: "bp-15",
    title: "Freelancer Marketplace",
    category: "Full-Stack & Web Systems",
    description: "A hub for clients to post gigs and freelancers to bid and collaborate.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Stripe Escrow"],
    architecture: "Client Gig Board -> Proposal Pipeline Router -> Stripe Escrow Gating -> MongoDB Storage",
    challenges: "Coordinating multi-state contracts securely while locking funds inside third-party escrow API nodes.",
    modules: ["Gig Catalog Explorer", "Proposal Submission Matrix", "Stripe Escrow Gating Module", "Milestone Progress Board"],
    githubUrl: "https://github.com/Hellthefox808/freelancer-escrow-hub"
  },
  {
    id: "bp-16",
    title: "Music Streaming Web App",
    category: "Full-Stack & Web Systems",
    description: "A clean UI to play, pause, queue tracks, and create custom playlists.",
    techStack: ["React.js", "Howler.js", "Node.js", "Express.js", "MongoDB"],
    architecture: "Track Showcase UI -> Howler Audio Engine -> Stream Proxy Route -> Mongo GridFS Server",
    challenges: "Ensuring buffer-free audio packet progression while syncing real-time track durations to responsive UI progress sliders.",
    modules: ["Aesthetic Player Deck", "Dynamic Queue Manager", "Playlist Constructor Panel", "Stream Proxy Node"],
    githubUrl: "https://github.com/Hellthefox808/music-howler-streaming"
  },
  {
    id: "bp-17",
    title: "Anonymous Confession Box",
    category: "Full-Stack & Web Systems",
    description: "A moderated platform for employees or students to share feedback securely.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Bcrypt", "HateSpeech API"],
    architecture: "Confession form -> NLP Toxicity Screening -> Cryptographic Decoupler -> Mongo Store",
    challenges: "Guaranteeing complete anonymity of submissions while scrubbing toxic metadata and preventing bot spammers.",
    modules: ["Scrubbed Form Console", "NLP Toxicity screening Engine", "Admin Review Board", "CAPTCHA Filtering Node"],
    githubUrl: "https://github.com/Hellthefox808/anonymous-confession-box"
  },
  {
    id: "bp-18",
    title: "Online Quiz & Exam Platform",
    category: "Full-Stack & Web Systems",
    description: "Create custom tests, track time limits, and auto-generate results.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io"],
    architecture: "Quiz Terminal -> Session Socket Timer -> Automated Marking Route -> MongoDB Ledger",
    challenges: "Locking the browser viewport and preventing tab escapes during synchronous online exams.",
    modules: ["Exam Terminal Engine", "Server-authoritative Socket Timer", "Dynamic Form Builder", "Performance Statistics Panel"],
    githubUrl: "https://github.com/Hellthefox808/online-exam-platform"
  },
  {
    id: "bp-19",
    title: "Virtual Whiteboard",
    category: "Full-Stack & Web Systems",
    description: "A collaborative, real-time drawing and brainstorming web app.",
    techStack: ["React.js", "Canvas API", "Socket.io", "Node.js", "Express.js", "MongoDB"],
    architecture: "HTML5 Canvas -> Socket.io Streamer -> Room State Sync Hub -> MongoDB",
    challenges: "Coordinating simultaneous vector paths and maintaining uniform drawing states across high-frequency packet rates.",
    modules: ["Canvas Board Engine", "High-frequency Socket Coordinator", "History State Undo/Redo Engine", "Board Snapshot Exporter"],
    githubUrl: "https://github.com/Hellthefox808/collaborative-whiteboard"
  },
  {
    id: "bp-20",
    title: "Fitness Tracking Hub",
    category: "Full-Stack & Web Systems",
    description: "Log daily food intake, map running routes, and track weight loss goals.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Chart.js"],
    architecture: "Logger Portal -> Daily Intake Aggregator -> Health Progress Chart -> MongoDB",
    challenges: "Mapping historical intake curves against varying metric standards seamlessly.",
    modules: ["Intake Entry Desk", "Chart.js Progress Deck", "Goal Calibration Matrix", "Food Dictionary Index"],
    githubUrl: "https://github.com/Hellthefox808/fitness-tracking-hub"
  },

  // ==========================================
  // 2. ARTIFICIAL INTELLIGENCE & ML (20 Projects)
  // ==========================================
  {
    id: "bp-21",
    title: "AI Customer Service Chatbot",
    category: "Artificial Intelligence & ML",
    description: "Build an LLM or NLP-driven conversational bot to answer FAQs.",
    techStack: ["React.js", "Gemini API", "Node.js", "Express.js", "ChromaDB"],
    architecture: "Chatbot GUI -> Express Backend -> Vector Embeddings Query -> Gemini API Proxy -> Response",
    challenges: "Handling RAG context retrieval pipelines to fetch precise system guidelines and prevent model hallucinations.",
    modules: ["Interactive Chat Interface", "Semantic Chunking Loader", "ChromaDB Embedding Matcher", "Gemini Context Streamer"],
    githubUrl: "https://github.com/Hellthefox808/ai-customer-service-bot"
  },
  {
    id: "bp-22",
    title: "Automated Resume Screening",
    category: "Artificial Intelligence & ML",
    description: "Train an ML model to parse resumes and rank candidates based on job descriptions.",
    techStack: ["Python", "Scikit-Learn", "NLTK", "Flask", "Pandas"],
    architecture: "Resume Ingester -> TF-IDF Vectorizer -> Cosine Similarity Matrix -> Flask API -> Client",
    challenges: "Normalizing messy PDF content blocks containing divergent tabular layouts into structured data formats.",
    modules: ["PDF Text Parsing Utility", "TF-IDF Matrix Vectorizer", "Cosine Similarity Ranking Engine", "Job Score Reporter Console"],
    githubUrl: "https://github.com/Hellthefox808/automated-resume-screener"
  },
  {
    id: "bp-23",
    title: "Retail Sales Forecasting",
    category: "Artificial Intelligence & ML",
    description: "Predict future product demand using Time Series algorithms like LSTM or Prophet.",
    techStack: ["Python", "TensorFlow", "Prophet", "Pandas", "Matplotlib"],
    architecture: "CSV Ledger -> Data Preprocessor -> LSTM Recurrent Neural Net -> Forecast Pipe -> Plotter",
    challenges: "Extracting complex holiday offsets and seasonal shifts without skewing long-term base metrics.",
    modules: ["Historical Outlier Cleaner", "LSTM Deep Learning Engine", "Prophet Seasonality Analyser", "Inventory Demand Visualizer"],
    githubUrl: "https://github.com/Hellthefox808/retail-sales-forecasting"
  },
  {
    id: "bp-24",
    title: "Fake News Detector",
    category: "Artificial Intelligence & ML",
    description: "Analyze text and metadata to classify news articles as credible or fake.",
    techStack: ["Python", "Scikit-Learn", "NLTK", "Flask", "React.js"],
    architecture: "Text Input -> CountVectorizer -> Multinomial Naive Bayes Classifier -> Flask Score -> UI Display",
    challenges: "Differentiating sophisticated satirical articles from outright malicious clickbait headlines.",
    modules: ["Headline Sentiment Analyser", "Naive Bayes Classifier Core", "Stopword Filtering Pipeline", "Credibility Grade Gauge"],
    githubUrl: "https://github.com/Hellthefox808/fake-news-detector"
  },
  {
    id: "bp-25",
    title: "AI Music Generator",
    category: "Artificial Intelligence & ML",
    description: "Generate short melodies or chord progressions using neural networks.",
    techStack: ["Python", "TensorFlow", "Magenta", "MidiUtil", "Flask"],
    architecture: "Seed Chords -> LSTM Melody Recurrent Net -> MIDI compiler -> Web Audio Synth Player",
    challenges: "Ensuring generative melodies stay within consistent music theory key constraints.",
    modules: ["Seed Chord Picker", "Magenta Melody RNN Pipeline", "MIDI-to-Audio Synthesizer Engine", "Melodic File Exporter"],
    githubUrl: "https://github.com/Hellthefox808/ai-music-generator"
  },
  {
    id: "bp-26",
    title: "Autonomous Driving Simulation",
    category: "Artificial Intelligence & ML",
    description: "Reinforcement learning simulation where an AI navigates a virtual vehicle on a track.",
    techStack: ["Python", "Pygame", "PyTorch", "NumPy"],
    architecture: "Pygame 2D Track -> Raycast Sensor Rig -> Deep Q-Network (DQN) -> Reward Engine -> Action Mapper",
    challenges: "Structuring dynamic reward functions to prevent vehicle loops or hyper-conservative stop behaviors.",
    modules: ["2D Physics Raycast Track", "DQN Policy Gradient Network", "Reward-State Calibration Loop", "Telemetry Chart Dash"],
    githubUrl: "https://github.com/Hellthefox808/autonomous-driving-dqn"
  },
  {
    id: "bp-27",
    title: "Medical Diagnosis System",
    category: "Artificial Intelligence & ML",
    description: "Use machine learning on clinical data to predict diseases like diabetes or heart conditions.",
    techStack: ["Python", "Scikit-Learn", "Pandas", "Streamlit"],
    architecture: "Patient Metrics Form -> Random Forest Classifier -> Feature Importance Mapping -> Streamlit App",
    challenges: "Limiting false negatives to guarantee high medical safety thresholds without causing patient panic.",
    modules: ["Patient Metric Ingester", "Random Forest Classifier core", "SHAP Feature Interpreter", "Diagnostic Probability Gauge"],
    githubUrl: "https://github.com/Hellthefox808/medical-diagnosis-ml"
  },
  {
    id: "bp-28",
    title: "Plant Disease Identification",
    category: "Artificial Intelligence & ML",
    description: "Detect crop diseases from leaf images using Convolutional Neural Networks (CNNs).",
    techStack: ["Python", "PyTorch", "Torchvision", "FastAPI", "React.js"],
    architecture: "Camera Image Capture -> FastAPI Router -> ResNet-50 Classifier Model -> Diagnostic Display",
    challenges: "Distinguishing minor lighting anomalies from actual leaf necrosis indicators on mobile cameras.",
    modules: ["Image Rescale Preprocessor", "ResNet-50 Disease Network", "Confidence Heatmap Plotter", "Remediation Guide Database"],
    githubUrl: "https://github.com/Hellthefox808/plant-disease-cnn"
  },
  {
    id: "bp-29",
    title: "Traffic Congestion Predictor",
    category: "Artificial Intelligence & ML",
    description: "Analyze historical traffic data to suggest optimal routing using regression models.",
    techStack: ["Python", "XGBoost", "Pandas", "FastAPI", "Leaflet.js"],
    architecture: "Sensor Node CSV -> XGBoost Regressor -> GPS Routing Weight Calculator -> Map UI",
    challenges: "Processing multi-sensor streaming arrays to update speed metrics across city routes instantly.",
    modules: ["Congestion Data Streamer", "XGBoost Regressor Pipeline", "Dijkstra Speed Weight Mapper", "Leaflet Route Plotter"],
    githubUrl: "https://github.com/Hellthefox808/traffic-congestion-predictor"
  },
  {
    id: "bp-30",
    title: "Multilingual Voice Translator",
    category: "Artificial Intelligence & ML",
    description: "Process speech-to-text, translate, and synthesize text-to-speech in real time.",
    techStack: ["Python", "Whisper SDK", "DeepL API", "gTTS", "Flask"],
    architecture: "Microphone Audio Ingest -> OpenAI Whisper STT -> DeepL translation -> gTTS voice pipeline",
    challenges: "Reducing pipeline turnaround latency to keep speech-to-speech conversations feeling natural.",
    modules: ["Low-latency Audio Record", "Whisper Speech-to-Text Parse", "DeepL Translation Bridge", "Text-to-Speech Synth Engine"],
    githubUrl: "https://github.com/Hellthefox808/voice-translator-ai"
  },
  {
    id: "bp-31",
    title: "Handwritten Digit Recognizer",
    category: "Artificial Intelligence & ML",
    description: "A deep learning classic for recognizing digits using the MNIST dataset.",
    techStack: ["Python", "TensorFlow", "Keras", "Flask", "React.js"],
    architecture: "React Draw Canvas -> 28x28 Pixel Downsampler -> CNN Softmax Classifier -> Score",
    challenges: "Ensuring proper canvas scale and center formatting matching the standard MNIST template parameters.",
    modules: ["React Sketch Canvas", "Image Downsample Matrix", "Keras CNN Classifier Core", "Classification Bar Chart"],
    githubUrl: "https://github.com/Hellthefox808/mnist-digit-recognizer"
  },
  {
    id: "bp-32",
    title: "Credit Card Fraud Detection",
    category: "Artificial Intelligence & ML",
    description: "Identify anomalous transaction patterns using anomaly detection algorithms.",
    techStack: ["Python", "Scikit-Learn", "Isolation Forest", "Pandas"],
    architecture: "Transaction Stream -> Isolation Forest Engine -> Risk Rating Evaluator -> Alert Queue",
    challenges: "Handling extreme class imbalance (less than 0.1% fraudulent records) in tabular feeds.",
    modules: ["Transaction Entropy Pipeline", "Isolation Forest Engine", "SMOTE Balance Vectorizer", "Fraud Risk Logger Board"],
    githubUrl: "https://github.com/Hellthefox808/fraud-detection-isolation-forest"
  },
  {
    id: "bp-33",
    title: "Movie Recommendation Engine",
    category: "Artificial Intelligence & ML",
    description: "Build a collaborative filtering system similar to Netflix's algorithm.",
    techStack: ["Python", "Surprise Library", "Pandas", "FastAPI"],
    architecture: "User Rating Logs -> Singular Value Decomposition (SVD) -> FastAPI Recommend -> Web App",
    challenges: "Overcoming the cold-start problem when fresh users provide zero previous ranking histories.",
    modules: ["Rating Matrix Transformer", "SVD Collaborative Filter", "Cold-Start Demographics Engine", "FastAPI Query Portal"],
    githubUrl: "https://github.com/Hellthefox808/movie-recommender-svd"
  },
  {
    id: "bp-34",
    title: "Speech Emotion Recognition",
    category: "Artificial Intelligence & ML",
    description: "Analyze the tone of a voice clip to detect underlying emotions (happy, sad, angry).",
    techStack: ["Python", "Librosa", "Scikit-Learn", "MLPClassifier", "FastAPI"],
    architecture: "Audio Upload -> Librosa MFCC Feature Extractor -> MLP Neural Classifier -> Emotion Score",
    challenges: "Filtering out room echo and microphone artifacts from MFCC vector extractions.",
    modules: ["MFCC Audio Feature Extractor", "Multi-Layer Perceptron Classifier", "Noise Gating Pipeline", "Emotion Metrics HUD"],
    githubUrl: "https://github.com/Hellthefox808/speech-emotion-librosa"
  },
  {
    id: "bp-35",
    title: "Smart Attendance via Facial Recognition",
    category: "Artificial Intelligence & ML",
    description: "Automate roll calls by scanning classroom video feeds for student faces.",
    techStack: ["Python", "OpenCV", "Face_Recognition", "MongoDB"],
    architecture: "Camera Feed Ingest -> OpenCV Face Segmenter -> dlib Encoding Match -> MongoDB Attendance",
    challenges: "Tracking multiple student profiles accurately under low-light or angled desk positions.",
    modules: ["Webcam Feed Interface", "dlib Face Encoding Engine", "Attendance Log Dispatcher", "Admin Student Directory"],
    githubUrl: "https://github.com/Hellthefox808/facial-attendance-system"
  },
  {
    id: "bp-36",
    title: "Stock Market Price Predictor",
    category: "Artificial Intelligence & ML",
    description: "Analyze past market trends to forecast future stock closing prices.",
    techStack: ["Python", "TensorFlow", "Pandas", "yfinance"],
    architecture: "Yahoo Finance API -> Trend Array Builder -> LSTM Neural Predictor -> Chart Plotter",
    challenges: "Preventing model over-fitting on highly volatile, noise-dominated daily stock indexes.",
    modules: ["yfinance Index Aggregator", "LSTM Time Series Predictor", "Moving Average Filter", "Accuracy Error Backtester"],
    githubUrl: "https://github.com/Hellthefox808/stock-lstm-predictor"
  },
  {
    id: "bp-37",
    title: "Image Caption Generator",
    category: "Artificial Intelligence & ML",
    description: "Combine computer vision and NLP to automatically describe the contents of an image.",
    techStack: ["Python", "TensorFlow", "VGG16", "LSTM Decoder", "Flask"],
    architecture: "Image Ingest -> VGG16 CNN Feature Vectorizer -> LSTM Language Decoder -> Caption String",
    challenges: "Syncing structural visual context layers with sequential word generator modules.",
    modules: ["VGG16 Feature Vectorizer", "LSTM Headline Language Decoder", "Token Parsing Bridge", "Caption Review GUI"],
    githubUrl: "https://github.com/Hellthefox808/image-caption-vgg16"
  },
  {
    id: "bp-38",
    title: "Customer Churn Prediction",
    category: "Artificial Intelligence & ML",
    description: "Predict which telecom or banking subscribers are likely to cancel their service.",
    techStack: ["Python", "XGBoost", "Pandas", "Scikit-Learn", "FastAPI"],
    architecture: "User Account Record -> XGBoost Binary Classifier -> Risk Metric Router -> UI Console",
    challenges: "Selecting the most representative feature interactions among complex billing transaction logs.",
    modules: ["Billing Logs Prep Pipe", "XGBoost Churn Classifier", "Feature Weights SHAP Plotter", "Action Retention Alert Desk"],
    githubUrl: "https://github.com/Hellthefox808/customer-churn-xgboost"
  },
  {
    id: "bp-39",
    title: "Pothole Detection System",
    category: "Artificial Intelligence & ML",
    description: "Use computer vision on dashcam footage to alert drivers to road hazards.",
    techStack: ["Python", "YOLOv8", "OpenCV", "FastAPI", "React.js"],
    architecture: "Dashcam Video Stream -> OpenCV Frame Decoder -> YOLOv8 Detection model -> GPS Hazard Plotter",
    challenges: "Running high-frame YOLO detections at real-time speeds on low-powered edge devices.",
    modules: ["Video Frame Decoupler", "YOLOv8 Real-time Detector", "Hazard Coordinate Logger", "Driver Warning Overlay"],
    githubUrl: "https://github.com/Hellthefox808/pothole-yolov8-detector"
  },
  {
    id: "bp-40",
    title: "AI Chess/Tic-Tac-Toe Player",
    category: "Artificial Intelligence & ML",
    description: "Program an AI to play board games using the Minimax algorithm.",
    techStack: ["React.js", "TypeScript", "Minimax Algorithm", "Tailwind CSS"],
    architecture: "Board Grid -> MiniMax Evaluation Engine -> Alpha-Beta Pruning Filter -> Move Execution",
    challenges: "Optimizing Minimax recursion steps to run instantly inside the single-threaded client browser environment.",
    modules: ["Interactive Game Board", "Minimax Alpha-Beta Decision Engine", "Board State Valuator", "Move Telemetry Inspector"],
    githubUrl: "https://github.com/Hellthefox808/ai-minimax-games"
  },

  // ==========================================
  // 3. CYBERSECURITY & NETWORKING (20 Projects)
  // ==========================================
  {
    id: "bp-41",
    title: "Blockchain-Based Voting System",
    category: "Cybersecurity & Networking",
    description: "Create a tamper-proof digital voting platform utilizing decentralization.",
    techStack: ["React.js", "Solidity", "Ethers.js", "Hardhat", "Node.js"],
    architecture: "Voter Terminal -> Ethers Wallet -> Solidity Smart Contract -> Ethereum Node Ledger",
    challenges: "Validating user eligibility securely while fully protecting individual voting privacy from ledger trace maps.",
    modules: ["Ballot Smart Contract", "MetaMask Wallet Connector", "Zero-Knowledge Eligibility Gate", "Auditable Vote Ledger"],
    githubUrl: "https://github.com/Hellthefox808/blockchain-voting-solidity"
  },
  {
    id: "bp-42",
    title: "Phishing Website Detector",
    category: "Cybersecurity & Networking",
    description: "Analyze URL structures and webpage text to block malicious phishing domains.",
    techStack: ["Python", "Scikit-Learn", "Pandas", "Flask", "React.js"],
    architecture: "URL Ingester -> URL Keyword parser -> Random Forest URL Assessor -> Block Decision",
    challenges: "Minimizing false positives on obscure but perfectly legitimate short URLs.",
    modules: ["URL Entropy Analyzer", "Random Forest Classifier core", "Whois Domain Registrar Inspector", "Safety Alert Portal"],
    githubUrl: "https://github.com/Hellthefox808/phishing-url-detector"
  },
  {
    id: "bp-43",
    title: "Network Intrusion Detection System",
    category: "Cybersecurity & Networking",
    description: "Train an ML model to spot abnormal packets and defend against DDoS attacks.",
    techStack: ["Python", "Scapy", "Isolation Forest", "Pandas", "InfluxDB"],
    architecture: "Scapy Packet Capture -> Raw Header Entropy Pipe -> Isolation Forest Classifier -> InfluxDB Alert",
    challenges: "Processing high packet counts without dropping socket frames in real-time.",
    modules: ["Scapy Raw Socket Sniffer", "Feature Parser Utility", "Isolation Forest Intrusion Classifier", "InfluxDB Live Traffic Chart"],
    githubUrl: "https://github.com/Hellthefox808/network-ids-detector"
  },
  {
    id: "bp-44",
    title: "Malware Analysis & Sandbox",
    category: "Cybersecurity & Networking",
    description: "Build a contained environment to execute and safely observe suspicious executable files.",
    techStack: ["Docker", "Python", "Volatility", "Yara", "Node.js"],
    architecture: "Malware file -> Isolated Docker Box -> Yara Scanner + Volatility Memory parser -> Analysis Report",
    challenges: "Preventing escape sequences where malware actively checks and breaks sandbox containment structures.",
    modules: ["Isolated Docker Sandbox Node", "Yara Rule Signature Matcher", "Volatility Memory Inspector", "Malware Threat Report builder"],
    githubUrl: "https://github.com/Hellthefox808/malware-sandbox-analyser"
  },
  {
    id: "bp-45",
    title: "Encrypted E-Mail Prototype",
    category: "Cybersecurity & Networking",
    description: "Implement end-to-end encryption to secure sensitive business/personal emails.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Forge (RSA/AES)"],
    architecture: "Email Editor -> Forge RSA-OAEP Public Key Encryption -> Encrypted Mongo Record -> Recipient AES Decrypter",
    challenges: "Designing intuitive local private key exchanges without sending private keys to central web servers.",
    modules: ["Keypair Generator Matrix", "Forge Encryption Engine", "Encrypted Inbox Collector", "Recipient Decryption Tool"],
    githubUrl: "https://github.com/Hellthefox808/encrypted-mail-prototype"
  },
  {
    id: "bp-46",
    title: "Secure Password Manager",
    category: "Cybersecurity & Networking",
    description: "An encrypted vault to store user credentials, requiring only one master password.",
    techStack: ["React.js", "Node.js", "CryptoJS (AES-256)", "Express.js", "MongoDB"],
    architecture: "Vault GUI -> Master Key PBKDF2 derivative -> AES-256 Local Encryption -> MongoDB Ledger",
    challenges: "Protecting against brute-force attempts on local database files while keeping key derivation quick.",
    modules: ["PBKDF2 Key Derivator", "AES-256 Vault Encrypter", "Interactive Credentials Manager", "Password Entropy Scorer"],
    githubUrl: "https://github.com/Hellthefox808/secure-password-manager"
  },
  {
    id: "bp-47",
    title: "Two-Factor Authentication (2FA) API",
    category: "Cybersecurity & Networking",
    description: "Build your own OTP (One-Time Password) generator to secure logins.",
    techStack: ["Node.js", "Express.js", "Speakeasy", "QRCode", "MongoDB"],
    architecture: "Credentials Check -> Speakeasy TOTP Secret Generator -> QR Code Display -> OTP verification Hook",
    challenges: "Syncing clock variations between server clocks and client smartphones with a sliding-window allowance.",
    modules: ["TOTP Secret Builder", "QR Code Generation Node", "OTP Token verification Gateway", "Emergency Recovery Key Vault"],
    githubUrl: "https://github.com/Hellthefox808/two-factor-auth-api"
  },
  {
    id: "bp-48",
    title: "File Hashing Integrity Checker",
    category: "Cybersecurity & Networking",
    description: "Monitor a directory and alert users if any file has been modified or corrupted.",
    techStack: ["Node.js", "Chokidar", "Crypto (SHA-256)", "Nodemailer"],
    architecture: "Directory Watcher -> SHA-256 Hash generator -> Baseline Hash DB -> Alert Dispatcher",
    challenges: "Limiting duplicate system logs when working with high-frequency temporary operating system file edits.",
    modules: ["Chokidar Watch Engine", "SHA-256 Integrity Generator", "Baseline Registry database", "Email Alert Dispatcher"],
    githubUrl: "https://github.com/Hellthefox808/file-integrity-checker"
  },
  {
    id: "bp-49",
    title: "Wi-Fi Packet Sniffer",
    category: "Cybersecurity & Networking",
    description: "Capture and analyze network traffic to check for unencrypted data and vulnerabilities.",
    techStack: ["Python", "Scapy", "Pandas", "Terminal Console"],
    architecture: "WLAN Card (Monitor Mode) -> Scapy Packet Capture -> Frame Header Decoupler -> Vulnerability Scanner",
    challenges: "Parsing encrypted payloads safely without triggering false alarms on harmless system frames.",
    modules: ["WLAN Raw Packet Ingester", "Protocol Distribution Analyzer", "Plaintext Leak Detector", "Vulnerability Reporter"],
    githubUrl: "https://github.com/Hellthefox808/wifi-packet-sniffer"
  },
  {
    id: "bp-50",
    title: "Web Vulnerability Scanner",
    category: "Cybersecurity & Networking",
    description: "Check web applications for standard SQL injection and XSS (Cross-Site Scripting) flaws.",
    techStack: ["Node.js", "Axios", "Cheerio Web Scraper", "Express.js"],
    architecture: "Target URL -> Automated Form payload inject -> HTTP response analyzer -> Vulnerability report",
    challenges: "Designing scans that inspect inputs thoroughly without trigger-locking target web server firewalls.",
    modules: ["Form Target Crawler", "XSS Payload injector Node", "SQLi Diagnostic Injected Axios", "Vulnerability Reporter"],
    githubUrl: "https://github.com/Hellthefox808/web-vuln-scanner"
  },
  {
    id: "bp-51",
    title: "Custom VPN Client",
    category: "Cybersecurity & Networking",
    description: "Create an application to route internet traffic through a private, encrypted tunnel.",
    techStack: ["Node.js", "OpenVPN CLI Wrapper", "Express.js", "React.js"],
    architecture: "VPN Client GUI -> OpenVPN wrapper module -> Encrypted TUN device adapter -> Remote Server",
    challenges: "Maintaining zero DNS leaks during sudden, unexpected VPN connection status drops.",
    modules: ["OpenVPN Interface Adapter", "Killswitch DNS blocker Router", "Traffic Metric Tracker", "Server Ping Evaluator"],
    githubUrl: "https://github.com/Hellthefox808/custom-vpn-client"
  },
  {
    id: "bp-52",
    title: "Steganography Tool",
    category: "Cybersecurity & Networking",
    description: "Hide secret messages or files inside standard image formats.",
    techStack: ["React.js", "TypeScript", "Canvas API", "HTML5"],
    architecture: "Input Image + Secret Text -> LSB (Least Significant Bit) Pixel Encoder -> Output PNG Canvas",
    challenges: "Maximizing the text capacity inside small images without creating visible visual pixel changes.",
    modules: ["LSB Pixel modification Core", "Bitwise Parser Utility", "PNG Image Canvas Downloader", "Secret Extraction Tool"],
    githubUrl: "https://github.com/Hellthefox808/image-steganography"
  },
  {
    id: "bp-53",
    title: "Secure Cloud File Storage",
    category: "Cybersecurity & Networking",
    description: "Build an encrypted cloud drive where files are fragmented and secured before upload.",
    techStack: ["React.js", "Node.js", "CryptoJS", "Express.js", "MongoDB"],
    architecture: "File Ingest -> AES-256 File Divider -> Segment S3 Upload -> Mongo Coordinate database",
    challenges: "Syncing and re-stitching multiple remote chunks into a single file with integrity checks.",
    modules: ["Cryptographic Chunker Node", "Multi-Thread S3 Upload Pipe", "Chunk Location Registry", "Decrypted Rebuilder Module"],
    githubUrl: "https://github.com/Hellthefox808/secure-fragmented-cloud"
  },
  {
    id: "bp-54",
    title: "DDoS Attack Simulator",
    category: "Cybersecurity & Networking",
    description: "A controlled environment to test a server's resilience and capacity under stress.",
    techStack: ["Node.js", "Axios", "Cluster Node", "Express.js"],
    architecture: "Target Server Address -> Multi-threaded Node process pool -> SYN/HTTP Flood Simulator -> Log output",
    challenges: "Isolating simulation threads so the launcher tool itself remains stable during high traffic.",
    modules: ["Multi-thread Cluster Pool", "SYN Flood Traffic Generator", "Server Response Time Inspector", "Capacity Threshold Chart"],
    githubUrl: "https://github.com/Hellthefox808/ddos-attack-simulator"
  },
  {
    id: "bp-55",
    title: "CAPTCHA Generation & Verification",
    category: "Cybersecurity & Networking",
    description: "Build your own distorted text or image puzzles to prevent bot sign-ups.",
    techStack: ["Node.js", "Canvas (Node)", "Express.js", "MongoDB"],
    architecture: "Token generator -> Canvas Text distorter -> Cryptographic Hash verify -> Verification",
    challenges: "Sufficiently distorting letter curves to fool advanced OCR bots while keeping them legible to humans.",
    modules: ["Text Distort Canvas Engine", "CAPTCHA Challenge Router", "Hash Matcher Validator", "Cooldown Firewall Guard"],
    githubUrl: "https://github.com/Hellthefox808/captcha-verify-engine"
  },
  {
    id: "bp-56",
    title: "Port Scanner Tool",
    category: "Cybersecurity & Networking",
    description: "Build an application to list open ports on a target IP address for security auditing.",
    techStack: ["Node.js", "Raw-Socket Module", "Express.js", "React.js"],
    architecture: "Target IP Address -> Multi-socket probe array -> Port responder parser -> Open list",
    challenges: "Accelerating connection scan timeouts without dropping actual positive open port indications.",
    modules: ["Async TCP Connection Prober", "Port Range distributor Array", "Operating System Classifier Helper", "Audit Report Compiler"],
    githubUrl: "https://github.com/Hellthefox808/port-scanner-audit"
  },
  {
    id: "bp-57",
    title: "Credit Card Masking Service",
    category: "Cybersecurity & Networking",
    description: "Design a backend service that redacts or tokenizes sensitive payment details.",
    techStack: ["Node.js", "Express.js", "AES-128 GCM", "MongoDB"],
    architecture: "Card Data Input -> Luhn Algorithm Validator -> GCM Tokenizer -> Encrypted Vault Store",
    challenges: "Ensuring zero plaintext credit card numbers exist in transient memory zones or logs.",
    modules: ["Luhn Algorithm Validator", "GCM Encryption Tokenizer", "Redaction Regex Filter", "Encrypted Token Vault"],
    githubUrl: "https://github.com/Hellthefox808/cc-masking-service"
  },
  {
    id: "bp-58",
    title: "DNS Server",
    category: "Cybersecurity & Networking",
    description: "Build your own custom DNS resolver to route internet traffic and block known malicious ad domains.",
    techStack: ["Node.js", "Dgram (UDP)", "DNS Packet Parser", "MongoDB"],
    architecture: "UDP Port 53 -> DNS Query UDP parser -> Adlist Filter -> Dynamic forwarder",
    challenges: "Matching wildcard advertisement blacklist queries within a sub-millisecond timeline.",
    modules: ["UDP Socket Listener (Port 53)", "DNS Packet Decoder/Encoder", "Wildcard Domain Ad-blocker", "Upstream Resolver Forwarder"],
    githubUrl: "https://github.com/Hellthefox808/dns-malware-sinkhole"
  },
  {
    id: "bp-59",
    title: "Firewall Rule Simulator",
    category: "Cybersecurity & Networking",
    description: "Create a custom packet-filtering firewall using IP tables and custom rules.",
    techStack: ["React.js", "TypeScript", "Canvas API", "Tailwind CSS"],
    architecture: "Inbound Packets -> Rule Evaluator (Source/Dest/Port) -> Drop/Accept Action -> UI Logs",
    challenges: "Drafting recursive filtering logic to match complex nested subnet wildcards.",
    modules: ["Packet Flow Stream Simulator", "Rule Policy Registry", "Log Analyzer Stream", "Firewall Metrics Chart"],
    githubUrl: "https://github.com/Hellthefox808/firewall-simulator"
  },
  {
    id: "bp-60",
    title: "Log File Analyzer",
    category: "Cybersecurity & Networking",
    description: "Aggregate and parse server logs to flag suspicious access attempts or errors.",
    techStack: ["Node.js", "Readline", "Regex Parser", "MongoDB"],
    architecture: "Raw Syslog file -> Readline Regex parser -> Intrusion threat flags -> Mongo Alerts",
    challenges: "Parsing huge multi-gigabyte text files without exceeding Node process heap boundaries.",
    modules: ["Stream-based Log Reader", "Regex Threat Pattern Parser", "Intrusion Metric Collector", "Threat Alert Panel"],
    githubUrl: "https://github.com/Hellthefox808/syslog-intrusion-analyser"
  },

  // ==========================================
  // 4. MOBILE APP DEVELOPMENT (20 Projects)
  // ==========================================
  {
    id: "bp-61",
    title: "Smart Campus Navigation",
    category: "Mobile App Development",
    description: "Build an interactive mobile map of your university, complete with building details and shortest-path routing.",
    techStack: ["React Native", "Google Maps SDK", "Dijkstra Algorithm", "Node.js"],
    architecture: "Mobile UI -> Coordinate Matrix Grid -> Dijkstra Route Engine -> Map Display",
    challenges: "Calibrating precise route coordinates for indoor campus pathways where standard GPS indicators fail.",
    modules: ["Interactive Coordinate Grid Map", "Dijkstra Route Solver", "Campus POI Directory", "Offline Waypoint Cache"],
    githubUrl: "https://github.com/Hellthefox808/campus-navigation-mobile"
  },
  {
    id: "bp-62",
    title: "QR Code Attendance Tracker",
    category: "Mobile App Development",
    description: "Scan generated QR codes in the classroom to instantly log and sync attendance to the cloud.",
    techStack: ["React Native", "Camera API", "Node.js", "MongoDB"],
    architecture: "Mobile QR Scanner -> Attendance verification REST API -> MongoDB Attendance Record",
    challenges: "Preventing spoofing where students share static screenshots of codes off campus.",
    modules: ["Camera Scanner Module", "Time-gated TOTP QR Decrypter", "Attendance Record Sync Engine", "Instructor Report Panel"],
    githubUrl: "https://github.com/Hellthefox808/qr-attendance-tracker"
  },
  {
    id: "bp-63",
    title: "Expense Splitter App",
    category: "Mobile App Development",
    description: "Split household or trip expenses among friends and calculate who owes whom.",
    techStack: ["React Native", "Zustand", "SQLite", "Node.js"],
    architecture: "Splitter Form -> Simplify Debts Algorithm -> SQLite Local Database -> Sync Route",
    challenges: "Resolving complex multi-user loops into the minimum number of total direct debt transactions.",
    modules: ["Expense Ledger Form", "Simplify Debts Graph Engine", "SQLite Local Ledger Database", "Sync Status Controller"],
    githubUrl: "https://github.com/Hellthefox808/expense-splitter-simplify"
  },
  {
    id: "bp-64",
    title: "Agriculture Marketplace App",
    category: "Mobile App Development",
    description: "A multilingual app connecting farmers directly with wholesale buyers to negotiate crop prices.",
    techStack: ["React Native", "i18next", "Node.js", "Express.js", "MongoDB"],
    architecture: "Farmer Catalog UI -> Localized Translation Hook -> Chat Negotiator Node -> MongoDB",
    challenges: "Managing translation lookups and image uploads under volatile rural network speeds.",
    modules: ["Multilingual Catalog Index", "Chat Negotiation Box", "Rural Network Status Optimizer", "Market Price Checker Grid"],
    githubUrl: "https://github.com/Hellthefox808/farmer-buyer-market"
  },
  {
    id: "bp-65",
    title: "Flashcard Learning App",
    category: "Mobile App Development",
    description: "Create, organize, and study custom flashcards for exams.",
    techStack: ["React Native", "SuperMemo SM2 Algorithm", "SQLite", "Zustand"],
    architecture: "Flashcard GUI -> Spaced Repetition (SM2) Algorithm -> Local SQLite Storage",
    challenges: "Adapting card score algorithms to dynamically scale intervals based on fluctuating feedback scores.",
    modules: ["Card Creation Console", "SM2 Spaced Repetition Engine", "SQLite Card Database", "Study Dashboard Metrics"],
    githubUrl: "https://github.com/Hellthefox808/spaced-repetition-flashcards"
  },
  {
    id: "bp-66",
    title: "Local Tour Guide App",
    category: "Mobile App Development",
    description: "Use geolocation to provide audio-guided tours of your city's historical sites.",
    techStack: ["React Native", "Geofencing API", "Expo Audio", "Node.js"],
    architecture: "GPS tracker -> Geofence Radius Trigger -> Expo Audio stream -> History data node",
    challenges: "Limiting battery drain on mobile devices while polling coordinates in background tracks.",
    modules: ["Background GPS Geofencer", "Expo Audio streaming Node", "Historical Landmark Database", "Interactive Tour Checklist"],
    githubUrl: "https://github.com/Hellthefox808/audio-tour-geofence"
  },
  {
    id: "bp-67",
    title: "Medication Reminder App",
    category: "Mobile App Development",
    description: "A scheduling app with push notifications to remind elderly patients to take their prescriptions.",
    techStack: ["React Native", "Expo Notifications", "SQLite", "Zustand"],
    architecture: "Schedule input -> Local Notification scheduler -> SQLite DB -> Alarm trigger",
    challenges: "Ensuring notifications bypass battery optimization modes to fire alarms reliably on Android/iOS.",
    modules: ["Medication Catalog Form", "Local Push Alarm scheduler", "Elderly-friendly High Contrast GUI", "Adherence Log tracker"],
    githubUrl: "https://github.com/Hellthefox808/medication-alarm-reminder"
  },
  {
    id: "bp-68",
    title: "Pet Adoption Finder",
    category: "Mobile App Development",
    description: "A directory for local shelters to list animals in need of homes.",
    techStack: ["React Native", "Firebase Auth", "Firestore", "Cloudinary"],
    architecture: "Pet Match Cards -> Swipe Hook -> Firestore Real-Time Listener -> Chat Hub",
    challenges: "Structuring real-time message sync between prospective adopters and shelter workers.",
    modules: ["Interactive Pet Tinder Deck", "Shelter Upload Console", "Firestore Chat Channel", "Adoption Form compiler"],
    githubUrl: "https://github.com/Hellthefox808/pet-adoption-finder"
  },
  {
    id: "bp-69",
    title: "Recipe Generator from Images",
    category: "Mobile App Development",
    description: "Take a picture of your fridge ingredients, and let the app suggest matching recipes.",
    techStack: ["React Native", "Gemini API", "FastAPI", "Cloudinary"],
    architecture: "Camera click -> Cloudinary Upload -> FastAPI model parser -> Gemini API recipe -> App",
    challenges: "Formulating system prompts for Gemini to output strict structured JSON recipes containing only matching items.",
    modules: ["Camera Upload Module", "FastAPI Image Relay Node", "Gemini Cooking Planner Engine", "Interactive Shopping Checklist"],
    githubUrl: "https://github.com/Hellthefox808/recipe-generator-gemini"
  },
  {
    id: "bp-70",
    title: "Mental Health Journal & Mood Tracker",
    category: "Mobile App Development",
    description: "Log daily moods and access breathing exercises and meditation timers.",
    techStack: ["React Native", "SQLite", "Zustand", "Expo Audio"],
    architecture: "Mood Log form -> SQLite Ledger -> Breathing timer audio stream -> Analytics Charts",
    challenges: "Securing private psychological logs with fingerprint local hardware security gates.",
    modules: ["Biometric Gate Authentication", "Mood Log Matrix Form", "Lottie Breathing Loop Engine", "Mental Health Charts Dashboard"],
    githubUrl: "https://github.com/Hellthefox808/mood-tracker-journal"
  },
  {
    id: "bp-71",
    title: "Carpooling/Ride-Share App",
    category: "Mobile App Development",
    description: "Connect daily commuters for carpooling and route-sharing.",
    techStack: ["React Native", "Mapbox SDK", "Node.js", "Express.js", "MongoDB"],
    architecture: "Mapbox Route Picker -> Ride Share matching API -> Socket.io chat -> MongoDB",
    challenges: "Calculating optimal detour points to coordinate carpoolers matching similar route vectors.",
    modules: ["Mapbox Interactive Path Drawer", "Detour Matching Router", "Real-Time Driver tracking Socket", "Ride Share Coordinator"],
    githubUrl: "https://github.com/Hellthefox808/carpool-ride-share"
  },
  {
    id: "bp-72",
    title: "Personal Safety/SOS App",
    category: "Mobile App Development",
    description: "A quick-tap widget that shares your live GPS location with emergency contacts.",
    techStack: ["React Native", "Expo Location", "Twilio API", "Node.js"],
    architecture: "SOS Action Trigger -> Expo GPS Tracker -> Twilio SMS relay -> MongoDB backup",
    challenges: "Ensuring SOS actions execute instantly even when the app is fully backgrounded or terminated.",
    modules: ["Quick Action Widget Listener", "High-frequency Location Tracker", "Twilio SMS Broadcast pipeline", "Emergency Contact database"],
    githubUrl: "https://github.com/Hellthefox808/sos-emergency-widget"
  },
  {
    id: "bp-73",
    title: "Barter & Exchange App",
    category: "Mobile App Development",
    description: "Swap unused books, clothes, and electronics with people in your neighborhood.",
    techStack: ["React Native", "Google Maps SDK", "Firestore", "Firebase Auth"],
    architecture: "Item Upload form -> Geo-Index Spatial query -> Swipe for Swap hook -> Chat",
    challenges: "Designing double-swipe matching triggers where trades are authorized only upon mutual matches.",
    modules: ["Item catalog Upload", "Geo-Index distance filter", "Trade Matching Trigger Hook", "In-App Swap Chat"],
    githubUrl: "https://github.com/Hellthefox808/barter-neighborhood-swap"
  },
  {
    id: "bp-74",
    title: "Study Group Finder",
    category: "Mobile App Development",
    description: "Match students in the same city taking similar courses or preparing for exams.",
    techStack: ["React Native", "Zustand", "Node.js", "MongoDB"],
    architecture: "Student profile form -> Course matching analyzer -> Chat Room Socket -> MongoDB",
    challenges: "Developing scalable real-time group chats holding dozens of simultaneous active connections.",
    modules: ["Course Checklist Matrix", "Matchmaker Algorithm Node", "Multi-user Socket chat Hub", "Study event organizer"],
    githubUrl: "https://github.com/Hellthefox808/study-group-finder"
  },
  {
    id: "bp-75",
    title: "Digital Business Card",
    category: "Mobile App Development",
    description: "A mobile app to generate and quickly beam custom digital contact cards to other users.",
    techStack: ["React Native", "NFC Module", "QRCode Generator", "Zustand"],
    architecture: "Card builder -> NFC Beam Broadcaster / QRCode generator -> Local store",
    challenges: "Handling different hardware parameters across Android and iOS NFC controller antennas.",
    modules: ["Business Card Maker UI", "NFC Beam Transmitter Node", "Dynamic QR Generator module", "VCard Export Processor"],
    githubUrl: "https://github.com/Hellthefox808/nfc-digital-card"
  },
  {
    id: "bp-76",
    title: "Local Weather Station App",
    category: "Mobile App Development",
    description: "Display real-time local weather data, humidity, and forecasts using OpenWeather API.",
    techStack: ["React Native", "OpenWeather API", "Expo Location", "Zustand"],
    architecture: "GPS coordinate request -> OpenWeather proxy -> Weather conditions UI",
    challenges: "Managing cached weather indicators to limit API calls and battery use on mobile devices.",
    modules: ["Geo-location Resolver Node", "OpenWeather API Connector", "Dynamic Weather Graphics panel", "Severe weather Alerts Hook"],
    githubUrl: "https://github.com/Hellthefox808/mobile-weather-station"
  },
  {
    id: "bp-77",
    title: "Grocery Inventory Tracker",
    category: "Mobile App Development",
    description: "Keep a digital list of pantry items and generate a shopping list when running low.",
    techStack: ["React Native", "SQLite", "Camera Barcode scanner", "Zustand"],
    architecture: "Barcode Reader -> Local Product lookup -> SQLite catalog -> Shopping list compiler",
    challenges: "Compiling a local fast barcode dictionary to lookup item details without active internet connections.",
    modules: ["Barcode Camera Decoder", "SQLite Pantry Inventory Ledger", "Shopping List auto-generator", "Item Expiry Alerts Engine"],
    githubUrl: "https://github.com/Hellthefox808/pantry-grocery-tracker"
  },
  {
    id: "bp-78",
    title: "Time-Blocking Productivity App",
    category: "Mobile App Development",
    description: "Create a planner that schedules tasks by specific blocks of time throughout the day.",
    techStack: ["React Native", "Zustand", "SQLite", "Framer Motion"],
    architecture: "Time blocks GUI -> Drag-and-drop coordinator -> SQLite DB -> Alarm trigger",
    challenges: "Animating smooth drag actions on native touch lists without performance stutter.",
    modules: ["Drag-and-Drop Time-blocks Grid", "SQLite Agenda Database", "Local Reminder alarms Node", "Productivity Score Reporter"],
    githubUrl: "https://github.com/Hellthefox808/time-blocking-planner"
  },
  {
    id: "bp-79",
    title: "Sign Language Translator",
    category: "Mobile App Development",
    description: "Use your phone camera to translate sign language gestures into text or voice.",
    techStack: ["React Native", "TensorFlow Lite", "Camera API", "TTS API"],
    architecture: "Camera Stream -> TF Lite Handpose model -> Gesture translation array -> TTS speaker",
    challenges: "Running mobile gesture models at high frame rates on average-tier mobile device GPUs.",
    modules: ["High-speed Camera Grabber", "TensorFlow Lite Classifier Node", "Gesture-to-Text String parser", "Native Text-to-Speech Relay"],
    githubUrl: "https://github.com/Hellthefox808/sign-language-translator"
  },
  {
    id: "bp-80",
    title: "Community Clean-Up Reporter",
    category: "Mobile App Development",
    description: "Report local infrastructure issues (e.g., potholes, broken streetlights) to civic authorities.",
    techStack: ["React Native", "Expo Camera", "Expo Location", "Node.js", "MongoDB"],
    architecture: "Photo Snap + Location Grab -> FastAPI Issue Ingest -> Mongo Store -> Public Board",
    challenges: "Filtering out duplicate duplicate issue reports within a specific coordinate diameter.",
    modules: ["Issue report Snapshot Form", "GPS Coordinate pin Grabber", "Civic Agency Dispatcher Node", "Community Map Board"],
    githubUrl: "https://github.com/Hellthefox808/community-cleanup-reporter"
  },

  // ==========================================
  // 5. INTERNET OF THINGS (IOT) & CLOUD (20 Projects)
  // ==========================================
  {
    id: "bp-81",
    title: "Smart Home Automation System",
    category: "Internet of Things & Cloud",
    description: "Control room lights, fans, and temperature using an app and ESP32/Arduino.",
    techStack: ["C++ (Arduino)", "ESP32", "MQTT Broker", "Node.js", "MongoDB"],
    architecture: "ESP32 Controller -> MQTT Broker -> Express server -> React Dashboard Console",
    challenges: "Maintaining state synchronization between mechanical wall switches and cloud app statuses.",
    modules: ["ESP32 GPIO Hardware Controller", "MQTT Message broker Broker", "Home Appliance Status sync API", "Responsive control Dashboard"],
    githubUrl: "https://github.com/Hellthefox808/esp32-smarthome-mqtt"
  },
  {
    id: "bp-82",
    title: "IoT-Based Health Monitoring",
    category: "Internet of Things & Cloud",
    description: "Continuously track a patient's heart rate, blood pressure, and temperature, uploading data to an IoT cloud dashboard.",
    techStack: ["C++ (Arduino)", "ESP32", "WebSockets", "InfluxDB", "React.js"],
    architecture: "Biometric Sensor -> ESP32 -> WebSocket Tunnel -> InfluxDB Time Series -> Charts",
    challenges: "Ensuring zero data frame drops on continuous patient heart rate graphing routines.",
    modules: ["MAX30102 Heart rate Driver", "Secure WebSocket Stream Client", "InfluxDB Time Series database", "Medical Alerts Engine Node"],
    githubUrl: "https://github.com/Hellthefox808/iot-health-monitor"
  },
  {
    id: "bp-83",
    title: "Smart Agriculture & Irrigation",
    category: "Internet of Things & Cloud",
    description: "Automate farm watering schedules based on soil moisture sensors and weather data.",
    techStack: ["C++ (Arduino)", "Raspberry Pi", "Node.js", "MongoDB", "OpenWeather API"],
    architecture: "Moisture Sensor -> ESP32 node -> Raspberry Pi local broker -> Cloud db -> Relays",
    challenges: "Safeguarding sensor nodes against signal decay and power leaks under volatile outdoor environments.",
    modules: ["Moisture probe Controller", "Raspberry Pi Local gateway", "Irrigation solenoid Relay driver", "Irrigation Scheduler Engine"],
    githubUrl: "https://github.com/Hellthefox808/smart-agriculture-irrigation"
  },
  {
    id: "bp-84",
    title: "Automated Toll Collection",
    category: "Internet of Things & Cloud",
    description: "RFID-based gate scanning that detects tags and automatically deducts funds from a digital wallet.",
    techStack: ["Python", "Raspberry Pi", "RC522 RFID", "Node.js", "MongoDB"],
    architecture: "RC522 RFID reader -> Raspberry Pi gateway -> Node.js billing transaction API -> Mongo",
    challenges: "Handling dual balance transactions under millisecond intervals before the gate boom barriers lift.",
    modules: ["RC522 RFID Interface Driver", "Toll gate Solenoid driver", "Atomic ledger payment API", "LED status display driver"],
    githubUrl: "https://github.com/Hellthefox808/rfid-toll-collection"
  },
  {
    id: "bp-85",
    title: "Air Quality Monitoring System",
    category: "Internet of Things & Cloud",
    description: "Track CO₂ and particulate matter, and log the data to a public dashboard.",
    techStack: ["C++ (Arduino)", "ESP8266", "MQTT Broker", "Node.js", "InfluxDB"],
    architecture: "MQ-135 Sensor -> ESP8266 -> MQTT channel -> Express parser -> InfluxDB -> Grafana",
    challenges: "Filtering out temperature shifts from chemical sensor gas concentrations read metrics.",
    modules: ["MQ-135 Gas Sensor Driver", "MQTT Client transmitter node", "Air Quality Index (AQI) Calculator", "Public Pollution Chart Desk"],
    githubUrl: "https://github.com/Hellthefox808/air-quality-esp8266"
  },
  {
    id: "bp-86",
    title: "Smart Parking Management",
    category: "Internet of Things & Cloud",
    description: "Detect empty parking slots in a lot using IR sensors, displaying availability on a screen.",
    techStack: ["C++ (Arduino)", "ESP32", "WebSockets", "Node.js", "MongoDB"],
    architecture: "IR sensors -> ESP32 Node -> Socket.io hub -> Parking Slot allocation GUI Screen",
    challenges: "Coordinating simultaneous IR sensor updates without locking ESP32 controller execution.",
    modules: ["IR sensor array scanner", "ESP32 network Wi-Fi manager", "Parking slot live layout UI", "Atomic Booking ticket system"],
    githubUrl: "https://github.com/Hellthefox808/smart-parking-sensors"
  },
  {
    id: "bp-87",
    title: "Obstacle-Avoiding Robot Car",
    category: "Internet of Things & Cloud",
    description: "Build an autonomous robot car that detects and navigates around obstacles using ultrasonic sensors.",
    techStack: ["C++ (Arduino)", "HC-SR04 Sensor", "L298N Motor Driver", "Arduino Uno"],
    architecture: "HC-SR04 Ultrasonic distance monitor -> Servo turn sweep -> L298N motor controller -> Action",
    challenges: "Avoiding high-momentum collisions under rapid, sudden obstacles in blind angles.",
    modules: ["HC-SR04 Distance scanner driver", "SG90 Servo pan scanner", "L298N Dual-motor direction driver", "Collision Avoidance decision logic"],
    githubUrl: "https://github.com/Hellthefox808/obstacle-avoidance-robot"
  },
  {
    id: "bp-88",
    title: "Water Quality Testing",
    category: "Internet of Things & Cloud",
    description: "Sensor-based system to check water pH levels and turbidity.",
    techStack: ["C++ (Arduino)", "ESP32", "MQTT", "Node.js", "MongoDB"],
    architecture: "pH sensor + turbidity probe -> ESP32 -> MQTT pipeline -> Express API -> Mongo Logs",
    challenges: "Normalizing pH sensor values against variable water temperature differences.",
    modules: ["Water pH probe Driver", "Turbidity sensor analogue converter", "Water Safety evaluator Node", "MQTT status transmitter"],
    githubUrl: "https://github.com/Hellthefox808/water-quality-esp32"
  },
  {
    id: "bp-89",
    title: "Smart Energy Meter",
    category: "Internet of Things & Cloud",
    description: "Monitor household appliance energy consumption, identify power theft, and send alerts.",
    techStack: ["C++ (Arduino)", "ESP32", "SCT013 Sensor", "InfluxDB", "Twilio API"],
    architecture: "SCT-013 current sensor -> ESP32 ADC -> Wattage processor -> InfluxDB -> Twilio alert",
    challenges: "Filtering raw AC current wave noise to isolate precise appliance power signatures.",
    modules: ["SCT-013 AC sensor parser", "Power usage metrics aggregator", "Intrusion power theft detector", "Twilio Billing notification node"],
    githubUrl: "https://github.com/Hellthefox808/smart-energy-meter"
  },
  {
    id: "bp-90",
    title: "Fire Detection System",
    category: "Internet of Things & Cloud",
    description: "Use smoke and heat sensors to trigger alarms and dispatch automated SMS alerts.",
    techStack: ["C++ (Arduino)", "ESP32", "SIM800L GSM", "Twilio API", "Buzzer Unit"],
    architecture: "Flame sensor + MQ2 gas probe -> ESP32 -> local Buzzer alarm + SIM800L cellular SOS",
    challenges: "Minimizing false positives on harmless dust particles or cooking heat offsets.",
    modules: ["MQ2 Gas & Flame driver", "ESP32 hardware Buzzer controller", "SIM800L GSM dialer driver", "SMS alert Broadcaster Node"],
    githubUrl: "https://github.com/Hellthefox808/fire-alarm-esp32"
  },
  {
    id: "bp-91",
    title: "Automated Plant Watering System",
    category: "Internet of Things & Cloud",
    description: "A self-contained microcontroller that waters indoor plants when soil dries out.",
    techStack: ["C++ (Arduino)", "Soil Moisture Sensor", "5V Water Pump", "Arduino Nano"],
    architecture: "Capacitive moisture probe -> Arduino analog read -> 5V Relay pump switcher -> Water source",
    challenges: "Preventing over-saturation of soil when water takes time to sink in to moisture probes.",
    modules: ["Capacitive Moisture sensor driver", "Relay 5V Pump switcher", "Under-water timeout safe controller", "Low water reservoir indicator"],
    githubUrl: "https://github.com/Hellthefox808/automated-plant-waterer"
  },
  {
    id: "bp-92",
    title: "Smart Shopping Cart",
    category: "Internet of Things & Cloud",
    description: "Use RFID to scan groceries as you place them in the cart, calculating the bill automatically.",
    techStack: ["C++ (Arduino)", "ESP32", "MFRC522 RFID", "LCD Display", "Node.js"],
    architecture: "MFRC522 scanner array -> ESP32 list accumulator -> I2C LCD bill screen -> Wi-Fi sync",
    challenges: "Handling quick multi-item reads and item deletions off active list models inside ESP32 memory.",
    modules: ["MFRC522 RFID scanner driver", "I2C 16x2 LCD display driver", "Cart inventory state accumulator", "FastAPI checkout sync gateway"],
    githubUrl: "https://github.com/Hellthefox808/smart-shopping-cart"
  },
  {
    id: "bp-93",
    title: "Flood Warning System",
    category: "Internet of Things & Cloud",
    description: "Monitor river water levels and trigger early-warning alerts via handheld devices.",
    techStack: ["C++ (Arduino)", "ESP32", "Ultrasonic Sensor", "Twilio API", "InfluxDB"],
    architecture: "HC-SR04 sensor -> ESP32 level processor -> InfluxDB logs -> Twilio Emergency Alert",
    challenges: "Compensating for water wave fluctuations during heavy storms to log precise level changes.",
    modules: ["HC-SR04 level sensor parser", "Average rolling water level filter", "Twilio SMS broadcast engine", "Emergency Level visual dashboard"],
    githubUrl: "https://github.com/Hellthefox808/flood-warning-ultrasonic"
  },
  {
    id: "bp-94",
    title: "Baby Monitoring System",
    category: "Internet of Things & Cloud",
    description: "Monitor a baby's breathing and room temperature, streaming audio/video to a mobile device.",
    techStack: ["Python", "Raspberry Pi", "Pi Camera", "ESP32", "Socket.io"],
    architecture: "Pi Camera feed -> RTSP Video streamer -> ESP32 sound prober -> Socket.io chat app",
    challenges: "Reducing video feed transmission latency down to real-time levels on small local Wi-Fi nodes.",
    modules: ["Raspberry Pi Video streamer", "ESP32 room noise monitor", "RTSP stream capture Node", "Parent alert dashboard console"],
    githubUrl: "https://github.com/Hellthefox808/baby-monitor-rtsp"
  },
  {
    id: "bp-95",
    title: "Smart Dustbin",
    category: "Internet of Things & Cloud",
    description: "A motion-sensor lid that opens automatically and emits ultrasonic alerts when the trash is full.",
    techStack: ["C++ (Arduino)", "HC-SR04 Sensor", "SG90 Servo", "Arduino Uno", "Buzzer"],
    architecture: "PIR motion probe + HC-SR04 height scanner -> Arduino Uno -> Servo lid rotators + Buzzer",
    challenges: "Minimizing standby power consumption to run the dustbin on small batteries for weeks.",
    modules: ["PIR motion detector driver", "Ultrasonic bin depth scanner", "SG90 Servo lid rotator", "Buzzer height alert controller"],
    githubUrl: "https://github.com/Hellthefox808/smart-dustbin-servo"
  },
  {
    id: "bp-96",
    title: "Asset Tracking Device",
    category: "Internet of Things & Cloud",
    description: "Attach GPS and cellular modules to packages to track them in transit.",
    techStack: ["C++ (Arduino)", "ESP32", "Neo-6M GPS", "SIM800L GSM", "InfluxDB"],
    architecture: "Neo-6M GPS tracker -> ESP32 location parser -> SIM800L HTTP pipeline -> InfluxDB MAP",
    challenges: "Maintaining valid GSM signal handshakes in speed-shifting train or highway transport zones.",
    modules: ["Neo-6M GPS parser driver", "SIM800L GPRS cellular link", "Battery level status probe", "Leaflet Geo-tracking UI Map"],
    githubUrl: "https://github.com/Hellthefox808/asset-tracker-gps"
  },
  {
    id: "bp-97",
    title: "Gesture-Controlled Presentation",
    category: "Internet of Things & Cloud",
    description: "Wave your hand in front of a camera to change presentation slides without touching your PC.",
    techStack: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
    architecture: "Webcam stream -> MediaPipe Hand mesh parser -> Gesture Classifier -> PyAutoGUI Keypress",
    challenges: "Limiting misfired slide change triggers when presenters perform natural talking gestures.",
    modules: ["Camera Video grabber node", "MediaPipe Landmark tracker", "Gesture filter validation logic", "PyAutoGUI Keypress relay"],
    githubUrl: "https://github.com/Hellthefox808/gesture-slide-control"
  },
  {
    id: "bp-98",
    title: "Pet Feeder & Monitor",
    category: "Internet of Things & Cloud",
    description: "Dispense pet food at scheduled times and monitor it via an app-controlled camera.",
    techStack: ["C++ (Arduino)", "ESP32-CAM", "SG90 Servo", "Node.js", "MongoDB"],
    architecture: "ESP32-CAM video stream + SG90 Dispenser motor -> Express schedule API -> App Panel",
    challenges: "Preventing mechanical feed jams when pet food dry kibbles overlay or lock up inside dispenser tubes.",
    modules: ["ESP32-CAM Stream relay node", "SG90 Dispenser motor controller", "Schedule feed timer engine", "Dispense manual override hook"],
    githubUrl: "https://github.com/Hellthefox808/pet-feeder-cam"
  },
  {
    id: "bp-99",
    title: "Smart Door Lock",
    category: "Internet of Things & Cloud",
    description: "Unlock doors using a keypad, fingerprint scanner, or an encrypted Bluetooth signal from your phone.",
    techStack: ["C++ (Arduino)", "ESP32", "AS608 Fingerprint Sensor", "Relay Lock", "React Native"],
    architecture: "Fingerprint scanner / React BLE link -> ESP32 auth validator -> Solenoid Lock relay",
    challenges: "Protecting local BLE broadcast packages from listener relay attacks or sniffing hacks.",
    modules: ["AS608 fingerprint scanner driver", "Keypad Matrix scanner driver", "BLE secure key matcher", "Solenoid Relay Lock trigger"],
    githubUrl: "https://github.com/Hellthefox808/secure-smart-lock"
  },
  {
    id: "bp-100",
    title: "Greenhouse Climate Control",
    category: "Internet of Things & Cloud",
    description: "Regulate heat and humidity inside a greenhouse using fans and misting mechanisms.",
    techStack: ["C++ (Arduino)", "ESP32", "DHT22 Sensor", "5V Relay Unit", "Node.js"],
    architecture: "DHT22 sensor -> ESP32 controller -> 5V Relay fans/mister -> Express status router",
    challenges: "Ensuring stable, micro-climatic thresholds without triggering continuous on-off relay cycles.",
    modules: ["DHT22 Temp & Humidity driver", "Relay Mist & Fan driver", "Microclimate threshold logic", "Climate Logger live Dashboard"],
    githubUrl: "https://github.com/Hellthefox808/greenhouse-esp32-relay"
  },

  // ==========================================
  // 6. GENERATIVE AI & NLP (5 Projects)
  // ==========================================
  {
    id: "bp-101",
    title: "Meeting Minutes Summarizer",
    category: "Generative AI & NLP",
    description: "Automatically transcribe and summarize lengthy corporate or academic meetings using LLM-driven audio processing.",
    techStack: ["Python", "FastAPI", "Whisper API", "Gemini API", "S3 Storage", "React.js"],
    architecture: "Audio Upload -> Whisper Speech-to-Text -> Chunking Parser -> Gemini Summarizer -> React Document Preview",
    challenges: "Optimizing transcription context windows and keeping diarization (speaker separation) accurate under background crosstalk.",
    modules: ["Audio Ingestion & Chunking Node", "Whisper STT Diarization Wrapper", "Gemini Contextual Summarizer API", "Interactive Timeline Player"],
    githubUrl: "https://github.com/Hellthefox808/meeting-minutes-summarizer"
  },
  {
    id: "bp-102",
    title: "Real-Time Sign Language Translator",
    category: "Generative AI & NLP",
    description: "Translate sign language gestures from a live webcam feed into spoken voice or readable text using advanced computer vision.",
    techStack: ["Python", "OpenCV", "MediaPipe", "TensorFlow", "React.js", "WebRTC"],
    architecture: "WebRTC Video Stream -> MediaPipe Hand Mesh Tracker -> LSTM Gesture Classifier -> Speech Synthesis -> client overlay",
    challenges: "Running frame-by-frame deep learning classification with zero lags on standard laptop webcams.",
    modules: ["WebRTC Webcam Ingestion", "MediaPipe Keypoint Extractor", "LSTM Gesture Classifier Node", "Text-to-Speech Output Engine"],
    githubUrl: "https://github.com/Hellthefox808/sign-language-translator"
  },
  {
    id: "bp-103",
    title: "AI Resume Screening & Parsing",
    category: "Generative AI & NLP",
    description: "Automated candidate vetting platform that extracts skills, ranks applicant profiles against JDs, and generates explanatory matching scores.",
    techStack: ["Python", "NLTK", "Spacy", "FastAPI", "ChromaDB", "React.js"],
    architecture: "Resume PDF -> Spacy Entity Extractor -> ChromaDB Semantic Search -> JD Matching Engine -> Scoring Board",
    challenges: "Parsing unstructured, multi-column PDF resumes and maintaining unbiased ranking parameters.",
    modules: ["PDF Structured Parser", "Spacy Entity Extractor Node", "Vector Similarity Ranker", "Vetting Summary Dashboard"],
    githubUrl: "https://github.com/Hellthefox808/ai-resume-screener"
  },
  {
    id: "bp-104",
    title: "AI Voice Clone & TTS System",
    category: "Generative AI & NLP",
    description: "Synthesize personalized and highly realistic voiceovers from custom text scripts using deep learning neural voice models.",
    techStack: ["Python", "Coqui TTS", "PyTorch", "FastAPI", "React.js", "FFmpeg"],
    architecture: "Script Input -> Reference Audio Feature Encoder -> Tacotron2 Synthesis -> FFmpeg Post-processor -> Audio Wave Player",
    challenges: "Maintaining natural speech prosody, pitch modulation, and accent inflections across long paragraphs.",
    modules: ["Text Script Parsing Pipeline", "Speaker Audio Encoder Engine", "Tacotron2 Audio Synthesizer", "High-Fidelity Audio Deck UI"],
    githubUrl: "https://github.com/Hellthefox808/ai-voice-cloner"
  },
  {
    id: "bp-105",
    title: "Recipe Generator from Ingredients",
    category: "Generative AI & NLP",
    description: "Upload a photo of your refrigerator's contents to identify ingredients and generate detailed, step-by-step cooking recipes.",
    techStack: ["React Native", "Gemini API", "Node.js", "Express.js", "Cloudinary"],
    architecture: "Camera Capture -> Cloudinary S3 -> Gemini Vision API -> Recipe Parser -> Mobile Display",
    challenges: "Accurately identifying partially hidden or packaged foods from variable camera angles and lighting conditions.",
    modules: ["Camera Capture & Image Loader", "Gemini Vision Analyzer API", "Recipe Parser & Format Mapper", "Pantry Inventory State Manager"],
    githubUrl: "https://github.com/Hellthefox808/recipe-generator-fridge"
  },

  // ==========================================
  // 7. DATA SCIENCE & ANALYTICS (5 Projects)
  // ==========================================
  {
    id: "bp-106",
    title: "Stock Market Price Predictor",
    category: "Data Science & Analytics",
    description: "Forecast short-term stock market trends and closing prices using historical tickers, moving averages, and recurrent networks.",
    techStack: ["Python", "TensorFlow", "Pandas", "yfinance", "Streamlit"],
    architecture: "yfinance API -> LSTM Recurrent Neural Network -> Trend Forecasting Pipeline -> Interactive Candlestick Plotter",
    challenges: "Preventing over-fitting on highly volatile, noise-dominated day-to-day market indicators.",
    modules: ["Stock Data Streamer Client", "LSTM Time-Series Network", "Moving Average Data Filter", "Backtesting Evaluation Panel"],
    githubUrl: "https://github.com/Hellthefox808/stock-lstm-predictor"
  },
  {
    id: "bp-107",
    title: "Customer Segmentation Platform",
    category: "Data Science & Analytics",
    description: "Perform machine learning-driven clustering on B2C e-commerce customers to categorize buying personas and target marketing campaigns.",
    techStack: ["Python", "Scikit-Learn", "K-Means", "Pandas", "Plotly", "Flask"],
    architecture: "Purchase Records -> RFM (Recency, Frequency, Monetary) Transformer -> K-Means Clustering -> Plotly 3D visualizer -> Flask API",
    challenges: "Scaling multi-dimensional clustering over millions of transactional rows without performance bottlenecks.",
    modules: ["RFM Feature Engineering Pipe", "K-Means Persona Engine", "Interactive 3D Cluster Chart", "Marketing Segment Export Desk"],
    githubUrl: "https://github.com/Hellthefox808/customer-segmentation-kmeans"
  },
  {
    id: "bp-108",
    title: "Credit Card Fraud Detection",
    category: "Data Science & Analytics",
    description: "Analyze streaming credit card transaction feeds to detect anomalous/fictitious operations and flag potential fraud in real-time.",
    techStack: ["Python", "Scikit-Learn", "Isolation Forest", "Kafka", "InfluxDB", "FastAPI"],
    architecture: "Transaction Queue -> Kafka Streamer -> Isolation Forest Model -> Real-time Alerts Hook -> InfluxDB Metrics",
    challenges: "Handling extreme class imbalances (less than 0.1% fraudulent records) without high false positive rates.",
    modules: ["Kafka Transaction Ingester", "SMOTE Class Balance Vectorizer", "Isolation Forest Classifier Core", "Fraud Risk Operations Desk"],
    githubUrl: "https://github.com/Hellthefox808/fraud-detection-isolation-forest"
  },
  {
    id: "bp-109",
    title: "Heart Disease Risk Predictor",
    category: "Data Science & Analytics",
    description: "Predict cardiovascular risks and patient health outcomes by running multi-variable clinical metrics through predictive classification models.",
    techStack: ["Python", "Scikit-Learn", "XGBoost", "Pandas", "Flask", "React.js"],
    architecture: "Clinical Metrics Form -> XGBoost Binary Classifier -> SHAP Explainer API -> React Health Risk HUD",
    challenges: "Limiting false negatives to guarantee clinical safety while maintaining high predictive precision.",
    modules: ["Clinical Form Input Matrix", "XGBoost Classifier Core", "SHAP Diagnostic Explainer", "Patient Risk Factor Checklist"],
    githubUrl: "https://github.com/Hellthefox808/heart-disease-predictor"
  },
  {
    id: "bp-110",
    title: "Crop Yield & Climate Predictor",
    category: "Data Science & Analytics",
    description: "Analyze regional weather variables, historical crop indexes, and soil metrics to forecast agricultural yields and automate irrigation schedules.",
    techStack: ["Python", "Random Forest", "Pandas", "FastAPI", "Leaflet.js"],
    architecture: "Geo-Climate CSV -> Random Forest Regressor -> Irrigation Schedule Generator -> API -> Mobile Map Visuals",
    challenges: "Integrating highly fragmented, localized soil sensors with satellite weather feeds.",
    modules: ["Climate Historical Data Ingester", "Random Forest Yield Estimator", "Irrigation Scheduler Engine", "Geo-Spatial Leaflet Map UI"],
    githubUrl: "https://github.com/Hellthefox808/crop-yield-predictor"
  },

  // ==========================================
  // 8. CLOUD & DEVOPS AUTOMATION (5 Projects)
  // ==========================================
  {
    id: "bp-111",
    title: "Multi-Cloud Monitoring Dashboard",
    category: "Cloud & DevOps Automation",
    description: "Track and aggregate vital telemetry stats, CPU/memory usages, and network ingress/egress across multiple cloud providers in a single console.",
    techStack: ["Go", "AWS SDK", "Azure SDK", "Prometheus", "Grafana", "React.js"],
    architecture: "AWS/Azure CloudWatch APIs -> Go Telemetry Aggregator -> Prometheus Time-Series DB -> Grafana Alerts API -> React Dashboard",
    challenges: "Unifying wildly divergent metric payloads and schema definitions across AWS, GCP, and Azure.",
    modules: ["Multi-Cloud Telemetry Ingester", "Prometheus Metrics Exporter", "Dynamic Alert Policy Engine", "Unified Telemetry Graph HUD"],
    githubUrl: "https://github.com/Hellthefox808/multi-cloud-dashboard"
  },
  {
    id: "bp-112",
    title: "Serverless URL Shortener",
    category: "Cloud & DevOps Automation",
    description: "An ultra-scalable, serverless link shortener that handles millions of redirects with near-zero latency and minimal operating costs.",
    techStack: ["Node.js", "AWS Lambda", "AWS API Gateway", "DynamoDB", "CloudFront"],
    architecture: "CloudFront CDN -> API Gateway -> Lambda Redirector -> DynamoDB Lookup -> Cache Headers",
    challenges: "Optimizing cold start latencies of serverless workers to keep redirection speeds sub-100ms.",
    modules: ["Shortlink Creator Portal", "Lambda Redirection Worker", "DynamoDB Schema Optimizer", "CloudFront Cache Configurator"],
    githubUrl: "https://github.com/Hellthefox808/serverless-url-shortener"
  },
  {
    id: "bp-113",
    title: "Automated CI/CD Pipeline Generator",
    category: "Cloud & DevOps Automation",
    description: "Dynamically generate and provision completely configured, hardened CI/CD pipelines and IaC files based on git repositories and target platforms.",
    techStack: ["Node.js", "Docker", "Terraform", "GitHub Actions SDK", "React.js"],
    architecture: "Git URL -> Template Parser -> Dockerized Terraform Builder -> YAML Workflow Configurator -> Push to Repo",
    challenges: "Hardening CI/CD variables and protecting API secrets from being committed as plaintext configurations.",
    modules: ["Repo Architecture Analyzer", "Terraform IaC Generator Engine", "GitHub Actions Workflow Compiler", "Security Secrets Hardener"],
    githubUrl: "https://github.com/Hellthefox808/cicd-pipeline-generator"
  },
  {
    id: "bp-114",
    title: "Cloud-Based Online IDE & Sandbox",
    category: "Cloud & DevOps Automation",
    description: "An isolated, browser-based coding platform that spawns dynamic containerized sandboxes for executing code securely in real-time.",
    techStack: ["Node.js", "Docker", "Kubernetes", "Xterm.js", "Socket.io", "React.js"],
    architecture: "Code Editor -> Socket.io Terminal stream -> K8s Isolated Pod Spawner -> Docker Sandbox -> Output stream",
    challenges: "Preventing infinite loop resource exhaustion and shell escape exploits inside the sandboxed Docker pods.",
    modules: ["Interactive Code Playground", "Kubernetes Container Spawner API", "Socket.io Terminal Bridge", "Sandbox Resource Monitor"],
    githubUrl: "https://github.com/Hellthefox808/cloud-online-ide"
  },
  {
    id: "bp-115",
    title: "AI Server Health & Log Analyzer",
    category: "Cloud & DevOps Automation",
    description: "Monitor production logs in real-time, detecting anomalies and predicting potential VM failures using machine learning classification.",
    techStack: ["Go", "ELK Stack", "PyTorch", "gRPC", "React.js"],
    architecture: "VM Filebeat Logs -> Logstash Ingester -> PyTorch Log Anomaly Classifier -> gRPC Alerts Dispatcher -> React Alert Desk",
    challenges: "Scanning high-throughput multi-gigabyte log lines without creating CPU overhead on the host instances.",
    modules: ["gRPC Log Streaming Client", "Logstash Regex Parser Node", "PyTorch Anomaly Predictor Core", "VM Operations Dashboard UI"],
    githubUrl: "https://github.com/Hellthefox808/server-health-log-analyzer"
  },

  // ==========================================
  // 9. MARTECH & B2B FUNNELS (5 Projects)
  // ==========================================
  {
    id: "bp-116",
    title: "AI-Powered Sales Funnel Analyzer",
    category: "MarTech & B2B Funnels",
    description: "Visualize complex sales pipelines and use machine learning to score prospects, predict conversions, and identify funnel bottlenecks.",
    techStack: ["React.js", "D3.js", "Node.js", "Express.js", "Scikit-Learn", "PostgreSQL"],
    architecture: "CRM Webhook -> Node Parser -> DQL Lead Aggregator -> Scikit-Learn Conversion Model -> D3 Funnel Map",
    challenges: "Mapping historical non-linear multi-touch B2B buyer journeys into clear conversion attribution lines.",
    modules: ["D3 Interactive Funnel Map", "Predictive Conversion Engine", "CRM API Webhook Gate", "Funnel Bottleneck Diagnostics Panel"],
    githubUrl: "https://github.com/Hellthefox808/sales-funnel-analyzer"
  },
  {
    id: "bp-117",
    title: "Sentiment Analysis Listening Tool",
    category: "MarTech & B2B Funnels",
    description: "Scrape and analyze brand mentions, product reviews, and trending hashtags from social media feeds in real-time to compute brand health scores.",
    techStack: ["Node.js", "Puppeteer", "Spacy", "InfluxDB", "React.js", "Socket.io"],
    architecture: "Puppeteer Web Scraper -> Socket.io stream -> Spacy Sentiment Node -> InfluxDB time-series logs -> React HUD",
    challenges: "Dealing with complex language variables like sarcasm, brand nickname ambiguity, and scraper rate-limiting blocks.",
    modules: ["Puppeteer Headless Scraper Array", "NLP Sentiment Classifier Node", "Socket.io Brand Streamer", "Historical Brand Health Dashboard"],
    githubUrl: "https://github.com/Hellthefox808/social-listening-sentiment"
  },
  {
    id: "bp-118",
    title: "B2B Competitor Backlink Scraper",
    category: "MarTech & B2B Funnels",
    description: "Analyze and archive competitor domain link strategies, generating automated SEO audit maps to identify high-value backlink opportunities.",
    techStack: ["Python", "Scrapy", "Cheerio", "Neo4j", "FastAPI", "React.js"],
    architecture: "Seed URL -> Scrapy Recursive Crawler -> FastAPI Graph Converter -> Neo4j Graph Database -> React Matrix Map",
    challenges: "Managing large crawl depths and recursive redirect logic without being blocked by anti-bot firewalls.",
    modules: ["Scrapy Distributed Link Crawler", "Graph Relationship Mapper", "SEO Opportunity Ranking Engine", "Competitor Comparison HUD"],
    githubUrl: "https://github.com/Hellthefox808/seo-backlink-scraper"
  },
  {
    id: "bp-119",
    title: "Automated Cart Abandonment Sequence",
    category: "MarTech & B2B Funnels",
    description: "Detect cart abandonments on e-commerce storefronts, trigger personalized follow-ups, and distribute dynamically scored discount vouchers.",
    techStack: ["React.js", "Node.js", "Express.js", "Redis", "Twilio SMS", "Nodemailer", "MongoDB"],
    architecture: "Cart Timeout Trigger -> Redis Queue Tracker -> Coupon Score Engine -> SMS/Email Sender -> MongoDB ledger",
    challenges: "Syncing checkout abandoned timers across guest browser tabs without causing spammy notification overlaps.",
    modules: ["Checkout Event Webhook Gateway", "Redis Cart Expiry Queue Manager", "Dynamic Discount Score Engine", "Omnichannel Notification Dispatcher"],
    githubUrl: "https://github.com/Hellthefox808/cart-abandonment-sequence"
  },
  {
    id: "bp-120",
    title: "B2B Client Persona Generator",
    category: "MarTech & B2B Funnels",
    description: "Sift through sales leads and customer CRM contacts, automatically building comprehensive client personas and targeting criteria using AI.",
    techStack: ["Python", "FastAPI", "Gemini API", "PostgreSQL", "React.js"],
    architecture: "CRM Contacts Ingestion -> Feature Aggregator -> Gemini LLM Pipeline -> Structured Persona JSON -> React Persona Visualizer",
    challenges: "Synthesizing unstructured, noisy notes from sales calls into clean, actionable, enterprise-wide targeting filters.",
    modules: ["CRM Leads Direct Importer", "Sales Notes Context Aggregator", "Gemini Persona Builder Node", "Interactive Persona Profile Cards"],
    githubUrl: "https://github.com/Hellthefox808/client-persona-generator"
  }
];
