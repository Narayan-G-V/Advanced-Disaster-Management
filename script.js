/****************==========================================================
   ARES (Advanced Response & Emergency System) STATE & CONTROL ENGINE
   ==========================================================================****************/

// Global Localization Dictionary
const translations = {
  en: {
    monitor_title: "Live Safety Dashboard",
    monitor_subtitle: "See what's happening right now — sensor readings, active alerts, and emergency updates at a glance.",
    threat_level: "Current Safety Level",
    active_threats: "Reported Incidents",
    deployed_volunteers: "Rescue Teams Active",
    shelter_occupancy: "Safe Shelters",
    system_stable: "Everything Normal",
    system_watch: "Monitoring Dangers",
    system_critical: "EMERGENCY ALERT",
    sensor_seismic: "Earthquake Sensor",
    sensor_toxic: "Gas Leak Sensor",
    sensor_radiation: "Radiation Sensor",
    sensor_wind: "Wind Speed Sensor",
    alert_logs: "Recent Alerts",
    map_projection: "Area Radar View",
    full_screen: "Fullscreen",
    tracked_nodes: "Tracked Nodes:",
    evacuation_route: "Routing State:",
    gps_accuracy: "Geo-Precision Limit:",
    ai_title: "AI Predictor Engine",
    ai_subtitle: "Automated hazard modeling, disaster forecasting, and warning vector calculations.",
    cat_natural: "Natural Hazards",
    cat_biological: "Biological Threats",
    cat_industrial: "Technological Hazards",
    cat_environmental: "Climate Hazards",
    cat_social: "Social & Public Risks",
    probability_index: "Danger Probability",
    warning_state: "Alert Classification",
    forecast_onset: "Forecast Onset",
    run_simulation: "Execute Prediction Simulation",
    gis_title: "Interactive GIS Evacuation Map",
    gis_subtitle: "Tactical coordinate grids, active hazard tracking vectors, safe-shelter beacons, and live evacuations routing.",
    tactical_view: "Interactive Vector Layer",
    overlay_grid: "Overlay Grid",
    clear_flags: "Clear Flags",
    shelter_beacons: "Safe Haven Shelters",
    map_interaction_info: "Interactive Map: Click anywhere on the grid to deploy a Rescue Volunteer Squad, or create citizen hazard pins!",
    volunteer_title: "Volunteer & Rescue Coordination Board",
    volunteer_subtitle: "Dispatch tactical incident response units, track squad milestones, and manage shelter capacities.",
    dispatch_console: "Incident Dispatch Terminal",
    select_incident: "Select Active Incident",
    assign_squad: "Assign Incident Squad",
    objective_type: "Mission Objective Type",
    launch_squad: "LAUNCH TACTICAL DISPATCH",
    active_missions: "Active Rescue Missions",
    file_citizen_report: "Citizen Hazard Incident Sighting",
    sighting_hazard_type: "Hazard Dimension Type",
    sighting_severity: "Sighting Threat Level",
    sighting_location: "Estimated Grid Coordinates (X, Y)",
    sighting_description: "Description / Observational Log",
    submit_sighting: "SUBMIT INCIDENT REPORT",
    sos_panic_station: "High-Priority SOS Distress Beacon",
    sos_warning_info: "Activating the distress beacon will immediately broadcast your coordinates to all available command nodes and trigger red alert cycles.",
    radio_frequencies: "Emergency Radio Waves Simulator",
    radio_transceiver: "Tactical Mesh Transceiver",
    academy_title: "ARES Training Academy & Library",
    academy_subtitle: "Master tactical preparedness operations and validate emergency responses through graded training tests.",
    readiness_milestone: "Milestone: Complete training tests to achieve Director rank.",
    academy_xp: "Academy XP",
    quizzes_graded: "Grades Secured",
    launch_academy: "Launch Academy",
    start_test: "Start Test",
    kit_title: "Emergency Survival Kit Builder",
    kit_subtitle: "Pack customized high-priority supply modules. Reaching 100% packing density increases command readiness.",
    kit_water: "Water Hydration",
    kit_food: "Nutrition Supply",
    kit_medical: "Medical Gear",
    kit_comm: "Wireless Comm",
    kit_tools: "Tactical Tools",
    kit_clothing: "Apparel Module",
    kit_shelter: "Thermal Shelter",
    kit_hygiene: "Hygiene Pack",
    kit_docs: "Digital Docs",
    kit_money: "Currency Ledger",
    kit_packing_density: "Supply Density Status",
    analytics_title: "My Learning Dashboard",
    analytics_subtitle: "See how much you've learned, what you've completed, and where you can improve — all in simple terms.",
    chart_threat_frequency: "Threat Vectors Log",
    chart_volunteer_response: "Response Intervals",
    chart_hazard_distribution: "Regional Alert Densities",
    admin_parameters: "System Settings",
    ai_sensitivity: "AI Prediction Sensitivity",
    iot_polling: "IoT Telemetry Poll Frequency",
    auto_evac: "Auto-Evacuation Triggers",
    phone_appName: "SafeCampus SOS",
    phone_status: "Mesh Connectivity: Active",
    phone_broadcast_beacon: "Distress GPS Beacon",
    phone_report_sighting: "File Sighting Report",
    phone_find_shelters: "Safe Route Map",
    phone_all_safe: "All Systems Nominal",
    back_to_academy: "Back to Academy Hub",
    mark_completed: "Mark as Completed"
  },
  es: {
    monitor_title: "Tablero de Seguridad en Vivo",
    monitor_subtitle: "Vea lo que está sucediendo en este momento: lecturas de sensores, alertas activas y actualizaciones de emergencia de un vistazo.",
    threat_level: "Nivel de Seguridad Actual",
    active_threats: "Incidentes Reportados",
    deployed_volunteers: "Equipos de Rescate Activos",
    shelter_occupancy: "Refugios Seguros",
    system_stable: "Todo Normal",
    system_watch: "Monitoreando Peligros",
    system_critical: "ALERTA DE EMERGENCIA",
    sensor_seismic: "Sensor de Terremotos",
    sensor_toxic: "Sensor de Fugas de Gas",
    sensor_radiation: "Sensor de Radiación",
    sensor_wind: "Sensor de Velocidad del Viento",
    alert_logs: "Alertas Recientes",
    map_projection: "Vista de Radar del Área",
    full_screen: "Pantalla Completa",
    tracked_nodes: "Nodos Rastreados:",
    evacuation_route: "Estado de Enrutamiento:",
    gps_accuracy: "Límite de Precisión Geográfica:",
    ai_title: "Motor Predictivo de IA",
    ai_subtitle: "Modelado de peligros automatizado, previsión de desastres y cálculos de vectores de alerta.",
    cat_natural: "Peligros Naturales",
    cat_biological: "Amenazas Biológicas",
    cat_industrial: "Riesgos Tecnológicos",
    cat_environmental: "Peligros Climáticos",
    cat_social: "Riesgos Públicos",
    probability_index: "Probabilidad de Peligro",
    warning_state: "Clasificación de Alerta",
    forecast_onset: "Inicio Previsto",
    run_simulation: "Ejecutar Simulación de Predicción",
    gis_title: "Mapa de Evacuación GIS Interactivo",
    gis_subtitle: "Cuadrículas de coordenadas tácticas, vectores de peligro activo, balizas y enrutamiento en vivo.",
    tactical_view: "Capa de Vector Interactivo",
    overlay_grid: "Mostrar Cuadrícula",
    clear_flags: "Limpiar Balizas",
    shelter_beacons: "Refugios de Emergencia",
    map_interaction_info: "Mapa Interactivo: ¡Haga clic en la cuadrícula para desplegar rescatistas o crear alertas ciudadanas!",
    volunteer_title: "Coordinación de Rescate y Voluntarios",
    volunteer_subtitle: "Despliegue unidades de respuesta táctica, siga misiones y gestione capacidades de refugio.",
    dispatch_console: "Terminal de Despacho de Incidentes",
    select_incident: "Seleccionar Incidente Activo",
    assign_squad: "Asignar Escuadrón de Rescate",
    objective_type: "Objetivo de la Misión",
    launch_squad: "INICIAR DESPACHO TÁCTICO",
    active_missions: "Misiones de Rescate Activas",
    file_citizen_report: "Reportar Avistamiento de Peligro",
    sighting_hazard_type: "Tipo de Peligro",
    sighting_severity: "Nivel de Amenaza",
    sighting_location: "Coordenadas Estimadas (X, Y)",
    sighting_description: "Bitácora / Descripción del Incidente",
    submit_sighting: "ENVIAR REPORTE DE INCIDENTE",
    sos_panic_station: "Baliza de Auxilio SOS Prioritaria",
    sos_warning_info: "La activación de la baliza transmitirá sus coordenadas inmediatamente y activará alarmas críticas.",
    radio_frequencies: "Simulador de Ondas de Radio",
    radio_transceiver: "Transmisor de Red Táctica",
    academy_title: "Academia de Entrenamiento ARES",
    academy_subtitle: "Domine operaciones de preparación táctica y valide respuestas de emergencia mediante exámenes.",
    readiness_milestone: "Hito: Complete las evaluaciones para alcanzar el rango de Director.",
    academy_xp: "XP de Academia",
    quizzes_graded: "Exámenes Aprobados",
    launch_academy: "Iniciar Academia",
    start_test: "Iniciar Examen",
    kit_title: "Constructor de Kit de Emergencia",
    kit_subtitle: "Empaque suministros prioritarios. Llegar al 100% de empaque aumenta la preparación general.",
    kit_water: "Hidratación y Agua",
    kit_food: "Nutrición y Alimentos",
    kit_medical: "Kit Médico",
    kit_comm: "Comunicaciones de Radio",
    kit_tools: "Herramientas Tácticas",
    kit_clothing: "Módulo de Ropa",
    kit_shelter: "Refugio Térmico",
    kit_hygiene: "Kit de Higiene",
    kit_docs: "Documentación Digital",
    kit_money: "Divisas de Reserva",
    kit_packing_density: "Densidad de Suministros",
    analytics_title: "Mi Tablero de Aprendizaje",
    analytics_subtitle: "Vea cuánto ha aprendido, qué ha completado y dónde puede mejorar, todo en términos sencillos.",
    chart_threat_frequency: "Historial de Vectores de Amenaza",
    chart_volunteer_response: "Intervalos de Respuesta",
    chart_hazard_distribution: "Densidades Regionales de Alerta",
    admin_parameters: "Ajustes del Sistema",
    ai_sensitivity: "Sensibilidad de IA",
    iot_polling: "Frecuencia de Telemetría",
    auto_evac: "Despacho Automático de Balizas",
    phone_appName: "SOS SafeCampus",
    phone_status: "Conexión de Red: Activa",
    phone_broadcast_beacon: "Transmitir Baliza GPS",
    phone_report_sighting: "Reportar Peligro en Vivo",
    phone_find_shelters: "Mapa de Rutas Seguras",
    phone_all_safe: "Todos los Sistemas Nominales",
    back_to_academy: "Volver a la Academia",
    mark_completed: "Marcar como Completado"
  },
  vi: {
    monitor_title: "Bảng Điều Khiển An Toàn Trực Tiếp",
    monitor_subtitle: "Xem những gì đang xảy ra ngay bây giờ — chỉ số cảm biến, cảnh báo hoạt động và cập nhật khẩn cấp trong nháy mắt.",
    threat_level: "Mức Độ An Toàn Hiện Tại",
    active_threats: "Sự Cố Được Báo Cáo",
    deployed_volunteers: "Đội Cứu Hộ Đang Hoạt Động",
    shelter_occupancy: "Trạm Trú Ẩn An Toàn",
    system_stable: "Mọi Thứ Bình Thường",
    system_watch: "Đang Theo Dõi Nguy Hiểm",
    system_critical: "CẢNH BÁO KHẨN CẤP",
    sensor_seismic: "Cảm Biến Động Đất",
    sensor_toxic: "Cảm Biến Rò Rỉ Khí Ga",
    sensor_radiation: "Cảm Biến Bức Xạ",
    sensor_wind: "Cảm Biến Tốc Độ Gió",
    alert_logs: "Cảnh Báo Gần Đây",
    map_projection: "Xem Radar Khu Vực",
    full_screen: "Toàn Màn Hình",
    tracked_nodes: "Số Nút Kết Nối:",
    evacuation_route: "Trạng Thái Định Tuyến:",
    gps_accuracy: "Giới Hạn Sai Số Định Vị:",
    ai_title: "Công Cụ Dự Đoán AI",
    ai_subtitle: "Mô hình hóa mối nguy hại tự động, dự báo thiên tai và tính toán vector cảnh báo.",
    cat_natural: "Hiểm Họa Thiên Nhiên",
    cat_biological: "Mối Đe Dọa Sinh Học",
    cat_industrial: "Tai Nạn Công Nghệ",
    cat_environmental: "Hiểm Họa Khí Hậu",
    cat_social: "Rủi Ro Công Cộng & Xã Hội",
    probability_index: "Xác Suất Nguy Hiểm",
    warning_state: "Phân Loại Cảnh Báo",
    forecast_onset: "Thời Gian Bùng Phát",
    run_simulation: "Chạy Mô Phỏng Dự Đoán AI",
    gis_title: "Bản Đồ Định Tuyến GIS Tương Tác",
    gis_subtitle: "Hệ thống tọa độ chiến thuật, theo dõi mối nguy hại, định vị trạm cứu hộ và thoát hiểm khẩn cấp.",
    tactical_view: "Lớp Vector Tương Tác",
    overlay_grid: "Hiện Lưới Tọa Độ",
    clear_flags: "Xóa Điểm Đánh Dấu",
    shelter_beacons: "Trạm Trú Ẩn An Toàn",
    map_interaction_info: "Bản đồ tương tác: Click bất kỳ trên lưới để điều động Đội Cứu Hộ hoặc tạo cảnh báo hiểm họa!",
    volunteer_title: "Điều Phối Lực Lượng Cứu Hộ",
    volunteer_subtitle: "Điều động các đội phản ứng nhanh, theo dõi tiến độ nhiệm vụ cứu nạn và quản lý sức chứa trạm trú ẩn.",
    dispatch_console: "Bảng Điều Phối Cứu Hộ Khẩn Cấp",
    select_incident: "Chọn Sự Cố Đang Hoạt Động",
    assign_squad: "Giao Đội Cứu Hộ Đảm Nhận",
    objective_type: "Loại Mục Tiêu Nhiệm Vụ",
    launch_squad: "ĐIỀU ĐỘNG ĐỘI PHẢN ỨNG NHANH",
    active_missions: "Nhiệm Vụ Cứu Nạn Đang Thực Hiện",
    file_citizen_report: "Khai Báo Điểm Sự Cố Sighting",
    sighting_hazard_type: "Loại Hiểm Họa Sighting",
    sighting_severity: "Mức Độ Nghiêm Trọng",
    sighting_location: "Tọa Độ Ước Tính (X, Y)",
    sighting_description: "Mô Tả / Nhật Ký Quan Sát",
    submit_sighting: "GỬI BÁO CÁO SỰ CỐ",
    sos_panic_station: "Phát Tín Hiệu Khẩn Cấp SOS",
    sos_warning_info: "Kích hoạt tín hiệu khẩn cấp sẽ ngay lập tức phát sóng tọa độ của bạn và kích hoạt chuông cảnh báo đỏ.",
    radio_frequencies: "Mô Phỏng Sóng Vô Tuyến Khẩn Cấp",
    radio_transceiver: "Hệ Thống Phát Sóng Tactical Mesh",
    academy_title: "Học Viện Đào Tạo Cứu Hộ ARES",
    academy_subtitle: "Làm chủ các kỹ năng chuẩn bị và ứng phó khẩn cấp qua các bài kiểm tra thực tiễn.",
    readiness_milestone: "Cột mốc: Hoàn thành kiểm tra để đạt cấp Chỉ Huy Trưởng.",
    academy_xp: "Điểm XP Học Viện",
    quizzes_graded: "Bài Thi Đã Đạt",
    launch_academy: "Bắt Đầu Bài Học",
    start_test: "Bắt Đầu Bài Thi",
    kit_title: "Trình Xây Dựng Bộ Dụng Cụ Sinh Tồn",
    kit_subtitle: "Chuẩn bị các module nhu yếu phẩm. Đạt 100% tỷ lệ chuẩn bị giúp nâng cao độ sẵn sàng.",
    kit_water: "Nước Uống & Hydration",
    kit_food: "Nhu Yếu Phẩm Dinh Dưỡng",
    kit_medical: "Thiết Bị Y Tế",
    kit_comm: "Bộ Đàm Vô Tuyến",
    kit_tools: "Công Cụ Đa Năng",
    kit_clothing: "Module Trang Phục",
    kit_shelter: "Lều Tránh Trú Nhiệt",
    kit_hygiene: "Đồ Vệ Sinh Cá Nhân",
    kit_docs: "Giấy Tờ Lưu Trữ Số",
    kit_money: "Nguồn Tiền Dự Phòng",
    kit_packing_density: "Độ Đầy Bộ Dụng Cụ",
    analytics_title: "Tiến Trình Học Tập Của Tôi",
    analytics_subtitle: "Xem bạn đã học được bao nhiêu, những gì đã hoàn thành và nơi bạn có thể cải thiện — tất cả bằng các thuật ngữ đơn giản.",
    chart_threat_frequency: "Biểu Đồ Xu Hướng Hiểm Họa",
    chart_volunteer_response: "Khoảng Thời Gian Phản Ước",
    chart_hazard_distribution: "Phân Bố Cảnh Báo Vùng",
    admin_parameters: "Cài Đặt Hệ Thống",
    ai_sensitivity: "Độ Nhạy Phân Tích AI",
    iot_polling: "Tần Suất Đọc Cảm Biến IoT",
    auto_evac: "Tự Động Kích Hoạt Cứu Hộ",
    phone_appName: "SafeCampus SOS",
    phone_status: "Kết Nối Lưới Vô Tuyến: Hoạt Động",
    phone_broadcast_beacon: "Phát Tín Hiệu Định Vị GPS",
    phone_report_sighting: "Báo Cáo Sự Cố Khẩn Cấp",
    phone_find_shelters: "Xem Lộ Trình An Toàn",
    phone_all_safe: "Tất Cả Hệ Thống Bình Thường",
    back_to_academy: "Quay Lại Học Viện",
    mark_completed: "Đánh Dấu Hoàn Thành"
  },
  hi: {
    monitor_title: "लाइव सुरक्षा डैशबोर्ड",
    monitor_subtitle: "देखें कि अभी क्या हो रहा है — सेंसर रीडिंग, सक्रिय अलर्ट और आपातकालीन अपडेट एक नज़र में।",
    threat_level: "वर्तमान सुरक्षा स्तर",
    active_threats: "रिपोर्ट की गई घटनाएं",
    deployed_volunteers: "सक्रिय बचाव दल",
    shelter_occupancy: "सुरक्षित आश्रय स्थल",
    system_stable: "सब कुछ सामान्य है",
    system_watch: "खतरों की निगरानी",
    system_critical: "आपातकालीन चेतावनी",
    sensor_seismic: "भूकंप सेंसर",
    sensor_toxic: "गैस रिसाव सेंसर",
    sensor_radiation: "विकिरण सेंसर",
    sensor_wind: "हवा की गति का सेंसर",
    alert_logs: "हालिया अलर्ट",
    map_projection: "क्षेत्रीय रडार दृश्य",
    full_screen: "पूर्ण स्क्रीन",
    tracked_nodes: "ट्रैक किए गए नोड्स:",
    evacuation_route: "रूटिंग स्थिति:",
    gps_accuracy: "जियो-सटीकता सीमा:",
    ai_title: "एआई भविष्यवक्ता इंजन",
    ai_subtitle: "स्वचालित खतरा मॉडलिंग, आपदा पूर्वानुमान, और चेतावनी वेक्टर गणना।",
    cat_natural: "प्राकृतिक खतरे",
    cat_biological: "जैविक खतरे",
    cat_industrial: "तकनीकी खतरे",
    cat_environmental: "जलवायु खतरे",
    cat_social: "सार्वजनिक जोखिम",
    probability_index: "खतरे की संभावना",
    warning_state: "चेतावनी वर्गीकरण",
    forecast_onset: "पूर्वानुमान शुरुआत",
    run_simulation: "पूर्वानुमान सिमुलेशन चलाएं",
    gis_title: "इंटरैक्टिव जीआईएस मानचित्र",
    gis_subtitle: "रणनीतिक समन्वय ग्रिड, सक्रिय खतरा ट्रैकिंग, सुरक्षित आश्रय बीकन और लाइव निकासी मार्ग।",
    tactical_view: "इंटरैक्टिव वेक्टर परत",
    overlay_grid: "ग्रिड ओवरले",
    clear_flags: "झंडे साफ करें",
    shelter_beacons: "सुरक्षित आश्रय स्थल",
    map_interaction_info: "इंटरैक्टिव मानचित्र: बचाव दल को तैनात करने या नागरिक खतरा पिन बनाने के लिए ग्रिड पर कहीं भी क्लिक करें!",
    volunteer_title: "स्वयंसेवक और बचाव समन्वय",
    volunteer_subtitle: "सामरिक प्रतिक्रिया इकाइयों को तैनात करें, मिशनों को ट्रैक करें और आश्रय क्षमताओं का प्रबंधन करें।",
    dispatch_console: "घटना प्रेषण टर्मिनल",
    select_incident: "सक्रिय घटना का चयन करें",
    assign_squad: "बचाव दल सौंपें",
    objective_type: "मिशन उद्देश्य प्रकार",
    launch_squad: "सामरिक प्रेषण शुरू करें",
    active_missions: "सक्रिय बचाव मिशन",
    file_citizen_report: "नागरिक खतरा रिपोर्ट दर्ज करें",
    sighting_hazard_type: "खतरे का प्रकार",
    sighting_severity: "खतरे का स्तर",
    sighting_location: "अनुमानित ग्रिड निर्देशांक (X, Y)",
    sighting_description: "विवरण / अवलोकन लॉग",
    submit_sighting: "घटना रिपोर्ट सबमिट करें",
    sos_panic_station: "उच्च प्राथमिकता संकट एसओएस बीकन",
    sos_warning_info: "डिस्ट्रेस बीकन को सक्रिय करने से तुरंत आपके निर्देशांक प्रसारित हो जाएंगे और रेड अलर्ट सक्रिय हो जाएगा।",
    radio_frequencies: "आपातकालीन रेडियो तरंग सिम्युलेटर",
    radio_transceiver: "सामरिक मेश ट्रांसीवर",
    academy_title: "एआरईएस प्रशिक्षण अकादमी",
    academy_subtitle: "सामरिक तैयारी संचालन में महारत हासिल करें और परीक्षाओं के माध्यम से आपातकालीन प्रतिक्रियाओं को सत्यापित करें।",
    readiness_milestone: "मील का पत्थर: निदेशक पद प्राप्त करने के लिए प्रशिक्षण परीक्षण पूरा करें।",
    academy_xp: "अकादमी एक्सपी",
    quizzes_graded: "परीक्षा उत्तीर्ण की",
    launch_academy: "अकादमी शुरू करें",
    start_test: "परीक्षण शुरू करें",
    kit_title: "आपातकालीन जीवन रक्षा किट बिल्डर",
    kit_subtitle: "अनुकूलित आपूर्ति मॉड्यूल पैक करें। 100% पैकिंग घनत्व तक पहुंचने से तत्परता बढ़ती है।",
    kit_water: "जल जलयोजन",
    kit_food: "पोषण आपूर्ति",
    kit_medical: "चिकित्सा गियर",
    kit_comm: "रेडियो संचार",
    kit_tools: "सामरिक उपकरण",
    kit_clothing: "परिधान मॉड्यूल",
    kit_shelter: "थर्मल शेल्टर",
    kit_hygiene: "स्वच्छता पैक",
    kit_docs: "डिजिटल दस्तावेज़",
    kit_money: "रिजर्व मुद्रा",
    kit_packing_density: "आपूर्ति घनत्व स्थिति",
    analytics_title: "मेरी प्रगति डैशबोर्ड",
    analytics_subtitle: "देखें कि आपने कितना सीखा है, आपने क्या पूरा किया है, और आप कहाँ सुधार कर सकते हैं - सब कुछ सरल शब्दों में।",
    chart_threat_frequency: "खतरा इतिहास लॉग",
    chart_volunteer_response: "प्रतिक्रिया अंतराल",
    chart_hazard_distribution: "क्षेत्रीय चेतावनी घनत्व",
    admin_parameters: "सिस्टम सेटिंग्स",
    ai_sensitivity: "एआई संवेदनशीलता",
    iot_polling: "टेलीमेट्री पोल आवृत्ति",
    auto_evac: "स्वचालित बीकन लॉन्च",
    phone_appName: "सेफकैंपस एसओएस",
    phone_status: "मेश कनेक्टिविटी: सक्रिय",
    phone_broadcast_beacon: "डिस्ट्रेस जीपीएस बीकन",
    phone_report_sighting: "सक्रिय खतरा रिपोर्ट दर्ज करें",
    phone_find_shelters: "सुरक्षित रूट मैप देखें",
    phone_all_safe: "सभी प्रणालियाँ सामान्य हैं",
    back_to_academy: "अकादमी हब पर वापस जाएं",
    mark_completed: "पूर्ण के रूप में चिह्नित करें"
  }
};

/***********************
 GLOBAL ARES DATABASES & MOCK VALUES
 ************************/
const hazardData = {
  "Earthquake": {
    category: "natural",
    title: "🌍 Earthquakes & Seismics",
    icon: "fa-house-crack",
    causes: "Undersea tectonic plate friction, active volcanic pressure build-ups, and faults slippage.",
    impacts: "Structural integrity collapse, urban land shifts, tsunamis waves, and major power failures.",
    safeties: "Drop, Cover, and Hold On beneath structurally secure modules. Move away from glass panels or heavy power towers. Pre-pack primary water, first-aid, and radio gears."
  },
  "Flood": {
    category: "natural",
    title: "🌊 Flash Floods",
    icon: "fa-water",
    causes: "Torrential downpours, coastal storm surges, river blockage, and dam failure anomalies.",
    impacts: "Habitation damage, sewage main contamination, transport system gridlock, and high exposure risk.",
    safeties: "Evacuate to elevated topographies immediately. Avoid driving through saturated grid vectors. Disable main electrical breakers if safe."
  },
  "Chemical Spill": {
    category: "industrial",
    title: "🧪 Hazardous Chemical Leak",
    icon: "fa-flask-vial",
    causes: "Storage vessel failures, pipeline fractures, cargo collisions, and operator breaches.",
    impacts: "Atmospheric aerosol toxicity, localized soil sterilization, chemical burns, and respiratory trauma.",
    safeties: "Determine wind direction immediately and evacuate upwind. Seal primary ventilation ports if sheltering inside. Flush contaminated dermis with sterile water pools."
  },
  "Pandemic": {
    category: "biological",
    title: "🦠 Outbreaks & Pathogen Risks",
    icon: "fa-biohazard",
    causes: "Zoonotic viral jumps, mutated bacteria spreads, global high-density transits.",
    impacts: "Public health infrastructure collapse, severe morbidity rates, quarantine lockdowns, and social panic.",
    safeties: "Maintain strict high-frequency hand hygiene. Employ N95 respiratory shields in dense zones. Synchronize with public health vaccine nodes."
  },
  "Stampede": {
    category: "social",
    title: "👥 Public Panic & Crowd Crushes",
    icon: "fa-users-rays",
    causes: "Distress rumors in high-occupancy enclosures, narrow exit bottlenecks, and crowd control failure.",
    impacts: "Physical compression asphyxiation, high severe injury rates, and evacuation gridlock.",
    safeties: "Identify primary and secondary exits immediately upon entry. Protect chest capacity by folding arms forward. Move with crowd currents diagonally."
  },
  "Heatwave": {
    category: "environmental",
    title: "🌡️ Thermal Heat Projections",
    icon: "fa-sun-plant-wilt",
    causes: "High-pressure thermal domes, climate change heat peaks, and urban heat absorption indices.",
    impacts: "Grid failure anomalies from high AC cooling, heat strokes, forest wildfires, and crop failure.",
    safeties: "Pre-hydrate persistently. Reduce non-essential outdoor exertions during solar peaks. Maximize usage of localized cooling havens."
  }
};

/**************************************************************************
   ACADEMIC GRADED EVALUATIONS: 100 QUESTIONS DATABASE
   Exactly 20 high-fidelity questions for each of the 5 disaster dimensions
   **************************************************************************/
const quizQuestions = {
  natural: [
    { q: "What is the safest immediate action during an active earthquake indoors?", options: ["Stand near high exterior windows", "Take cover beneath a sturdy desk or table and hold on", "Attempt to run outside while shaking is active", "Enter the nearest elevator shaft"], correct: 1 },
    { q: "What is the primary physical warning sign of an approaching tsunami at the coast?", options: ["Sudden increase in wind speed", "Rapid receding of the ocean shoreline, exposing seabed", "Unusually heavy snowfall", "A double rainbow forming on the horizon"], correct: 1 },
    { q: "Which scientific scale measures the energy magnitude released by an earthquake?", options: ["Mercalli Intensity Scale", "Richter / Moment Magnitude Scale", "Beaufort Scale", "Fujita Scale"], correct: 1 },
    { q: "What does the 'eye' of a cyclone represent?", options: ["The region of maximum destructive winds", "A calm, low-pressure center of the storm", "The outer rainband boundary", "The storm surge epicenter"], correct: 1 },
    { q: "Why is driving through active floodwaters extremely dangerous?", options: ["It might splash mud onto the windshield", "Just 6 inches of moving water can sweep cars off roads", "It violates standard fuel consumption limits", "It is only dangerous for electric vehicles"], correct: 1 },
    { q: "What triggers soil liquefaction during a severe earthquake?", options: ["Excessive direct solar heating", "Saturated loose soil losing strength due to seismic shaking", "Rapid localized chemical spills", "Extreme high-velocity winds"], correct: 1 },
    { q: "Which factor is a primary cause of high slope saturation leading to Landslides?", options: ["Prolonged dry heat drought cycles", "Heavy rainfall overloading soil shear strength", "High-frequency radio wave interference", "Rapid barometric pressure surges"], correct: 1 },
    { q: "What is the 30-30 rule in lightning safety guidelines?", options: ["Count 30 minutes before leaving after a 30-volt shock", "Count 30 seconds between flash and thunder, wait 30 minutes after last strike", "Keep 30 feet away from any indoor electronic appliances", "Keep 30 feet elevation above ground corridors"], correct: 1 },
    { q: "Which geological hazard represents fast-moving currents of hot gas and volcanic matter?", options: ["Lava tube channels", "Pyroclastic flows", "Acid rain aerosols", "Tsunamic wave surges"], correct: 1 },
    { q: "How does the 'Urban Heat Island' effect worsen natural heatwaves?", options: ["By generating artificial wind channels", "Through heat absorption in concrete and asphalt surfaces", "By decreasing localized population densities", "Through high humidity generation from AC units"], correct: 1 },
    { q: "What is the primary indicator of land subsidence or sinkhole formation?", options: ["Rapid surface water evaporation", "Sudden cracking of ground structures and pooling water", "Extreme air pressure increases", "Atmospheric ionization pulses"], correct: 1 },
    { q: "During a severe flood, why should municipal power breakers be switched off?", options: ["To conserve municipal energy grids", "To prevent widespread waterborne electrocution anomalies", "To reset automated IoT sensor telemetry", "To allow emergency radios to connect"], correct: 1 },
    { q: "What is the safest place if caught outdoors during a severe lightning storm?", options: ["Standing under a tall isolated tree", "Lying flat in an open metal shed", "Sheltering inside a hard-topped metal vehicle", "Standing in a shallow pool of water"], correct: 2 },
    { q: "Which storm parameter is measured by the Saffir-Simpson Scale?", options: ["Tornado vortex diameter", "Hurricane wind velocity and damage potential", "Earthquake ground acceleration", "Flood water discharge volume"], correct: 1 },
    { q: "What is a major warning signal of an active volcanic eruption imminent threat?", options: ["Sudden drop in local surface gravity", "Frequent micro-earthquakes and venting steam from vents", "Extreme atmospheric ionization shifts", "Rapid high-frequency radio grid failures"], correct: 1 },
    { q: "How can farmers mitigate environmental impacts of severe agricultural Droughts?", options: ["By using high-pressure surface sprayers", "Implementing drip irrigation and rain harvesting networks", "Deepening local ground wells blindly", "Clearing all natural organic vegetation"], correct: 1 },
    { q: "What is the secondary hazard most commonly triggered by major undersea earthquakes?", options: ["Volcanic pyroclastic flow surges", "Tsunami waves propagation", "Localized acid rain precipitation", "Thermal dome heatwaves"], correct: 1 },
    { q: "What audible warning indicates an active landslide is moving on a slope?", options: ["A high-pitched chemical whistling sound", "Loud cracking trees and grinding rocks sounds", "Extreme low-frequency sonic hum", "Sudden quietness across wildlife"], correct: 1 },
    { q: "Where is the safest place during an active tornado warning if no basement is available?", options: ["An interior room on the lowest floor, away from windows", "A large open windowed garage bay", "Standing on the second-story balcony", "Inside a mobile modular home unit"], correct: 0 },
    { q: "Why are coastal storm surges exceptionally dangerous during cyclones?", options: ["They decrease the water salinity ratios", "They cause massive rapid inundation of low-lying coastal land", "They generate high-frequency radio interference", "They only occur during solar eclipses"], correct: 1 }
  ],
  biological: [
    { q: "What represents the scientific definition of a pandemic threat?", options: ["An epidemic spreading across multiple countries or globally", "A localized infection within a single district", "A disease vector jumping between identical animal species", "A bacterial contamination of local crop reserves"], correct: 0 },
    { q: "What is the primary transmission path for highly infectious respiratory viruses?", options: ["Dermal absorption of UV radiation", "Airborne droplets and aerosols from talking or coughing", "Ingesting raw high-sodium water reservoirs", "Direct exposure to localized electronic grid magnetic fields"], correct: 1 },
    { q: "What is the minimum alcohol concentration required for effective hand sanitizers?", options: ["25% Ethyl alcohol", "60% Isopropyl or Ethyl alcohol", "95% Wood denatured alcohol", "10% Pure antiseptic soap"], correct: 1 },
    { q: "What is the primary protection mechanism of N95 particulate respirators?", options: ["Filtering out 95% of non-oily aerosol particles", "Providing absolute supplemental oxygen supply", "Treating active respiratory virus anomalies", "Generating localized air thermal filters"], correct: 0 },
    { q: "What is the operational difference between Quarantine and Isolation?", options: ["Isolation restricts well people; Quarantine restricts sick people", "Quarantine restricts exposed/potentially sick; Isolation separates confirmed sick", "Quarantine is voluntary; Isolation is always legally forced", "Quarantine applies to plants; Isolation applies to humans"], correct: 1 },
    { q: "In epidemiology, what does 'Patient Zero' represent?", options: ["The first cured individual in an outbreak", "The first identified index case in a disease transmission chain", "The hospital bed where testing is centralized", "A hypothetical virus baseline template"], correct: 1 },
    { q: "How is 'Herd Immunity' scientifically achieved in a community?", options: ["When all citizens undergo quarantine simultaneously", "When a threshold percentage is immune via vaccination or recovery", "By purifying all municipal water reserves", "Through complete usage of personal HAZMAT suit gears"], correct: 1 },
    { q: "What represents a 'Zoonotic' pathogen anomaly?", options: ["A virus synthesized entirely in computer chips", "A pathogen capable of jumping from animals to humans", "An infection originating in tropical botanical reserves", "A bacterial cell that only infects metallic items"], correct: 1 },
    { q: "What is the primary biological mechanism of a vaccine dose?", options: ["Directly destroying active bacteria cells inside organs", "Stimulating immune antibody memory against safe antigen proxies", "Providing immediate short-term full physical energy", "Lowering overall body core temperature parameters"], correct: 1 },
    { q: "Why is 'Contact Tracing' essential during an active outbreak event?", options: ["To track geographical path shifts of bird populations", "To identify and notify potentially infected contacts to break chains", "To verify credit histories of emergency volunteers", "To map the layout of localized medical centers"], correct: 1 },
    { q: "What is the standard boiling duration to ensure clean drinking water?", options: ["Keep water at rolling boil for at least 1 full minute", "Boil water until half the volume evaporates", "Boil water for exactly 3 seconds", "Boil water with sodium solutions added"], correct: 0 },
    { q: "What does the 'Incubation Period' of an infectious disease represent?", options: ["The duration it takes to recover fully from infection", "The interval between exposure and first onset of clinical symptoms", "The lifespan of the virus on dry plastic surfaces", "The time required to manufacture targeted vaccine doses"], correct: 1 },
    { q: "Which vector is primarily responsible for transmitting Malaria and Dengue?", options: ["Urban rodent infestations", "Anopheles and Aedes mosquito vectors", "Contaminated dairy agricultural reserves", "Aerosol droplets from infected birds"], correct: 1 },
    { q: "What represents the highest level of biosafety containment lab controls?", options: ["BSL-1 (Basic safety benchmarks)", "BSL-4 (Maximum isolation of dangerous pathogens)", "BSL-10 (Theoretical high security grids)", "BSL-Medical (Standard localized clinic)"], correct: 1 },
    { q: "Why is social distancing of 6 feet (2 meters) advised during respiratory pandemics?", options: ["To prevent electronic magnetic wave interference", "To minimize contact with large respiratory droplets that fall quickly", "To allow medical squads to walk through crowds", "To lower overall urban atmospheric temperatures"], correct: 1 },
    { q: "How can cross-contamination of food supplies be prevented?", options: ["By freezing all foods at identical temperatures", "Separating raw meats from ready-to-eat foods and sanitizing boards", "Using identical work gloves for all ingredients", "Washing raw meats with high-pressure gas streams"], correct: 1 },
    { q: "What is a key warning vector of a waterborne bacterial cholera threat?", options: ["High aerosol wind velocity measurements", "Sudden diarrhea outbreaks linked to contaminated public wells", "Localized radiation sensor spikes", "Increased micro-cracks in concrete structures"], correct: 1 },
    { q: "Which target population is most vulnerable during an active pathogen outbreak?", options: ["High-XP emergency command operators", "Immunocompromised, elderly, and chronic disease patients", "Active volunteer responders wearing respirators", "Children playing in open natural parks"], correct: 1 },
    { q: "What is the purpose of clinical trials before vaccine public rollouts?", options: ["To verify the production cost parameters", "To validate vaccine safety profiles and efficacy rates scientifically", "To register the patent coordinates instantly", "To allow volunteer squads to select branding colors"], correct: 1 },
    { q: "When should an operator wash hands with soap instead of using sanitizer?", options: ["When hands are visibly soiled, greasy, or after chemical exposures", "Only during critical red alarm cycles", "When personal mesh radios are offline", "Only when instructed by the admin panel"], correct: 0 }
  ],
  industrial: [
    { q: "What is the immediate evacuation directive during a major chemical gas leak?", options: ["Move downwind to the lowest available basement grid", "Evacuate upwind to elevated topographies", "Lie flat on the factory floor near safety gates", "Run directly toward central steam boiler systems"], correct: 1 },
    { q: "What information is primary on a Material Safety Data Sheet (MSDS)?", options: ["Factory employee payroll allocations", "Chemical properties, hazard identification, and first-aid measures", "The coordinates mapping of global shipping lanes", "Automated IoT sensor polling frequency values"], correct: 1 },
    { q: "What does the yellow-and-black trifoil hazard symbol represent?", options: ["Biohazard virus containment zones", "Ionizing Radiation hazard presence", "High voltage electrical grid warning", "Toxic combustible gas line coordinates"], correct: 1 },
    { q: "What represents the primary cause of industrial steam boiler explosions?", options: ["Saturated wet fuel mixtures", "Excessive steam over-pressurization exceeding design limits", "Low-frequency radio wave feedback loops", "Minor seismic vibration tremors"], correct: 1 },
    { q: "Why is 'Secondary Containment' critical for industrial liquid storage tanks?", options: ["To double the storage capacity limits", "To catch and contain leaks or spills if primary tank fails", "To prevent direct UV radiation exposure", "To allow automated IoT sensors to dock"], correct: 1 },
    { q: "What is the purpose of taking Potassium Iodide (KI) pills during a nuclear leak?", options: ["To treat active radiation sickness burns", "To saturate the thyroid gland with safe iodine to block radioactive isotopes", "To sanitize drinking water reserves instantly", "To boost the operator's XP levels during crises"], correct: 1 },
    { q: "Why should you avoid toggling light switches if you suspect a gas leak?", options: ["It might blow the localized power fuses", "The electric contacts can create a spark that ignites gas clouds", "It overrides administrative telemetry values", "It shuts off the emergency radio waves instantly"], correct: 1 },
    { q: "What does B.L.E.V.E. stand for in industrial fire safety?", options: ["Basic Liquid Evacuation Valve Engine", "Boiling Liquid Expanding Vapor Explosion", "Boundary Layer Emergency Venting Event", "Beacon Location Emergency Vector Engine"], correct: 1 },
    { q: "What is the primary function of factory emergency shut-off valves?", options: ["To increase fluid velocity grids in emergencies", "To immediately stop the flow of hazardous liquids or gases", "To change the color of the control panels", "To reset the local operator password hashes"], correct: 1 },
    { q: "Which class of fire extinguisher is designed for electrical fires?", options: ["Class A (Water/Wood)", "Class C / Class CO2 (Non-conductive electrical)", "Class D (Combustible metals)", "Class K (Kitchen fats)"], correct: 1 },
    { q: "Why is ventilation critical when operating backup gasoline generators?", options: ["To prevent engine overheating anomalies", "To prevent lethal Carbon Monoxide gas build-ups", "To boost the local mesh radio signal range", "To allow automated sensor telemetry to synchronize"], correct: 1 },
    { q: "What is the first step when discovering an industrial chemical spill?", options: ["Attempt to sweep the liquid into standard drains", "Isolate the area, alert command, and consult MSDS guidelines", "Take photos for citizen report portal submissions", "Call volunteer squads to clean it without PPE"], correct: 1 },
    { q: "What does HAZMAT Level A suit provide?", options: ["Basic splash protection work gloves", "Maximum respiratory and skin isolation from toxic gases and vapor", "Simple thermal space blanket insulation", "N95 level air filtration only"], correct: 1 },
    { q: "What is the primary indicator of a major pipeline rupture threat?", options: ["A sudden increase in grid line water quality", "A rapid drop in pipeline pressure telemetry and visible gas plumes", "Localized ground temperature drops", "Frequent low-frequency radio hums"], correct: 1 },
    { q: "Why are factory fire drills mandatory for site safety?", options: ["To test the alarm siren volume scales", "To establish rapid, orderly exit paths to designated safe assembly points", "To verify that all exit doors remain locked", "To reset the administrative config panels"], correct: 1 },
    { q: "Which gas represents a silent, odorless threat commonly generated in boilers?", options: ["Pure oxygen aerosols", "Carbon Monoxide (CO)", "Hydrogen Sulfide (H2S) with rot-egg odor", "Compressed nitrogen grids"], correct: 1 },
    { q: "What is the main danger of dust accumulation in grain silos?", options: ["It spoils the organic food supplies quickly", "It can trigger highly explosive dust combustion in air", "It blocks automated IoT sensor camera lenses", "It disrupts local mesh communication networks"], correct: 1 },
    { q: "What does a continuous, high-frequency factory siren alarm usually signal?", options: ["The shift change indicator", "Immediate evacuation order for toxic threat containment", "A successful test of the warning grids", "Automatic volunteer squads dispatch"], correct: 1 },
    { q: "How is 'Lockout/Tagout' (LOTO) used to prevent industrial accidents?", options: ["By locking all facility exits during emergencies", "Physically disabling and tagging power switches during machine maintenance", "Restricting entrance coordinates to authorized commanders only", "Tracking volunteer squads GPS positions on GIS maps"], correct: 1 },
    { q: "What is the first action to take if toxic chemicals splash into eyes?", options: ["Rub eyes with clean cloth wipes", "Flush eyes immediately with continuous sterile water for 15-20 minutes", "Apply standard first-aid medical ointments", "Close eyes tightly until medical squads arrive"], correct: 1 }
  ],
  environmental: [
    { q: "How is a 'Defensible Space' created around campus halls to mitigate Wildfires?", options: ["By building high concrete retaining walls", "Clearing all dry brush and dead wood within 30-meters perimeter", "Installing high-pressure water spray grids", "Using electronic ultrasonic animal repellers"], correct: 1 },
    { q: "What does the depletion of the stratospheric Ozone Layer lead to?", options: ["Increased risk of acid rain precipitation", "Elevated levels of harmful solar UV radiation reaching surface", "Rapid drop in global surface water levels", "A decrease in localized air pollution PM2.5"], correct: 1 },
    { q: "Which gases are primarily responsible for generating Acid Rain?", options: ["Carbon Dioxide and Oxygen", "Sulfur Dioxide and Nitrogen Oxides from industrial combustion", "CFCs and Ozone compounds", "Methane and volatile organic VOCs"], correct: 1 },
    { q: "What is the primary environmental hazard associated with plastic waste?", options: ["Generating excessive thermal heat dome indices", "Microplastics polluting aquatic and terrestrial ecosystems", "Attracting high numbers of virus vectors", "Causing localized seismic tremors"], correct: 1 },
    { q: "Why does severe Deforestation lead to high frequencies of Landslides?", options: ["It blocks natural wind channels on slopes", "Removal of tree roots destabilizes soil and increases erosion risks", "It increases local barometric pressure scales", "It attracts high-frequency lightning strikes"], correct: 1 },
    { q: "How does the 'Greenhouse Effect' warm the Earth's atmosphere?", options: ["By generating direct frictional heat from wind currents", "Greenhouse gases absorbing and re-emitting infrared thermal radiation", "Through nuclear reactions inside urban asphalt structures", "By capturing cosmic ray wave emissions"], correct: 1 },
    { q: "What is 'Eutrophication' in freshwater lakes primarily caused by?", options: ["Excessive direct solar heatwaves", "Nutrient runoff (fertilizers) triggering toxic algal blooms", "Acid rain aerosols deposition", "High-frequency motorboat turbine operations"], correct: 1 },
    { q: "Which strategy represents the most sustainable solution for solid organic waste?", options: ["Incinerating all wastes at high temperatures", "Composting to return nutrients to agricultural soil", "Dumping wastes in specialized deep soil wells", "Compressing materials into compact modular building blocks"], correct: 1 },
    { q: "What is the primary cause of global ocean acidification anomalies?", options: ["Large chemical spills from container ships", "Excessive atmospheric Carbon Dioxide (CO2) absorbed by oceans", "Acid rain precipitation over coastal waters", "Melting polar glaciers freshwater diluting salt"], correct: 1 },
    { q: "Why are CFCs banned globally under the Montreal Protocol?", options: ["They cause extreme high-velocity cyclones", "They are highly potent ozone-depleting substances", "They pollute agricultural drinking water reservoirs", "They block automated IoT sensory telemetry"], correct: 1 },
    { q: "What environmental parameter does 'PM2.5' index track?", options: ["Seismic vibration frequency values", "Fine particulate matter in air less than 2.5 micrometers", "Liquid chemical spill concentration ratios", "Ocean tide wave height metrics"], correct: 1 },
    { q: "How does Rainwater Harvesting benefit local municipal water grids?", options: ["By raising local ground humidity indices", "Providing decentralized non-potable supply to reduce grid load", "Preventing local storm surges from rising", "Automatically purifying sewage lines"], correct: 1 },
    { q: "What represent the primary danger of expanding global Desertification?", options: ["Increasing frequency of volcanic eruptions", "Loss of fertile agricultural land and increased dust storms", "High-frequency lightning strikes on open plains", "Rapid drop in global sea level projections"], correct: 1 },
    { q: "Which renewable energy source has the least direct emissions profile?", options: ["Coal and biomass thermal units", "Solar photovoltaic and wind turbine generators", "Backup petroleum gasoline generators", "Heavy wood combustion stoves"], correct: 1 },
    { q: "What is the main environmental consequence of melting polar ice caps?", options: ["Increasing the height of mountain peaks", "Widespread global sea-level rise and coastal flooding threats", "Decreasing overall solar radiation levels", "Creating high-pressure air thermal domes"], correct: 1 },
    { q: "How can soil erosion on steep agricultural hillsides be prevented?", options: ["By clearing all natural grass vegetation", "Implementing terracing, contour farming, and cover crop grids", "Deepening local irrigation ditches blindly", "Applying dense layers of industrial concrete cover"], correct: 1 },
    { q: "What does 'Biodiversity Loss' imply for natural ecosystems?", options: ["An increase in overall pest populations", "Loss of species richness, reducing ecosystem resilience and services", "A drop in local atmospheric temperature indices", "Increased frequency of seismic activity"], correct: 1 },
    { q: "Which material represents the highest recycling efficiency and lifecycle?", options: ["Single-use thin plastic bags", "Infinite recyclability materials like Glass and Aluminum", "Coated paper food packaging boxes", "Heavy synthetic rubber work gloves"], correct: 1 },
    { q: "What is a primary source of nitrogen oxide emissions in urban zones?", options: ["Agricultural composting piles", "Fossil fuel combustion in motor vehicle engines", "Natural volcanic vent discharges", "Evaporation from water treatment plants"], correct: 1 },
    { q: "Why is the preservation of Wetland Ecosystems critical for flood control?", options: ["They speed up water flow to the sea", "They act as natural sponges, absorbing and slowing floodwaters", "They lower localized wind velocities during storms", "They generate high-frequency radio mesh signals"], correct: 1 }
  ],
  social: [
    { q: "What is the primary safety stance if caught in an active crowd crush stampede?", options: ["Sprint directly towards the closest exit wall", "Fold arms in front of chest like a box stance to protect breathing capacity", "Lie flat on the ground immediately to let others pass", "Shout loudly to alert municipal dispatchers"], correct: 1 },
    { q: "If you fall to the ground in a fast-moving crowd stampede, what action is advised?", options: ["Lie flat on your stomach with limbs extended", "Curl into a tight ball, protect your head with hands, and stay alert", "Attempt to grab the legs of passing people", "Scream for rescue squads to deploy immediately"], correct: 1 },
    { q: "What is the Run-Hide-Fight protocol in an active violent threat scenario?", options: ["Run to the roof, Hide near vents, Fight using first-aid kits", "Run away from threat, Hide in secure rooms, Fight only as last resort", "Run to security, Hide in basement, Fight immediately with tools", "Run in circles, Hide in groups, Fight by shouting warnings"], correct: 1 },
    { q: "What should you do if you locate a suspicious unattended package in public?", options: ["Open it to check for hazard dimensions", "Do not touch, evacuate area immediately, and notify emergency services", "Submit a citizen report with coordinates and wait nearby", "Attempt to carry it to the nearest volunteer squad node"], correct: 1 },
    { q: "Why should you silence mobile devices if hiding from an active violent threat?", options: ["To prevent electronic grid interference", "To prevent ringtones or vibration sounds from exposing your location", "To save battery for long-term radio mesh mesh feeds", "To allow emergency notifications to display quietly"], correct: 1 },
    { q: "What is the primary indicator of crowd panic onset in an indoor theater?", options: ["Sudden grid power failure anomalies", "Sudden rushing towards single exits, creating bottlenecks", "High-frequency radio wave distortions", "Wildlife starting to crack trees outside"], correct: 1 },
    { q: "Why is 'Two-Factor Authentication' (2FA) essential for online safety?", options: ["To double the internet connection speeds", "Adding an extra verification layer to block credential hacks", "To allow synchronized backup ledgers to sync fast", "To notify nearby operators of your location coordinates"], correct: 1 },
    { q: "What represents a 'Phishing' social engineering attack?", options: ["A sport event organized by emergency volunteers", "Fraudulent emails or messages mimicking trusted nodes to steal credentials", "A cyber virus that shuts off municipal gas valves", "Using high-frequency sonar sweeps to map campus layouts"], correct: 1 },
    { q: "How can citizens counter false disaster rumors during active crises?", options: ["By reposting all warnings immediately to social feeds", "Verifying information against authorized emergency command channels", "Ignoring all radio mesh updates completely", "Asking family members to guess coordinates"], correct: 1 },
    { q: "What is the purpose of regular facility evacuation drills?", options: ["To verify the emergency siren decibel levels", "To establish automatic exit habits and paths to safe zones", "To show off premium volunteer squads working", "To reset the administrative password parameters"], correct: 1 },
    { q: "What represents a critical component of a family emergency plan?", options: ["A complete map of nearby grocery stores", "Designated out-of-area contacts and safe meeting point locations", "Laminated copies of operator rank certificates", "At least 10 different backup credit cards"], correct: 1 },
    { q: "How does a neighborhood watch system help reduce urban risks?", options: ["By patrolling streets with tactical rescue squads", "Enhancing vigilances and reporting early observational anomalies", "Setting up local municipal water restriction guides", "Monitoring localized seismometer sparklines"], correct: 1 },
    { q: "What is the danger of sharing password keys or biometric hashes?", options: ["It might trigger automated emergency sirens", "Allows hostile actors to hijack command and compromise systems", "It slows down local mesh transceiver chat logs", "It immediately downgrades your academy rank"], correct: 1 },
    { q: "How should an operator navigate a dense crowd flow to reach safety?", options: ["Sprint directly against the crowd force vectors", "Walk calmly and diagonally with the crowd flow towards exits", "Push forward forcefully using both elbows", "Lie down and crawl under peoples' limbs"], correct: 1 },
    { q: "What is the primary goal of public safety 'Triage' during mass events?", options: ["To capture high-quality photos for citizen portal logs", "Categorizing patients based on severity to optimize medical aid", "Verifying that every evacuee has packed a canopy tent", "Determining which volunteer squad has the highest XP"], correct: 1 },
    { q: "Why is maintaining mental calm crucial during a public panic crisis?", options: ["To lower overall body temperature coordinates", "Prevents irrational decisions and facilitates clear directive processing", "To allow mesh transceiver waves to keep stable", "It is only required for high-ranking commanders"], correct: 1 },
    { q: "What represents a key safety guideline when evacuations orders are issued?", options: ["Delay departure to gather all luxury electronic appliances", "Lock property and evacuate immediately along authorized route paths", "Assemble in groups on the center street lines", "Deactivate the mobile phone simulator companion"], correct: 1 },
    { q: "Which digital risk represents hostile actors locking system database files?", options: ["Phishing email filters", "Ransomware cyber intrusions", "Mesh radio signal jamming", "Biometric face-scanner validation bypass"], correct: 1 },
    { q: "What is the first step in responding to a suspicious digital data breach?", options: ["Delete the internet browser history completely", "Isolate compromised networks, reset credentials, and audit logs", "Submit citizen reports to emergency streams", "Re-run the AI prediction models blindly"], correct: 1 },
    { q: "How can a community prepare for potential power grid failures?", options: ["By storing high-pressure industrial gas tanks indoors", "Securing generators, flashlights, non-perishable food, and radio kits", "Clearing all natural trees inside 30-meters perimeter", "Setting up automatic canvas routing grids"], correct: 1 }
  ]
};

const disasterSummaries = {
  "Earthquake": "Sudden ground shaking caused by tectonic movements.",
  "Flood": "Overflow of water onto normally dry land.",
  "Cyclone": "Powerful rotating storm with strong winds and rain.",
  "Tsunami": "Large ocean waves caused by underwater disturbances.",
  "Landslide": "Movement of rock, earth, or debris down a slope.",
  "Heatwave": "Prolonged period of excessively hot weather.",
  "Drought": "Extended period of water supply shortage.",
  "Volcanic Eruption": "Release of magma, ash, and gases from a volcano.",
  "Lightning": "High-voltage electrostatic discharge during storms.",
  "Forest Fire": "Uncontrolled fire in a wooded or grassy area.",
  "Urban Fire": "Uncontrolled fire in city buildings or structures.",
  "Chemical Spill": "Accidental release of hazardous chemical substances.",
  "Industrial Accident": "Disaster occurring within an industrial setting.",
  "Nuclear Accident": "Event involving significant release of radioactivity.",
  "Gas Leak": "Unintended leak of natural gas or other gaseous products.",
  "Cyber Attack": "Malicious attempt to damage or disrupt computer systems.",
  "Pandemic": "Global outbreak of an infectious disease.",
  "Stampede": "Uncontrolled rushing of a crowd causing injuries.",
  "Terror Attack": "Violent act intended to create fear and harm.",
  "Power Grid Failure": "Widespread loss of electrical power supply."
};

// Disaster Categories
const disasterCategories = {
  natural: ["Earthquake", "Flood", "Cyclone", "Tsunami", "Landslide", "Heatwave", "Drought", "Volcanic Eruption", "Lightning"],
  manmade: ["Forest Fire", "Urban Fire", "Chemical Spill", "Industrial Accident", "Nuclear Accident", "Gas Leak", "Cyber Attack", "Pandemic", "Stampede", "Terror Attack", "Power Grid Failure"]
};

let currentFilter = 'all'; // Track current filter: 'all', 'natural', or 'manmade'

/***********************
 EMERGENCY SURVIVAL KIT DATABASE
 ************************/
const kitDatabase = {
  water: [
    "Bottled Water (3-day supply)",
    "Water Purification Tablets",
    "Portable Water Filter",
    "Collapsible Water Container"
  ],
  food: [
    "Canned Food (3-day supply)",
    "Energy / Protein Bars",
    "Dried Fruits & Nuts",
    "Manual Can Opener"
  ],
  medical: [
    "First Aid Kit",
    "Prescription Medications",
    "Pain Relievers (Ibuprofen)",
    "Antiseptic Wipes & Bandages"
  ],
  communication: [
    "Battery-Powered AM/FM Radio",
    "Fully Charged Power Bank",
    "Emergency Whistle",
    "Backup Phone Charger Cable"
  ],
  tools: [
    "Flashlight + Extra Batteries",
    "Multi-Tool / Swiss Army Knife",
    "Duct Tape Roll",
    "Wrench / Pliers (to shut off utilities)"
  ],
  clothing: [
    "Sturdy Closed-Toe Shoes",
    "Rain Jacket / Poncho",
    "Warm Blanket / Sleeping Bag"
  ],
  shelter: [
    "Emergency Mylar Thermal Blanket",
    "Lightweight Tarp / Tent",
    "Plastic Sheeting & Tape (for sealing rooms)"
  ],
  sanitation: [
    "Hand Sanitizer / Soap",
    "Moist Towelettes & Trash Bags",
    "Personal Hygiene Items (toothbrush, etc.)"
  ],
  documents: [
    "Copies of IDs & Insurance Papers",
    "Emergency Contact List (printed)",
    "USB Drive with Important Files"
  ],
  financial: [
    "Cash in Small Bills",
    "Prepaid Phone Card"
  ]
};

/***********************
 GLOBAL ARES STATE ENGINES
 ************************/
let currentLanguage = localStorage.getItem("ares_lang") || "en";
let operatorName = localStorage.getItem("sc_user") || "Commander Admin";
let operatorRank = "Sector Commander";
let academyXp = parseInt(localStorage.getItem("ares_xp")) || 320;
let quizzesGraded = parseInt(localStorage.getItem("ares_quizzes_completed")) || 0;
let learnedGuides = JSON.parse(localStorage.getItem("ares_learned_guides")) || [];
let packedGearItems = JSON.parse(localStorage.getItem("ares_packed_gear")) || [];
let quizHistory = JSON.parse(localStorage.getItem("ares_quiz_history")) || [];

// Core simulated states
let activeMissions = [
  { id: "M-1", squad: "Squad Alpha", objective: "Evacuate Area", target: "Grid Sector (220, 160)", status: "Active", progress: 45, desc: "Mitigating seismic anomalies and leading operators out of Structural Zone B." },
  { id: "M-2", squad: "Squad Delta", objective: "Deliver Medical Aid", target: "Grid Sector (110, 310)", status: "Complete", progress: 100, desc: "Successfully treated respiratory exposures at Chemical Zone C." }
];

let citizenReports = [
  { id: "R-1", type: "Chemical Spill", severity: "Alert", description: "Minor pipeline gas venting observed near factory terminal gates.", x: 280, y: 150, time: "21:12" },
  { id: "R-2", type: "Earthquake", severity: "Critical", description: "High seismic vibrations triggered wall cracks in Dormitory Block D.", x: 190, y: 260, time: "21:28" }
];

let systemAlerts = [
  { type: "info", title: "MESH CONNECTION", message: "Operator authorized. Secure encrypted channel synchronized successfully.", loc: "MAIN TERMINAL", time: "21:30:05" },
  { type: "warning", title: "SEISMIC WAVE ALERT", message: "Node-01 triggered telemetry warning: Minor vibration vector anomaly detected.", loc: "SECTOR B", time: "21:31:18" }
];

let selectedAiCategory = "natural";
let adminConfigurations = {
  multiplier: 1.0,
  sensorFreq: 1500,
  autoEvac: true
};

let showGisGridLines = true;
let customGisPins = [];
let volunteerUnitPositions = [
  { name: "Alpha", x: 100, y: 120, tx: 220, ty: 160 },
  { name: "Beta", x: 40, y: 350, tx: 40, ty: 350 },
  { name: "Delta", x: 380, y: 200, tx: 110, ty: 310 }
];

/***********************
 INTERACTIVE INITIALIZATION
 ************************/
document.addEventListener("DOMContentLoaded", () => {
  // Sync profile details
  document.getElementById("operatorNameDisplay").textContent = operatorName;
  document.getElementById("langSelector").value = currentLanguage;
  
  // Trigger initial UI renderings
  loadLanguageTranslations();
  updateReadinessPercentage();
  populateAlertsTerminal();
  populateIncidentsSelector();
  populateMissionsList();
  renderSheltersList();
  renderGearItemsGrid();
  updateLaymanAnalytics();
  
  // Set up AI panels
  selectAiCategory(selectedAiCategory);
  
  // Set up Canvas Loop Animations
  initializeSparklineTelemetries();
  startGisCanvasEngines();
  startRadioWaveEngine();
  
  // Ticking systems
  setInterval(tickSystemTelemetry, adminConfigurations.sensorFreq);
  setInterval(tickMissionsProgress, 1000);
  
  // Mobile Clock
  setInterval(() => {
    const d = new Date();
    const min = d.getMinutes().toString().padStart(2, "0");
    const hr = d.getHours().toString().padStart(2, "0");
    const clock = document.getElementById("phoneClockDisplay");
    if (clock) clock.textContent = `${hr}:${min}`;
  }, 10000);
});

/***********************
 NAVIGATION & TABS
 ************************/
function showAresSection(id) {
  // Remove active tabs
  document.querySelectorAll(".ares-section").forEach(sec => {
    sec.classList.remove("active");
  });
  document.querySelectorAll(".ares-nav-link").forEach(link => {
    link.classList.remove("active");
  });

  // Activate targets
  const targetSec = document.getElementById(id);
  if (targetSec) targetSec.classList.add("active");

  const targetLink = document.getElementById(`nav-${id}`);
  if (targetLink) targetLink.classList.add("active");

  // Update top title
  let titleText = "System Command Center";
  if (id === "liveMonitor") titleText = "Sensory Command Feed";
  if (id === "aiPredictor") titleText = "AI Forecast Analytics";
  if (id === "gisMap") titleText = "Tactical GIS Evac Platform";
  if (id === "rescueBoard") titleText = "Rescue Dispatch Console";
  if (id === "citizenPortal") titleText = "Citizen SOS Radio Deck";
  if (id === "academyTests") titleText = "Training Academy Library";
  if (id === "emergencyKit") titleText = "Supply Survival Kit";
  if (id === "analyticsAdmin") titleText = "System Metrics Portal";
  
  document.getElementById("topbarTitle").textContent = titleText;

  // Refresh dynamic dimensions
  if (id === "gisMap") {
    setTimeout(resizeGisCanvas, 100);
  }

  // Refresh layman analytics when showing the analytics section
  if (id === "analyticsAdmin") {
    updateLaymanAnalytics();
  }
}

function logoutAres() {
  localStorage.removeItem("sc_loggedIn");
  window.location.href = "login.html";
}

/***********************
 LOCALIZATION SYSTEM
 ************************/
function changeLanguage() {
  const selector = document.getElementById("langSelector");
  currentLanguage = selector.value;
  localStorage.setItem("ares_lang", currentLanguage);
  loadLanguageTranslations();
  
  // Re-sync simple analytics
  updateLaymanAnalytics();
}

function loadLanguageTranslations() {
  const dict = translations[currentLanguage] || translations["en"];
  
  // Re-map elements with data-key
  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  // Re-map placeholders
  const reportsInput = document.getElementById("reportDescription");
  if (reportsInput) {
    reportsInput.placeholder = dict["sighting_description"] || "Observational Sighting details...";
  }
  const meshInput = document.getElementById("radioMeshInput");
  if (meshInput) {
    meshInput.placeholder = dict["radio_transceiver"] || "Type tactical message...";
  }

  // Refresh language specific alerts
  populateAlertsTerminal();
  selectAiCategory(selectedAiCategory);
}

/***********************
 INTERACTIVE SIMULATIONS: IoT SPARKLINE GRIDS
 ************************/
let sparklinesData = {
  seismic: Array(30).fill(1.2),
  gas: Array(30).fill(18),
  rad: Array(30).fill(0.12),
  wind: Array(30).fill(12)
};

function initializeSparklineTelemetries() {
  renderTelemetrySparkline("canvasSeismic", sparklinesData.seismic, "rgba(56, 189, 248, 0.8)", "rgba(56, 189, 248, 0.1)");
  renderTelemetrySparkline("canvasGas", sparklinesData.gas, "rgba(52, 211, 153, 0.8)", "rgba(52, 211, 153, 0.1)");
  renderTelemetrySparkline("canvasRad", sparklinesData.rad, "rgba(251, 113, 133, 0.8)", "rgba(251, 113, 133, 0.1)");
  renderTelemetrySparkline("canvasWind", sparklinesData.wind, "rgba(245, 158, 11, 0.8)", "rgba(245, 158, 11, 0.1)");
}

function renderTelemetrySparkline(canvasId, dataPoints, strokeColor, fillColor) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  
  // Set dimensions matching client size
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);

  ctx.clearRect(0, 0, w, h);
  
  if (dataPoints.length === 0) return;
  
  const minVal = Math.min(...dataPoints) * 0.9;
  const maxVal = Math.max(...dataPoints) * 1.1 || 1;
  const range = maxVal - minVal;

  ctx.beginPath();
  ctx.lineWidth = 2;
  ctx.strokeStyle = strokeColor;

  dataPoints.forEach((val, idx) => {
    const x = (idx / (dataPoints.length - 1)) * w;
    const y = h - ((val - minVal) / range) * (h - 8) - 4;
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Draw fill
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fillStyle = fillColor;
  ctx.fill();
}

function tickSystemTelemetry() {
  const mult = parseFloat(adminConfigurations.multiplier);
  
  // Seismic (Nominal: 1.2Hz, Alert Threshold: 5Hz)
  let noiseSeismic = (Math.random() - 0.5) * 0.4;
  if (mult > 1) noiseSeismic += (Math.random() * 2 * mult);
  let valSeismic = Math.max(0.1, parseFloat((sparklinesData.seismic[sparklinesData.seismic.length - 1] + noiseSeismic).toFixed(1)));
  if (valSeismic > 6) {
    triggerWebSocketNotification("CRITICAL SENSOR EVENT", `Node-01 Seismic sensor reports severe ground shaking at ${valSeismic} Hz.`, "critical", "SECTOR B");
    document.getElementById("sensorSeismicStatus").textContent = "CRITICAL";
    document.getElementById("sensorSeismicStatus").className = "sensor-status critical";
  } else {
    document.getElementById("sensorSeismicStatus").textContent = valSeismic > 3 ? "WARNING" : "SAFE";
    document.getElementById("sensorSeismicStatus").className = "sensor-status " + (valSeismic > 3 ? "warning" : "active");
  }
  document.getElementById("sensorSeismicValue").textContent = valSeismic;
  sparklinesData.seismic.push(valSeismic);
  sparklinesData.seismic.shift();
  renderTelemetrySparkline("canvasSeismic", sparklinesData.seismic, "rgba(56, 189, 248, 0.8)", "rgba(56, 189, 248, 0.1)");

  // Gas (Nominal: 18ppm, Alert Threshold: 80ppm)
  let noiseGas = Math.round((Math.random() - 0.5) * 6);
  if (mult > 1) noiseGas += Math.round(Math.random() * 25 * mult);
  let valGas = Math.max(2, sparklinesData.gas[sparklinesData.gas.length - 1] + noiseGas);
  if (valGas > 85) {
    triggerWebSocketNotification("CRITICAL GAS SPILL", `Node-02 reports hazardous air VOC density exceeded normal levels at ${valGas} ppm.`, "critical", "TERMINAL GATE");
    document.getElementById("sensorGasStatus").textContent = "CRITICAL";
    document.getElementById("sensorGasStatus").className = "sensor-status critical";
  } else {
    document.getElementById("sensorGasStatus").textContent = valGas > 50 ? "WARNING" : "SAFE";
    document.getElementById("sensorGasStatus").className = "sensor-status " + (valGas > 50 ? "warning" : "active");
  }
  document.getElementById("sensorGasValue").textContent = valGas;
  sparklinesData.gas.push(valGas);
  sparklinesData.gas.shift();
  renderTelemetrySparkline("canvasGas", sparklinesData.gas, "rgba(52, 211, 153, 0.8)", "rgba(52, 211, 153, 0.1)");

  // Radiation (Nominal: 0.12uSv, Alert Threshold: 1.0uSv)
  let noiseRad = (Math.random() - 0.5) * 0.03;
  if (mult > 1) noiseRad += (Math.random() * 0.4 * mult);
  let valRad = Math.max(0.01, parseFloat((sparklinesData.rad[sparklinesData.rad.length - 1] + noiseRad).toFixed(2)));
  if (valRad > 0.9) {
    triggerWebSocketNotification("RADIATION ANOMALY", `Node-03 nuclear sensors detect abnormal ionizing radiation dose rate at ${valRad} μSv/h.`, "critical", "ZONE EAST");
    document.getElementById("sensorRadStatus").textContent = "CRITICAL";
    document.getElementById("sensorRadStatus").className = "sensor-status critical";
  } else {
    document.getElementById("sensorRadStatus").textContent = valRad > 0.4 ? "ELEVATED" : "NORMAL";
    document.getElementById("sensorRadStatus").className = "sensor-status " + (valRad > 0.4 ? "warning" : "active");
  }
  document.getElementById("sensorRadValue").textContent = valRad;
  sparklinesData.rad.push(valRad);
  sparklinesData.rad.shift();
  renderTelemetrySparkline("canvasRad", sparklinesData.rad, "rgba(251, 113, 133, 0.8)", "rgba(251, 113, 133, 0.1)");

  // Wind (Nominal: 12km/h, Alert Threshold: 60km/h)
  let noiseWind = (Math.random() - 0.5) * 3;
  if (mult > 1) noiseWind += (Math.random() * 12 * mult);
  let valWind = Math.max(1, Math.round(sparklinesData.wind[sparklinesData.wind.length - 1] + noiseWind));
  if (valWind > 55) {
    triggerWebSocketNotification("HIGH VELOCITY STORM", `Node-04 meteorological sensor projects severe wind velocities at ${valWind} km/h.`, "warning", "COAST MET");
    document.getElementById("sensorWindStatus").textContent = "ALERT";
    document.getElementById("sensorWindStatus").className = "sensor-status critical";
  } else {
    document.getElementById("sensorWindStatus").textContent = valWind > 30 ? "CAUTION" : "STABLE";
    document.getElementById("sensorWindStatus").className = "sensor-status " + (valWind > 30 ? "warning" : "active");
  }
  document.getElementById("sensorWindValue").textContent = valWind;
  sparklinesData.wind.push(valWind);
  sparklinesData.wind.shift();
  renderTelemetrySparkline("canvasWind", sparklinesData.wind, "rgba(245, 158, 11, 0.8)", "rgba(245, 158, 11, 0.1)");
}

/***********************
 ALERTS TERMINAL WEB-SOCKET STREAM
 ************************/
function populateAlertsTerminal() {
  const container = document.getElementById("alertsTerminalLog");
  if (!container) return;
  container.innerHTML = "";

  systemAlerts.forEach(alert => {
    const card = document.createElement("div");
    card.className = `log-item log-${alert.type}`;
    
    let icon = "fa-info-circle";
    if (alert.type === "warning") icon = "fa-triangle-exclamation";
    if (alert.type === "critical") icon = "fa-radiation";

    card.innerHTML = `
      <div class="log-icon-container">
        <i class="fa-solid ${icon}"></i>
      </div>
      <div class="log-body">
        <div class="log-meta">
          <span class="log-title">${alert.title}</span>
          <span class="log-time">${alert.time}</span>
        </div>
        <span class="log-message">${alert.message}</span>
        <span class="log-location"><i class="fa-solid fa-map-pin"></i> ${alert.loc}</span>
      </div>
    `;
    container.appendChild(card);
  });
}

function triggerWebSocketNotification(title, message, type, location) {
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  
  systemAlerts.unshift({ type, title, message, loc: location, time });
  if (systemAlerts.length > 20) systemAlerts.pop();

  populateAlertsTerminal();

  // If critical and auto-evac enabled
  if (type === "critical" && adminConfigurations.autoEvac) {
    document.getElementById("systemThreatBadge").className = "status-badge status-critical";
    document.getElementById("systemThreatText").textContent = "CRITICAL ALARM";
    document.getElementById("monitorThreatLevel").textContent = "CRITICAL";
    document.getElementById("monitorThreatLevel").style.color = "var(--accent)";
  }
}

/***********************
 INTERACTIVE MOCK AI MODEL CALCULATOR
 ************************/
function selectAiCategory(cat) {
  selectedAiCategory = cat;
  
  // Highlight card
  document.querySelectorAll(".ai-cat-card").forEach(card => card.classList.remove("active"));
  const activeCard = document.getElementById(`ai-cat-${cat}`);
  if (activeCard) activeCard.classList.add("active");

  const titleDict = {
    natural: "Natural Hazards Prognosis",
    biological: "Biological Vector Projections",
    industrial: "Technological Hazards Matrix",
    environmental: "Climate & Environmental Forecast",
    social: "Social Panic & Crowd Risks"
  };

  const iconsDict = {
    natural: "fa-volcano",
    biological: "fa-biohazard",
    industrial: "fa-industry",
    environmental: "fa-seedling",
    social: "fa-users-rays"
  };

  document.getElementById("aiForecastName").textContent = titleDict[cat] || "Predictive Model Details";
  
  const iconEl = document.getElementById("aiForecastIcon");
  iconEl.className = "fa-solid " + (iconsDict[cat] || "fa-brain");

  // Re-run mock risk calculations
  const values = calculateMockRiskScore(cat);
  
  document.getElementById("aiDangerProbability").textContent = `${values.score}%`;
  document.getElementById("aiAlertClassification").textContent = values.classification;
  
  const color = values.classification === "SAFE" ? "var(--secondary)" : values.classification === "WATCH" ? "var(--warning)" : "var(--accent)";
  document.getElementById("aiDangerProbability").style.color = color;
  document.getElementById("aiAlertClassification").style.color = color;

  document.getElementById("aiForecastOnset").textContent = values.onset;

  // Re-populate recommendations
  const actionList = document.getElementById("aiActionRecommendations");
  actionList.innerHTML = "";
  
  values.recs.forEach(rec => {
    const li = document.createElement("li");
    li.textContent = rec;
    actionList.appendChild(li);
  });
}

function calculateMockRiskScore(cat) {
  const mult = parseFloat(adminConfigurations.multiplier);
  let score = Math.round(10 + Math.random() * 15);
  if (cat === "environmental") score = Math.round(35 + Math.random() * 10); // Elevated heatwave watch
  
  score = Math.min(100, Math.round(score * mult));
  
  let classification = "SAFE";
  if (score > 30) classification = "WATCH";
  if (score > 60) classification = "ALERT";
  if (score > 85) classification = "CRITICAL";

  let onset = "N/A - NOMINAL STATE";
  if (classification === "WATCH") onset = "Within 48-72 hours";
  if (classification === "ALERT") onset = "Within 12-24 hours";
  if (classification === "CRITICAL") onset = "IMMEDIATE VECTOR INTRUSION";

  const recsDict = {
    natural: [
      "Review seismic drop-shield parameters across Dormitory Blocks A and B.",
      "Check safe shelter beacons power redundancies in Safe Haven Shelter Alpha.",
      "Standby rescue coordinate squads for deployment triggers."
    ],
    biological: [
      "Maintain active filtration rates in centralized HVAC buildings.",
      "Ensure personal disinfection modules are stacked in training hubs.",
      "Coordinate vaccine shipment schedules with localized clinics."
    ],
    industrial: [
      "Confirm containment barriers integrity in central chemical terminals.",
      "Maintain active upwind wind-meter sensors calibrations.",
      "Verify HAZMAT isolation suits counts in Tactical Tool kits."
    ],
    environmental: [
      "Increase water distribution volumes across high AC thermal points.",
      "Clear dry perimeter brush within 30-meters radius from Campus halls.",
      "Initiate mandatory hydration breaks for deployed security patrols."
    ],
    social: [
      "Establish illuminated exit route directives in indoor assemblies.",
      "Initiate mesh notifications alerting users to maintain social space.",
      "Confirm encrypted backup ledgers are synced to prevent system cyber vulnerabilities."
    ]
  };

  return {
    score,
    classification,
    onset,
    recs: recsDict[cat] || ["Monitor localized sensor telemetry updates."]
  };
}

function runAiPredictionModel() {
  const btn = document.querySelector("#aiPredictor .cmd-btn");
  if (!btn) return;

  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> CALCULATING FORECASTS...`;
  btn.disabled = true;

  setTimeout(() => {
    // Re-run calculations and select
    selectAiCategory(selectedAiCategory);
    
    // Update active telemetry indicators in Category side list
    const categories = ["natural", "biological", "industrial", "environmental", "social"];
    categories.forEach(cat => {
      const data = calculateMockRiskScore(cat);
      const textEl = document.getElementById(`ai-cat-${cat}-level`);
      if (textEl) {
        textEl.textContent = `${data.classification} (${data.score}%)`;
        textEl.style.color = data.classification === "SAFE" ? "var(--secondary)" : data.classification === "WATCH" ? "var(--warning)" : "var(--accent)";
      }
    });

    btn.innerHTML = `<i class="fa-solid fa-rotate"></i> Execute Prediction Simulation`;
    btn.disabled = false;
    
    triggerWebSocketNotification("AI RISK RE-CALCULATING", "ARES AI Predictive Model completed Monte Carlo risk calculation. System maps fully updated.", "info", "ARES AI ENGINE");
  }, 1200);
}

/***********************
 INTERACTIVE 2D CANVAS GIS MAP & ROUTING ENGINE
 ************************/
let gisMainCanvas, gisMainCtx;
let gisQuickCanvas, gisQuickCtx;
let gisScale = 1.0;

const shelters = [
  { name: "Haven Shelter Alpha", capacity: 80, current: 14, x: 80, y: 70, status: "Normal" },
  { name: "Haven Shelter Beta", capacity: 150, current: 40, x: 340, y: 120, status: "Highly Saturated" },
  { name: "Haven Shelter Delta", capacity: 120, current: 6, x: 260, y: 390, status: "Normal" }
];

function resizeGisCanvas() {
  gisMainCanvas = document.getElementById("gisMainCanvas");
  if (!gisMainCanvas) return;
  gisMainCtx = gisMainCanvas.getContext("2d");
  
  const rect = gisMainCanvas.parentElement.getBoundingClientRect();
  gisMainCanvas.width = rect.width;
  gisMainCanvas.height = rect.height;
}

function startGisCanvasEngines() {
  // Main GIS setup
  resizeGisCanvas();
  window.addEventListener("resize", resizeGisCanvas);

  gisMainCanvas.addEventListener("click", handleGisGridClick);

  // Quick Monitor radar canvas setup
  gisQuickCanvas = document.getElementById("gisRadarCanvas");
  if (gisQuickCanvas) {
    gisQuickCtx = gisQuickCanvas.getContext("2d");
    gisQuickCanvas.width = 280;
    gisQuickCanvas.height = 250;
  }

  // Kick off frame redraws
  requestAnimationFrame(gisDrawLoop);
}

function toggleGisGrid() {
  showGisGridLines = !showGisGridLines;
  const btn = document.getElementById("btnGisGrid");
  if (showGisGridLines) btn.classList.add("active");
  else btn.classList.remove("active");
}

function clearGisPins() {
  customGisPins = [];
  citizenReports = [];
  populateIncidentsSelector();
  updateLaymanAnalytics();
  triggerWebSocketNotification("TACTICAL MAP CLEAR", "Command incident indicators removed from GIS projection layers.", "info", "GIS ENGINE");
}

function handleGisGridClick(e) {
  const rect = gisMainCanvas.getBoundingClientRect();
  const x = Math.round(e.clientX - rect.left);
  const y = Math.round(e.clientY - rect.top);

  // Add click indicator pin
  customGisPins.push({ x, y });

  // Update coordination inputs
  const coordsInput = document.getElementById("reportLocation");
  if (coordsInput) {
    coordsInput.value = `${x}, ${y}`;
  }

  // Pre-fill coordinate fields or dispatch
  triggerWebSocketNotification("GIS NODE TOUCH", `Coordinate registered: (${x}, ${y}). Coordinates synced to dispatcher panel.`, "info", "GIS VECTOR LAYER");
  
  // Flash effect on canvas grid
  drawFlashCircle(x, y);
}

function drawFlashCircle(x, y) {
  // Simple quick visual overlay indicator
  if (!gisMainCtx) return;
  gisMainCtx.beginPath();
  gisMainCtx.arc(x, y, 40, 0, Math.PI * 2);
  gisMainCtx.strokeStyle = "var(--primary)";
  gisMainCtx.lineWidth = 3;
  gisMainCtx.stroke();
}

function gisDrawLoop(timestamp) {
  // 1. Draw Main Canvas Map
  if (gisMainCanvas && gisMainCtx) {
    const w = gisMainCanvas.width;
    const h = gisMainCanvas.height;
    gisMainCtx.fillStyle = "#020617";
    gisMainCtx.fillRect(0, 0, w, h);

    // Draw Grid overlay
    if (showGisGridLines) {
      gisMainCtx.strokeStyle = "rgba(56, 189, 248, 0.05)";
      gisMainCtx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        gisMainCtx.beginPath();
        gisMainCtx.moveTo(x, 0);
        gisMainCtx.lineTo(x, h);
        gisMainCtx.stroke();
      }
      for (let y = 0; y < h; y += 40) {
        gisMainCtx.beginPath();
        gisMainCtx.moveTo(0, y);
        gisMainCtx.lineTo(w, y);
        gisMainCtx.stroke();
      }
    }

    // Draw Active Evac arrows (routing map avoiding hazards)
    drawSmartEvacuationRoutes(gisMainCtx, w, h, timestamp);

    // Draw Shelters beacons
    shelters.forEach(shelter => {
      // Beacon pulse
      const pulseSize = 12 + Math.sin(timestamp / 200) * 4;
      gisMainCtx.beginPath();
      gisMainCtx.arc(shelter.x, shelter.y, pulseSize, 0, Math.PI * 2);
      gisMainCtx.fillStyle = "rgba(52, 211, 153, 0.15)";
      gisMainCtx.fill();

      // Main pin
      gisMainCtx.beginPath();
      gisMainCtx.arc(shelter.x, shelter.y, 6, 0, Math.PI * 2);
      gisMainCtx.fillStyle = "var(--secondary)";
      gisMainCtx.fill();
      gisMainCtx.strokeStyle = "#fff";
      gisMainCtx.lineWidth = 1.5;
      gisMainCtx.stroke();

      // Text label
      gisMainCtx.fillStyle = "#fff";
      gisMainCtx.font = "bold 9px Orbitron";
      gisMainCtx.fillText("HAVEN BEACON", shelter.x - 35, shelter.y - 12);
    });

    // Draw Citizen report pins (hazard zones)
    citizenReports.forEach(report => {
      const col = report.severity === "Critical" ? "var(--accent)" : report.severity === "Alert" ? "var(--warning)" : "var(--primary)";
      
      // Impact radius indicator circle
      gisMainCtx.beginPath();
      gisMainCtx.arc(report.x, report.y, 50, 0, Math.PI * 2);
      gisMainCtx.fillStyle = col + "15"; // transparent fill
      gisMainCtx.fill();
      gisMainCtx.strokeStyle = col + "40";
      gisMainCtx.lineWidth = 1;
      gisMainCtx.stroke();

      // Center core
      const pulse = 4 + Math.sin(timestamp / 100) * 2.5;
      gisMainCtx.beginPath();
      gisMainCtx.arc(report.x, report.y, pulse, 0, Math.PI * 2);
      gisMainCtx.fillStyle = col;
      gisMainCtx.fill();

      // Hazard badge
      gisMainCtx.fillStyle = "#fff";
      gisMainCtx.font = "bold 8px Inter";
      gisMainCtx.fillText(`[${report.type}]`, report.x - 20, report.y - 10);
    });

    // Draw User clicked custom pins
    customGisPins.forEach(pin => {
      gisMainCtx.beginPath();
      gisMainCtx.arc(pin.x, pin.y, 5, 0, Math.PI * 2);
      gisMainCtx.fillStyle = "var(--primary)";
      gisMainCtx.fill();
      gisMainCtx.strokeStyle = "#fff";
      gisMainCtx.lineWidth = 1;
      gisMainCtx.stroke();
    });

    // Draw Deployed Rescuer dots moving toward objectives
    volunteerUnitPositions.forEach(unit => {
      // Step movement closer
      const dx = unit.tx - unit.x;
      const dy = unit.ty - unit.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 2) {
        unit.x += (dx / dist) * 0.4; // move slowly
        unit.y += (dy / dist) * 0.4;
      }

      gisMainCtx.beginPath();
      gisMainCtx.arc(unit.x, unit.y, 5, 0, Math.PI * 2);
      gisMainCtx.fillStyle = "var(--primary)";
      gisMainCtx.fill();
      gisMainCtx.strokeStyle = "#000";
      gisMainCtx.lineWidth = 1;
      gisMainCtx.stroke();

      // Rescuer squad label
      gisMainCtx.fillStyle = "var(--primary)";
      gisMainCtx.font = "bold 8px Orbitron";
      gisMainCtx.fillText(`SQUAD-${unit.name}`, unit.x - 20, unit.y + 15);
    });
  }

  // 2. Draw Quick radar sweeps inside live dashboard
  if (gisQuickCanvas && gisQuickCtx) {
    const qw = 280;
    const qh = 250;
    gisQuickCtx.fillStyle = "#010409";
    gisQuickCtx.fillRect(0, 0, qw, qh);

    // Draw green radar lines
    gisQuickCtx.strokeStyle = "rgba(56, 189, 248, 0.08)";
    gisQuickCtx.lineWidth = 1;
    gisQuickCtx.beginPath();
    gisQuickCtx.arc(qw/2, qh/2, 40, 0, Math.PI * 2);
    gisQuickCtx.arc(qw/2, qh/2, 80, 0, Math.PI * 2);
    gisQuickCtx.stroke();

    // Radar line sweep
    const angle = (timestamp / 1000) % (Math.PI * 2);
    gisQuickCtx.beginPath();
    gisQuickCtx.moveTo(qw/2, qh/2);
    gisQuickCtx.lineTo(qw/2 + Math.cos(angle) * 110, qh/2 + Math.sin(angle) * 110);
    gisQuickCtx.strokeStyle = "rgba(56, 189, 248, 0.3)";
    gisQuickCtx.lineWidth = 2;
    gisQuickCtx.stroke();

    // Draw active coordinates points inside radar
    citizenReports.forEach(r => {
      const rx = (r.x / (gisMainCanvas ? gisMainCanvas.width : 500)) * qw;
      const ry = (r.y / (gisMainCanvas ? gisMainCanvas.height : 400)) * qh;
      
      gisQuickCtx.beginPath();
      gisQuickCtx.arc(rx, ry, 5, 0, Math.PI * 2);
      gisQuickCtx.fillStyle = r.severity === "Critical" ? "var(--accent)" : "var(--primary)";
      gisQuickCtx.fill();
    });
  }

  requestAnimationFrame(gisDrawLoop);
}

function drawSmartEvacuationRoutes(ctx, w, h, timestamp) {
  // Renders flowing dashed escape routes toward Shelters that route around active hazard circles
  ctx.strokeStyle = "rgba(52, 211, 153, 0.3)";
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 12]);
  ctx.lineDashOffset = -timestamp / 80;

  shelters.forEach(shelter => {
    ctx.beginPath();
    ctx.moveTo(w / 2, h); // evac exit point bottom center
    
    // Check if route cuts through any active critical hazard zone. 
    let bx = w / 2;
    let by = h / 2;

    citizenReports.forEach(r => {
      if (r.severity === "Critical") {
        const dist = Math.sqrt((bx - r.x)*(bx - r.x) + (by - r.y)*(by - r.y));
        if (dist < 100) {
          bx += (bx > r.x ? 60 : -60);
          by += (by > r.y ? 60 : -60);
        }
      }
    });

    ctx.quadraticCurveTo(bx, by, shelter.x, shelter.y);
    ctx.stroke();
  });

  ctx.setLineDash([]); // Reset
}

function renderSheltersList() {
  const container = document.getElementById("sheltersListContainer");
  if (!container) return;
  container.innerHTML = "";

  shelters.forEach(shelter => {
    const item = document.createElement("div");
    item.className = "shelter-item";
    
    const pct = Math.round((shelter.current / shelter.capacity) * 100);
    const col = pct > 80 ? "var(--accent)" : pct > 50 ? "var(--warning)" : "var(--secondary)";

    item.innerHTML = `
      <div class="shelter-meta-row">
        <span class="shelter-name">${shelter.name}</span>
        <span class="shelter-capacity" style="color:${col}">${pct}%</span>
      </div>
      <div class="shelter-bar-bg">
        <div class="shelter-bar-fill" style="width:${pct}%;background:${col}"></div>
      </div>
      <div class="shelter-meta-row" style="font-size:0.7rem;color:var(--text-secondary);margin-top:2px;">
        <span>Capacity: ${shelter.current} / ${shelter.capacity} Units</span>
        <span style="font-weight:600;color:#fff">${shelter.status}</span>
      </div>
    `;
    container.appendChild(item);
  });
}

/***********************
 VOLUNTEER & INCIDENT DISPATCHING STATE MACHINE
 ************************/
function populateIncidentsSelector() {
  const selector = document.getElementById("dispatchIncidentSelector");
  if (!selector) return;
  selector.innerHTML = "";

  if (citizenReports.length === 0) {
    selector.innerHTML = `<option value="">[ NO ACTIVE INCIDENTS REPORTED ]</option>`;
    return;
  }

  citizenReports.forEach(report => {
    const el = document.createElement("option");
    el.value = report.id;
    el.textContent = `${report.type} at Sector (${report.x}, ${report.y}) - Severity: ${report.severity}`;
    selector.appendChild(el);
  });
}

function populateMissionsList() {
  const container = document.getElementById("activeMissionsContainer");
  const countLabel = document.getElementById("missionsCountLabel");
  if (!container) return;
  container.innerHTML = "";

  let activeCount = 0;

  activeMissions.forEach(mission => {
    if (mission.status === "Active") activeCount++;
    
    const card = document.createElement("div");
    card.className = `mission-card mission-${mission.status.toLowerCase()}`;
    
    const badgeClass = mission.status === "Complete" ? "badge-complete" : mission.status === "Active" ? "badge-active" : "badge-pending";
    const fillClass = mission.status === "Complete" ? "fill-complete" : "";

    card.innerHTML = `
      <div class="mission-header-row">
        <span class="mission-squad">${mission.squad}</span>
        <span class="mission-badge ${badgeClass}">${mission.status}</span>
      </div>
      <span class="mission-target"><i class="fa-solid fa-crosshairs"></i> ${mission.target}</span>
      <span class="mission-desc">${mission.desc}</span>
      <div class="mission-progress-bar-bg">
        <div class="mission-progress-bar-fill ${fillClass}" style="width:${mission.progress}%"></div>
      </div>
      <div class="mission-header-row" style="font-size:0.7rem;color:var(--text-secondary);margin-top:2px;">
        <span>Objective: ${mission.objective}</span>
        <span style="font-weight:600;color:#fff">${mission.progress}%</span>
      </div>
    `;
    container.appendChild(card);
  });

  if (countLabel) countLabel.textContent = `${activeCount} Active`;
  document.getElementById("monitorRescuers").textContent = activeCount;
}

function dispatchRescueSquad() {
  const incidentId = document.getElementById("dispatchIncidentSelector").value;
  const squad = document.getElementById("dispatchSquadSelector").value;
  const objective = document.getElementById("dispatchObjectiveSelector").value;

  if (!incidentId || incidentId === "") {
    alert("Please select a valid active hazard incident sighting first!");
    return;
  }

  const report = citizenReports.find(r => r.id === incidentId);
  if (!report) return;

  const missionId = `M-${activeMissions.length + 1}`;
  const newMission = {
    id: missionId,
    squad: squad,
    objective: objective,
    target: `Sector (${report.x}, ${report.y})`,
    status: "Active",
    progress: 0,
    desc: `Dispatched tactical unit to contain localized ${report.type} at vector location (${report.x}, ${report.y}).`
  };

  activeMissions.unshift(newMission);
  populateMissionsList();

  let idx = 0;
  if (squad.includes("Beta")) idx = 1;
  else if (squad.includes("Delta")) idx = 2;
  
  volunteerUnitPositions[idx].tx = report.x;
  volunteerUnitPositions[idx].ty = report.y;

  triggerWebSocketNotification("VOLUNTEER DISPATCHED", `Squad Assigned: ${squad} authorized for objective [${objective}] at coord (${report.x}, ${report.y}).`, "warning", "RESCUE HARNESS");
  
  showAresSection("rescueBoard");
}

function tickMissionsProgress() {
  let changed = false;
  activeMissions.forEach(mission => {
    if (mission.status === "Active" && mission.progress < 100) {
      mission.progress += 10;
      if (mission.progress >= 100) {
        mission.status = "Complete";
        mission.progress = 100;
        
        academyXp += 50;
        localStorage.setItem("ares_xp", academyXp);
        updateReadinessPercentage();
        updateLaymanAnalytics();

        shelters[0].current = Math.min(shelters[0].capacity, shelters[0].current + Math.round(Math.random() * 5));
        renderSheltersList();

        triggerWebSocketNotification("MISSION COMPLETED", `Response Squad ${mission.squad} secured targets. Incident area successfully resolved (+50 XP).`, "info", "RESCUE NET");
      }
      changed = true;
    }
  });

  if (changed) {
    populateMissionsList();
  }
}

/***********************
 INTERACTIVE CITIZEN SOS AND REPORTING
 ************************/
function submitCitizenReport() {
  const type = document.getElementById("reportHazardType").value;
  const severity = document.getElementById("reportSeverity").value;
  const locVal = document.getElementById("reportLocation").value;
  const desc = document.getElementById("reportDescription").value;

  if (desc.trim() === "") {
    alert("Please provide observational details of the sighting!");
    return;
  }

  let rx = Math.round(100 + Math.random() * 200);
  let ry = Math.round(100 + Math.random() * 200);
  if (locVal.includes(",")) {
    const pts = locVal.split(",");
    rx = parseInt(pts[0].trim()) || rx;
    ry = parseInt(pts[1].trim()) || ry;
  }

  const newId = `R-${citizenReports.length + 1}`;
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const report = {
    id: newId,
    type,
    severity,
    description: desc,
    x: rx,
    y: ry,
    time
  };

  citizenReports.unshift(report);
  populateIncidentsSelector();
  updateLaymanAnalytics();
  
  const logType = severity === "Critical" ? "critical" : severity === "Alert" ? "warning" : "info";
  triggerWebSocketNotification("CITIZEN SIGHTING", `Crowdsource report: ${type} sighted at grid (${rx}, ${ry}). Threat level: ${severity}`, logType, "CITIZEN NODE");

  document.getElementById("reportLocation").value = "";
  document.getElementById("reportDescription").value = "";

  document.getElementById("monitorActiveThreats").textContent = citizenReports.length;

  showAresSection("liveMonitor");
}

function triggerSystemSosEvent() {
  document.getElementById("systemThreatBadge").className = "status-badge status-critical";
  document.getElementById("systemThreatText").textContent = "CRITICAL ALERT";
  document.getElementById("monitorThreatLevel").textContent = "CRITICAL";
  document.getElementById("monitorThreatLevel").style.color = "var(--accent)";

  let rx = Math.round(120 + Math.random() * 150);
  let ry = Math.round(150 + Math.random() * 150);
  
  const report = {
    id: `R-${citizenReports.length + 1}`,
    type: "Emergency SOS",
    severity: "Critical",
    description: "SOS Beacon Activated from Mobile Citizen Companion unit.",
    x: rx,
    y: ry,
    time: "NOW"
  };

  citizenReports.unshift(report);
  populateIncidentsSelector();
  updateLaymanAnalytics();

  triggerWebSocketNotification("🚨 SOS SIGNAL DETECTED", `EMERGENCY DISPATCH MANDATORY: Citizen Beacon activated at GPS coordinates (${rx}, ${ry}).`, "critical", `MOBILE BEACON`);
  
  document.getElementById("sosDistressLog").textContent = `🚨 [ ACTIVE BEACON INTRUSION AT (${rx}, ${ry}) ]`;
  document.getElementById("phoneStatusLabel").innerHTML = `<i class="fa-solid fa-triangle-exclamation" style="color:var(--accent)"></i> <span style="color:var(--accent)">CRITICAL MESH SOS INDUCED</span>`;
  
  volunteerUnitPositions[0].tx = rx;
  volunteerUnitPositions[0].ty = ry;

  document.body.style.boxShadow = "inset 0 0 40px rgba(251, 113, 133, 0.25)";
  setTimeout(() => {
    document.body.style.boxShadow = "none";
  }, 1000);

  showAresSection("liveMonitor");
}

/***********************
 EMERGENCY RADIO & MESH SIGNALS
 ************************/
let radioWaveCanvas, radioWaveCtx;
function startRadioWaveEngine() {
  radioWaveCanvas = document.getElementById("radioWaveCanvas");
  if (!radioWaveCanvas) return;
  radioWaveCtx = radioWaveCanvas.getContext("2d");
  
  radioWaveCanvas.width = 450;
  radioWaveCanvas.height = 180;

  addRadioMeshLog("ARES CORE MESH", "Transceiver online. Radio channel synchronized to 146.520 MHz.", "info");

  requestAnimationFrame(drawRadioWave);
}

function drawRadioWave(timestamp) {
  if (!radioWaveCanvas || !radioWaveCtx) return;
  const w = radioWaveCanvas.width;
  const h = radioWaveCanvas.height;

  radioWaveCtx.fillStyle = "#020617";
  radioWaveCtx.fillRect(0, 0, w, h);

  const isSos = document.getElementById("monitorThreatLevel").textContent === "CRITICAL";
  const freq = isSos ? 0.05 : 0.02;
  const amp = isSos ? 45 : 18;
  const speed = isSos ? 0.015 : 0.005;

  radioWaveCtx.beginPath();
  radioWaveCtx.lineWidth = 2.5;
  radioWaveCtx.strokeStyle = isSos ? "var(--accent)" : "var(--primary)";

  for (let x = 0; x < w; x++) {
    const y = h/2 + Math.sin(x * freq + timestamp * speed) * amp + Math.sin(x * 0.08 + timestamp * 0.02) * (amp/3);
    if (x === 0) radioWaveCtx.moveTo(x, y);
    else radioWaveCtx.lineTo(x, y);
  }
  radioWaveCtx.stroke();

  // Grid background
  radioWaveCtx.strokeStyle = "rgba(255,255,255,0.02)";
  radioWaveCtx.lineWidth = 1;
  for (let x = 0; x < w; x += 30) {
    radioWaveCtx.beginPath();
    radioWaveCtx.moveTo(x, 0);
    radioWaveCtx.lineTo(x, h);
    radioWaveCtx.stroke();
  }

  requestAnimationFrame(drawRadioWave);
}

function addRadioMeshLog(sender, text, type) {
  const container = document.getElementById("radioMeshTerminalLog");
  if (!container) return;

  const div = document.createElement("div");
  div.style.fontSize = "0.75rem";
  div.style.marginBottom = "5px";
  div.style.borderBottom = "1px solid rgba(255,255,255,0.01)";
  div.style.paddingBottom = "3px";
  
  const col = type === "info" ? "var(--primary)" : type === "warning" ? "var(--warning)" : "var(--secondary)";
  div.innerHTML = `<strong style="color:${col}">[${sender}]</strong>: <span style="color:var(--text-secondary)">${text}</span>`;
  
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function handleRadioInput(e) {
  if (e.key === "Enter") {
    const input = document.getElementById("radioMeshInput");
    const val = input.value.trim();
    if (val === "") return;

    addRadioMeshLog("OPERATOR COMMAND", val, "info");
    input.value = "";

    setTimeout(() => {
      const answers = [
        "Affirmative. Squad units maintaining tactical standby.",
        "Sensory nodes data synchronized. Ready for coordinates pins.",
        "Radio Mesh link stable. EVAC routing overlays calculated successfully.",
        "Squad Delta: dispatch objective received. Launching mobile intercept."
      ];
      const reply = answers[Math.floor(Math.random() * answers.length)];
      addRadioMeshLog("RESCUE FIELD MESH", reply, "warning");
    }, 1200);
  }
}

/***********************
 VOLUNTEER DISASTER ACADEMY & LIBRARIES
 ************************/
function openDisasterGuide(name) {
  showAresSection("hazardPage");
  
  const details = document.getElementById("viewerContentDetails");
  const data = hazardData[name] || {
    causes: "Causes detailing for manmade hazards.",
    impacts: "Impact profiling for manmade hazards.",
    safeties: "Drop, cover, and hold on safety guidelines.",
    category: "manmade",
    icon: "fa-triangle-exclamation"
  };

  document.getElementById("viewerHazardTitle").textContent = name;
  document.getElementById("viewerHazardIcon").className = "fa-solid " + data.icon;
  document.getElementById("viewerHazardCategory").textContent = data.category.toUpperCase();

  details.innerHTML = `
    <div class="viewer-section-title"><i class="fa-solid fa-circle-question"></i> Causes & Genesis Vectors</div>
    <p class="viewer-text">${data.causes}</p>

    <div class="viewer-section-title"><i class="fa-solid fa-triangle-exclamation"></i> Threat Impacts & Damage Profile</div>
    <p class="viewer-text">${data.impacts}</p>

    <div class="viewer-section-title"><i class="fa-solid fa-shield-halved"></i> Strategic Survival Directives</div>
    <p class="viewer-text">${data.safeties}</p>
  `;

  const btn = document.getElementById("btnMarkLearned");
  if (learnedGuides.includes(name)) {
    btn.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--secondary)"></i> REVIEW COMPLETED`;
    btn.className = "cmd-btn cmd-btn-secondary";
  } else {
    btn.innerHTML = `<i class="fa-solid fa-check"></i> Mark as Completed`;
    btn.className = "cmd-btn";
  }
}

function markHazardLearned() {
  const name = document.getElementById("viewerHazardTitle").textContent;
  if (!learnedGuides.includes(name)) {
    learnedGuides.push(name);
    localStorage.setItem("ares_learned_guides", JSON.stringify(learnedGuides));
    
    academyXp += 150;
    localStorage.setItem("ares_xp", academyXp);
    
    triggerWebSocketNotification("ACADEMY TASK COMPLETE", `Guide Module for [${name}] certified completed (+150 XP).`, "info", "ACADEMY MATRIX");
    
    updateReadinessPercentage();
    updateLaymanAnalytics();
  }

  showAresSection("academyTests");
}

/**************************************************************************
   INTERACTIVE GRADED TEST HUB
   Prompt user to choose a category, then loads 20 questions in that category
   **************************************************************************/
let quizCurrentIdx = 0;
let quizScore = 0;
let quizSelectedOpt = null;
let activeQuizCategory = "natural";

function launchAresTrainingTest() {
  document.getElementById("quizOverlay").classList.add("active");
  
  // Show Category Selector Dialogue Screen
  const container = document.getElementById("quizDialogBody");
  document.getElementById("quizDialogTitle").textContent = "Select Disaster Graded Test Category";

  container.innerHTML = `
    <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:1.5rem;text-align:center;">
      Every category holds exactly 20 high-fidelity tactical emergency questions. Reaching 75% or higher grants Graded Certification XP.
    </p>
    <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:1rem;">
      <button onclick="startSpecificQuizCategory('natural')" class="quiz-opt-btn" style="justify-content:space-between;padding:15px 20px;">
        <span><i class="fa-solid fa-volcano" style="color:var(--primary);margin-right:8px;"></i> Natural Hazards Test</span>
        <strong style="color:var(--primary);">20 Qs</strong>
      </button>
      <button onclick="startSpecificQuizCategory('biological')" class="quiz-opt-btn" style="justify-content:space-between;padding:15px 20px;">
        <span><i class="fa-solid fa-biohazard" style="color:var(--secondary);margin-right:8px;"></i> Biological Threats Test</span>
        <strong style="color:var(--secondary);">20 Qs</strong>
      </button>
      <button onclick="startSpecificQuizCategory('industrial')" class="quiz-opt-btn" style="justify-content:space-between;padding:15px 20px;">
        <span><i class="fa-solid fa-industry" style="color:var(--warning);margin-right:8px;"></i> Technological Hazards Test</span>
        <strong style="color:var(--warning);">20 Qs</strong>
      </button>
      <button onclick="startSpecificQuizCategory('environmental')" class="quiz-opt-btn" style="justify-content:space-between;padding:15px 20px;">
        <span><i class="fa-solid fa-seedling" style="color:#06b6d4;margin-right:8px;"></i> Climate & Environmental Test</span>
        <strong style="color:#06b6d4;">20 Qs</strong>
      </button>
      <button onclick="startSpecificQuizCategory('social')" class="quiz-opt-btn" style="justify-content:space-between;padding:15px 20px;">
        <span><i class="fa-solid fa-users-rays" style="color:var(--accent);margin-right:8px;"></i> Social Awareness & SOS Test</span>
        <strong style="color:var(--accent);">20 Qs</strong>
      </button>
    </div>
  `;
}

function startSpecificQuizCategory(cat) {
  activeQuizCategory = cat;
  quizCurrentIdx = 0;
  quizScore = 0;
  quizSelectedOpt = null;

  const labels = {
    natural: "Natural Hazards Graded Test",
    biological: "Biological Threats Graded Test",
    industrial: "Technological Hazards Graded Test",
    environmental: "Climate & Environmental Graded Test",
    social: "Social Awareness & SOS Graded Test"
  };

  document.getElementById("quizDialogTitle").textContent = labels[cat] || "Grades Evaluation";
  loadQuizQuestion();
}

function closeQuizOverlay() {
  document.getElementById("quizOverlay").classList.remove("active");
}

function loadQuizQuestion() {
  const container = document.getElementById("quizDialogBody");
  const qBank = quizQuestions[activeQuizCategory];

  if (!qBank || quizCurrentIdx >= qBank.length) {
    finalizeGradesEvaluation();
    return;
  }

  const question = qBank[quizCurrentIdx];
  quizSelectedOpt = null;

  container.innerHTML = `
    <h4 style="font-family:var(--font-heading);color:var(--primary);margin-bottom:0.75rem;">Question ${quizCurrentIdx + 1} / ${qBank.length}</h4>
    <p style="font-size:1rem;color:#fff;margin-bottom:1.5rem;font-weight:500;line-height:1.5;">${question.q}</p>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:1.5rem;">
      ${question.options.map((opt, i) => `
        <button onclick="selectQuizOption(${i})" class="quiz-opt-btn" id="opt-${i}">
          <span>${String.fromCharCode(65 + i)}</span> ${opt}
        </button>
      `).join("")}
    </div>
    <div style="text-align:right;">
      <button onclick="submitQuizQuestionAnswer()" id="btnSubmitQuiz" class="cmd-btn" disabled style="opacity:0.5;cursor:not-allowed;">
        Next Question <i class="fa-solid fa-angle-right"></i>
      </button>
    </div>
  `;
}

function selectQuizOption(idx) {
  quizSelectedOpt = idx;
  document.querySelectorAll(".quiz-opt-btn").forEach(btn => btn.classList.remove("selected"));
  document.getElementById(`opt-${idx}`).classList.add("selected");

  const btn = document.getElementById("btnSubmitQuiz");
  btn.disabled = false;
  btn.style.opacity = 1;
  btn.style.cursor = "pointer";
}

function submitQuizQuestionAnswer() {
  if (quizSelectedOpt === null) return;
  const qBank = quizQuestions[activeQuizCategory];
  
  if (quizSelectedOpt === qBank[quizCurrentIdx].correct) {
    quizScore++;
  }

  quizCurrentIdx++;
  loadQuizQuestion();
}

function finalizeGradesEvaluation() {
  const container = document.getElementById("quizDialogBody");
  const qBank = quizQuestions[activeQuizCategory];
  const pct = Math.round((quizScore / qBank.length) * 100);

  quizzesGraded++;
  localStorage.setItem("ares_quizzes_completed", quizzesGraded);

  // Sync test history in LocalStorage
  const now = new Date();
  const entryDate = now.toLocaleDateString();
  const entryTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  const categoryLabels = {
    natural: "Natural Hazards",
    biological: "Biological Threats",
    industrial: "Technological Safety",
    environmental: "Climate Hazards",
    social: "Social Awareness"
  };

  quizHistory.push({
    date: entryDate,
    time: entryTime,
    category: categoryLabels[activeQuizCategory] || "Generic Test",
    score: pct,
    correct: quizScore,
    total: qBank.length,
    passed: pct >= 75
  });
  localStorage.setItem("ares_quiz_history", JSON.stringify(quizHistory));

  // Award XP
  const xpReward = Math.round(pct * 3);
  academyXp += xpReward;
  localStorage.setItem("ares_xp", academyXp);
  
  updateReadinessPercentage();
  updateLaymanAnalytics();

  const isPass = pct >= 75;
  const color = isPass ? "var(--secondary)" : "var(--accent)";

  container.innerHTML = `
    <div style="text-align:center;padding:1rem;">
      <div style="width:70px;height:70px;border-radius:50%;background:rgba(52,211,153,0.1);display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;color:${color};font-size:2.5rem;">
        <i class="fa-solid ${isPass ? 'fa-trophy' : 'fa-graduation-cap'}"></i>
      </div>
      <h2 style="font-family:var(--font-heading);font-size:2rem;color:#fff;margin-bottom:0.5rem;">${pct}%</h2>
      <h3 style="color:${color};font-family:var(--font-heading);margin-bottom:1rem;">${isPass ? 'EVALUATION CERTIFIED' : 'TRAINING RETAKE ADVISED'}</h3>
      <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:1.5rem;line-height:1.5;">You got ${quizScore} of ${qBank.length} directives correct. Secured +${xpReward} XP coordinates for academic progression ranks.</p>
      <button onclick="closeQuizOverlay()" class="cmd-btn" style="background:${color};color:#000;">CLOSE TERMINAL</button>
    </div>
  `;

  document.getElementById("academyQuizzesSecured").textContent = quizzesGraded;
  triggerWebSocketNotification("ACADEMY TEST EVALUATED", `Evaluation test [${categoryLabels[activeQuizCategory]}] completed with score ${pct}%. Graded credentials successfully updated.`, "info", "ACADEMY TESTS");
}

/***********************
 GEAR SURVIVAL KIT CONTROLLER
 ************************/
let selectedGearCat = "water";
function selectGearCategory(cat, btn) {
  selectedGearCat = cat;
  document.querySelectorAll(".gear-cat-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderGearItemsGrid();
}

function renderGearItemsGrid() {
  const grid = document.getElementById("gearItemsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const items = kitDatabase[selectedGearCat] || [];
  items.forEach(item => {
    const isPacked = packedGearItems.includes(item);
    const card = document.createElement("div");
    card.className = `gear-item-card ${isPacked ? 'packed' : ''}`;
    
    card.innerHTML = `
      <input type="checkbox" class="gear-checkbox" ${isPacked ? 'checked' : ''} onchange="toggleGearPackingState(this, '${item}')">
      <span class="gear-item-name">${item}</span>
    `;

    card.onclick = (e) => {
      if (e.target.type !== "checkbox") {
        const box = card.querySelector("input");
        box.checked = !box.checked;
        toggleGearPackingState(box, item);
      }
    };
    grid.appendChild(card);
  });

  updateGearPackingPercentage();
}

function toggleGearPackingState(cb, item) {
  if (cb.checked) {
    if (!packedGearItems.includes(item)) packedGearItems.push(item);
    cb.closest(".gear-item-card").classList.add("packed");
  } else {
    packedGearItems = packedGearItems.filter(i => i !== item);
    cb.closest(".gear-item-card").classList.remove("packed");
  }
  localStorage.setItem("ares_packed_gear", JSON.stringify(packedGearItems));
  
  updateGearPackingPercentage();
  updateReadinessPercentage();
  updateLaymanAnalytics();
}

function updateGearPackingPercentage() {
  const allGear = Object.values(kitDatabase).flat();
  const packed = packedGearItems.length;
  const pct = allGear.length > 0 ? Math.round((packed / allGear.length) * 100) : 0;

  const prText = document.getElementById("gearProgressText");
  if (prText) prText.textContent = `${pct}%`;
  
  const pctLabel = document.getElementById("gearPackedRatioLabel");
  if (pctLabel) pctLabel.textContent = `${packed} / ${allGear.length} Tactical Items Packed`;

  document.getElementById("monitorShelter").textContent = `${pct}%`;
}

/***********************
 DYNAMIC SYSTEM READINESS GRADER
 ************************/
function updateReadinessPercentage() {
  const guidesPct = Math.min(100, (learnedGuides.length / 6) * 100);
  
  const allGear = Object.values(kitDatabase).flat();
  const gearPct = allGear.length > 0 ? (packedGearItems.length / allGear.length) * 100 : 0;

  const quizPct = Math.min(100, quizzesGraded * 20);

  const overall = Math.round((guidesPct * 0.3) + (gearPct * 0.3) + (quizPct * 0.4));
  
  document.getElementById("sidebarReadinessValue").textContent = `${overall}%`;
  document.getElementById("sidebarBarFill").style.width = `${overall}%`;

  let rank = "Field Responder";
  if (overall > 35) rank = "Specialist Officer";
  if (overall > 70) rank = "Incident Commander";
  if (overall > 90) rank = "Command Director";
  
  document.getElementById("operatorRankDisplay").textContent = rank;
  document.getElementById("academyRankLabel").textContent = rank;
}

/**************************************************************************
   LAYMAN ANALYTICS SYSTEM
   Simple, easy-to-understand dashboard for anyone
   Shows: Knowledge level, per-category scores, marked items, test history
   **************************************************************************/
function updateLaymanAnalytics() {
  // === 1. Calculate Overall Knowledge Level ===
  const guidesPct = Math.min(100, (learnedGuides.length / 6) * 100);
  const allGear = Object.values(kitDatabase).flat();
  const gearPct = allGear.length > 0 ? (packedGearItems.length / allGear.length) * 100 : 0;
  const quizPct = Math.min(100, quizzesGraded * 20);
  const overallPct = Math.round((guidesPct * 0.3) + (gearPct * 0.3) + (quizPct * 0.4));

  // Update the big hero ring
  const ringEl = document.getElementById("analyticsRingProgress");
  if (ringEl) {
    const circumference = 326.73;
    const offset = circumference - (overallPct / 100) * circumference;
    ringEl.style.strokeDashoffset = offset;
    // Color based on level
    if (overallPct >= 80) ringEl.style.stroke = "#34d399";
    else if (overallPct >= 50) ringEl.style.stroke = "#38bdf8";
    else if (overallPct >= 25) ringEl.style.stroke = "#f59e0b";
    else ringEl.style.stroke = "#fb7185";
  }
  const pctEl = document.getElementById("analyticsOverallPct");
  if (pctEl) pctEl.textContent = `${overallPct}%`;

  // Knowledge Level Label with emoji
  let levelLabel = "Beginner";
  let levelEmoji = "🌱";
  if (overallPct >= 90) { levelLabel = "Expert"; levelEmoji = "🏆"; }
  else if (overallPct >= 70) { levelLabel = "Advanced"; levelEmoji = "🔥"; }
  else if (overallPct >= 45) { levelLabel = "Prepared"; levelEmoji = "💪"; }
  else if (overallPct >= 20) { levelLabel = "Learner"; levelEmoji = "📖"; }

  const levelEl = document.getElementById("analyticsLevelLabel");
  if (levelEl) levelEl.textContent = levelLabel;
  const emojiEl = document.getElementById("analyticsHeroEmoji");
  if (emojiEl) emojiEl.textContent = levelEmoji;

  // Hero card border glow based on level
  const heroCard = document.getElementById("analyticsHeroCard");
  if (heroCard) {
    if (overallPct >= 80) heroCard.style.borderColor = "rgba(52,211,153,0.3)";
    else if (overallPct >= 50) heroCard.style.borderColor = "rgba(56,189,248,0.3)";
    else if (overallPct >= 25) heroCard.style.borderColor = "rgba(245,158,11,0.3)";
    else heroCard.style.borderColor = "rgba(255,255,255,0.06)";
  }

  // === 2. Quick Stats Tiles ===
  const testsEl = document.getElementById("analyticsStatTests");
  if (testsEl) testsEl.textContent = quizHistory.length;

  let totalScore = 0;
  quizHistory.forEach(q => totalScore += q.score);
  const avgScore = quizHistory.length > 0 ? Math.round(totalScore / quizHistory.length) : 0;
  const avgEl = document.getElementById("analyticsStatAvg");
  if (avgEl) avgEl.textContent = `${avgScore}%`;

  const guidesStatEl = document.getElementById("analyticsStatGuides");
  if (guidesStatEl) guidesStatEl.textContent = `${learnedGuides.length}/6`;

  const gearStatEl = document.getElementById("analyticsStatGear");
  if (gearStatEl) gearStatEl.textContent = `${Math.round(gearPct)}%`;

  const xpStatEl = document.getElementById("analyticsStatXP");
  if (xpStatEl) xpStatEl.textContent = academyXp;

  // === 3. Per-Category Knowledge Bars (best score in each category) ===
  const categoryMap = {
    "Natural Hazards": { barId: "catBarNatural", scoreId: "catScoreNatural" },
    "Biological Threats": { barId: "catBarBiological", scoreId: "catScoreBiological" },
    "Technological Safety": { barId: "catBarIndustrial", scoreId: "catScoreIndustrial" },
    "Climate Hazards": { barId: "catBarEnvironmental", scoreId: "catScoreEnvironmental" },
    "Social Awareness": { barId: "catBarSocial", scoreId: "catScoreSocial" }
  };

  // Find best score per category from quiz history
  const bestScores = {};
  quizHistory.forEach(entry => {
    const cat = entry.category;
    if (!bestScores[cat] || entry.score > bestScores[cat]) {
      bestScores[cat] = entry.score;
    }
  });

  Object.keys(categoryMap).forEach(catName => {
    const { barId, scoreId } = categoryMap[catName];
    const barEl = document.getElementById(barId);
    const scoreEl = document.getElementById(scoreId);
    const best = bestScores[catName];

    if (barEl && scoreEl) {
      if (best !== undefined) {
        barEl.style.width = `${best}%`;
        const label = best >= 75 ? `${best}% ✅ Passed` : `${best}% — Keep practicing!`;
        scoreEl.textContent = label;
        scoreEl.style.color = best >= 75 ? "var(--secondary)" : "var(--warning)";
      } else {
        barEl.style.width = "0%";
        scoreEl.textContent = "Not tested yet";
        scoreEl.style.color = "var(--text-secondary)";
      }
    }
  });

  // === 4. Completed Guides Chips ===
  const guideChips = document.getElementById("analyticsGuideChips");
  const guideCountLabel = document.getElementById("analyticsGuideCountLabel");
  if (guideChips && guideCountLabel) {
    guideCountLabel.textContent = `${learnedGuides.length} / 6`;
    if (learnedGuides.length === 0) {
      guideChips.innerHTML = `<span style="font-size:0.78rem;color:var(--text-secondary);font-style:italic;padding:4px 0;">No guides completed yet — visit the Academy!</span>`;
    } else {
      guideChips.innerHTML = learnedGuides.map(g =>
        `<span style="display:inline-flex;align-items:center;gap:4px;background:rgba(56,189,248,0.08);border:1px solid rgba(56,189,248,0.15);color:var(--primary);font-size:0.75rem;font-weight:600;padding:5px 10px;border-radius:20px;">
          ✅ ${g}
        </span>`
      ).join("");
    }
  }

  // === 5. Packed Gear Chips ===
  const gearChips = document.getElementById("analyticsGearChips");
  const gearCountLabel = document.getElementById("analyticsGearCountLabel");
  const gearBarFill = document.getElementById("analyticsGearBarFill");
  if (gearChips && gearCountLabel) {
    gearCountLabel.textContent = `${packedGearItems.length} / ${allGear.length}`;
    if (gearBarFill) gearBarFill.style.width = `${Math.round(gearPct)}%`;

    if (packedGearItems.length === 0) {
      gearChips.innerHTML = `<span style="font-size:0.78rem;color:var(--text-secondary);font-style:italic;padding:4px 0;">No items packed yet — build your kit!</span>`;
    } else {
      gearChips.innerHTML = packedGearItems.map(g =>
        `<span style="display:inline-flex;align-items:center;gap:3px;background:rgba(52,211,153,0.06);border:1px solid rgba(52,211,153,0.12);color:var(--secondary);font-size:0.7rem;font-weight:500;padding:4px 8px;border-radius:14px;">
          📦 ${g}
        </span>`
      ).join("");
    }
  }

  // === 6. Test History Table ===
  const tableBody = document.getElementById("analyticsTestHistoryBody");
  const historyBadge = document.getElementById("analyticsHistoryBadge");
  if (tableBody) {
    if (quizHistory.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center;padding:30px 0;color:var(--text-secondary);font-style:italic;">
            No tests taken yet. Go to <strong style="color:var(--primary);">Academy & Training</strong> and start a test!
          </td>
        </tr>
      `;
    } else {
      const reversed = [...quizHistory].reverse();
      tableBody.innerHTML = reversed.map((entry, idx) => {
        const resultColor = entry.passed ? "var(--secondary)" : "var(--accent)";
        const resultLabel = entry.passed ? "✅ PASSED" : "❌ FAILED";
        const rowNum = reversed.length - idx;
        return `
          <tr style="border-bottom:1px solid rgba(255,255,255,0.04);transition:background 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.02)'" onmouseout="this.style.background='transparent'">
            <td style="padding:10px 8px;color:var(--text-secondary);font-size:0.8rem;">${rowNum}</td>
            <td style="padding:10px 8px;color:var(--text-primary);font-size:0.82rem;">${entry.date} ${entry.time}</td>
            <td style="padding:10px 8px;color:#fff;font-weight:600;">${entry.category}</td>
            <td style="padding:10px 8px;text-align:center;color:var(--text-primary);">${entry.correct} / ${entry.total}</td>
            <td style="padding:10px 8px;text-align:center;font-weight:700;color:${resultColor}">${entry.score}%</td>
            <td style="padding:10px 8px;text-align:center;">
              <span style="background:${resultColor}15;color:${resultColor};border:1px solid ${resultColor}25;padding:3px 10px;border-radius:20px;font-size:0.7rem;font-weight:700;">${resultLabel}</span>
            </td>
          </tr>
        `;
      }).join("");
    }
    if (historyBadge) historyBadge.textContent = `${quizHistory.length} Records`;
  }

  // Also update sidebar readiness and academy display
  document.getElementById("academyXpValue").textContent = academyXp;
  document.getElementById("academyQuizzesSecured").textContent = quizzesGraded;
}

/***********************
 MOBILE COMPANION APP SIMULATOR ACTIONS
 ************************/
let mobileSimActive = false;
function toggleMobileSimulator() {
  mobileSimActive = !mobileSimActive;
  const frame = document.getElementById("mobileSimulatorFrame");
  const btn = document.getElementById("mobileSimToggleBtn");

  if (mobileSimActive) {
    frame.classList.add("active");
    btn.innerHTML = `<i class="fa-solid fa-xmark"></i>`;
  } else {
    frame.classList.remove("active");
    btn.innerHTML = `<i class="fa-solid fa-mobile-screen-button"></i>`;
  }
}

let mobileDistressBeaconOn = false;
function toggleMobileEmergencyBeacon() {
  mobileDistressBeaconOn = !mobileDistressBeaconOn;
  const label = document.getElementById("phoneStatusLabel");
  const distressText = document.getElementById("sosDistressLog");

  if (mobileDistressBeaconOn) {
    label.innerHTML = `<i class="fa-solid fa-satellite-dish" style="color:var(--accent);animation:pulse-threat 1s infinite;"></i> <span style="color:var(--accent)">🚨 MESH DISTRESS BEACON ACTIVE</span>`;
    distressText.textContent = `🚨 [ MESH DISTRESS GPS RADAR BROADCASTING ON CH-01 ]`;
    triggerWebSocketNotification("SOS DISTRESS INTRUSION", "Encrypted satellite mesh coordinates beacon broadcasting from operator mobile node.", "critical", "MOBILE COMPANION");
  } else {
    label.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--secondary)"></i> <span style="color:var(--secondary)">All Systems Nominal</span>`;
    distressText.textContent = `[ SYSTEM STANDBY - BEACON DEACTIVATED ]`;
    triggerWebSocketNotification("SOS BEACON CANCELLED", "Distress coordinate beacon terminated by mobile operator.", "info", "MOBILE COMPANION");
  }
}

/***********************
 ADMIN PARAMETERS CONFIGURATION
 ************************/
function updateAdminConfigurations() {
  const mult = parseFloat(document.getElementById("adminThreatMultiplier").value);
  const freq = parseInt(document.getElementById("adminSensorFrequency").value);
  const evac = document.getElementById("adminAutoEvacTrigger").value === "true";

  adminConfigurations = { multiplier: mult, sensorFreq: freq, autoEvac: evac };

  triggerWebSocketNotification("COMMAND VALUES UPDATED", `Parameter recalibrated. Sensories frequency: ${freq}ms. AI Sensitivity: ${mult}x.`, "info", "ARES COMMAND DECK");
}
