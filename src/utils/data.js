export const portfolioData = {
  personalInfo: {
    name: 'Nelu Wasana',
    fullName: 'NELU WASANA WIJESINGHE',
    role: 'Software Developer Intern | Backend & Full-Stack Development',
    location: 'Bandarawela, Sri Lanka',
    mobile: '+94 75 502 1040',
    whatsapp: '+94755021040',
    whatsappDisplay: '+94 75 502 1040',
    email: 'neluwasana7@gmail.com',
    portfolio: 'https://github.com/neluwasana',
    github: 'https://github.com/neluwasana',
    linkedin: 'https://www.linkedin.com/in/nelu-wasana',
    resumeUrl: '/Nelu_Wasana_CV.pdf',
    bio: 'HNDIT student seeking a 6-month Software Developer Intern role in backend and full-stack development. Built web applications using Python (Flask), PHP (Laravel), and the MERN stack, with MySQL and MongoDB databases. Hands-on with CRUD operations, REST APIs, face recognition, QR code features, and Git/GitHub.',
  },

  skills: [
    { name: 'Python', icon: 'logos:python' },
    { name: 'JavaScript', icon: 'logos:javascript' },
    { name: 'PHP', icon: 'logos:php' },
    { name: 'React.js', icon: 'logos:react' },
    { name: 'Laravel', icon: 'logos:laravel' },
    { name: 'Node.js', icon: 'logos:nodejs-icon' },
    { name: 'MySQL', icon: 'logos:mysql-icon' },
    { name: 'MongoDB', icon: 'logos:mongodb-icon' },
  ],

  skillCategories: [
    {
      title: 'Programming Languages',
      icon: 'mdi:code-braces',
      skills: [
        { name: 'Python', icon: 'logos:python' },
        { name: 'JavaScript', icon: 'logos:javascript' },
        { name: 'PHP', icon: 'logos:php' },
        { name: 'Java', icon: 'logos:java' },
        { name: 'C#', icon: 'logos:c-sharp' },
      ],
    },
    {
      title: 'Backend & APIs',
      icon: 'mdi:server-network',
      skills: [
        { name: 'Laravel', icon: 'logos:laravel' },
        { name: 'Node.js', icon: 'logos:nodejs-icon' },
        { name: 'Express.js', icon: 'simple-icons:express' },
        { name: 'Flask', icon: 'simple-icons:flask' },
        { name: 'REST APIs', icon: 'mdi:api' },
      ],
    },
    {
      title: 'Frontend Development',
      icon: 'mdi:monitor-shimmer',
      skills: [
        { name: 'React.js', icon: 'logos:react' },
        { name: 'HTML5', icon: 'logos:html-5' },
        { name: 'CSS3', icon: 'logos:css-3' },
      ],
    },
    {
      title: 'Databases',
      icon: 'mdi:database-outline',
      skills: [
        { name: 'SQL', icon: 'mdi:database-search-outline' },
        { name: 'MySQL', icon: 'logos:mysql-icon' },
        { name: 'MongoDB', icon: 'logos:mongodb-icon' },
      ],
    },
    {
      title: 'Tools & Version Control',
      icon: 'mdi:tools',
      skills: [
        { name: 'Git', icon: 'logos:git-icon' },
        { name: 'GitHub', icon: 'mdi:github' },
        { name: 'VS Code', icon: 'logos:visual-studio-code' },
        { name: 'Figma', icon: 'logos:figma' },
        { name: 'Canva', icon: 'logos:canva' },
        { name: 'Microsoft Office', icon: 'logos:microsoft-office' },
      ],
    },
    {
      title: 'Networking & Soft Skills',
      icon: 'mdi:account-network',
      skills: [
        { name: 'TCP/IP', icon: 'mdi:lan' },
        { name: 'DNS', icon: 'mdi:dns-outline' },
        { name: 'DHCP', icon: 'mdi:ip-network-outline' },
        { name: 'Hardware Troubleshooting', icon: 'mdi:desktop-tower-monitor' },
        { name: 'Problem Solving', icon: 'mdi:lightbulb-on-outline' },
        { name: 'Analytical Thinking', icon: 'mdi:brain' },
        { name: 'Team Collaboration', icon: 'mdi:account-group-outline' },
        { name: 'Fast Learning', icon: 'mdi:rocket-launch-outline' },
        { name: 'Time Management', icon: 'mdi:clock-outline' },
      ],
    },
  ],

  experience: [
    {
      role: 'Software Developer Intern',
      company: 'Seeking a 6-Month Internship',
      period: 'Available for Internship',
      badge: 'HNDIT Coursework Completed',
      highlights: [
        {
          title: 'Backend & Full-Stack Development',
          desc: 'Seeking hands-on opportunities to build practical web applications using Python, PHP, JavaScript, Laravel, Flask, and the MERN stack.',
        },
        {
          title: 'Database & API Experience',
          desc: 'Experienced with MySQL and MongoDB for CRUD operations, application data management, and backend REST API development.',
        },
        {
          title: 'Applied Technical Projects',
          desc: 'Built face recognition, QR code, billing, inventory, attendance, and responsive full-stack web applications.',
        },
      ],
      tech: ['Python', 'Flask', 'Laravel', 'PHP', 'React.js', 'Node.js', 'Express.js', 'MySQL', 'MongoDB', 'Git', 'GitHub'],
    },
  ],

  education: [
    {
      degree: 'Higher National Diploma in Information Technology (HNDIT)',
      institution: 'Sri Lanka Institute of Advanced Technological Education (SLIATE)',
      date: '2024 - Present',
      type: 'Coursework Completed',
      icon: 'mdi:school-outline',
    },
    {
      degree: 'Python Essentials 1',
      institution: 'Cisco',
      date: '2026',
      type: 'Certification',
      icon: 'mdi:certificate-outline',
    },
    {
      degree: 'Operating Systems Basics',
      institution: 'Cisco',
      date: '2026',
      type: 'Certification',
      icon: 'mdi:microsoft-windows',
    },
    {
      degree: 'Diploma in English',
      institution: 'ORATION City Campus',
      date: '2023',
      type: 'Diploma',
      icon: 'mdi:translate',
    },
    {
      degree: 'Basic Psychology Course',
      institution: 'ORATION City Campus',
      date: '2023',
      type: 'Course',
      icon: 'mdi:brain',
    },
    {
      degree: 'Basic Japanese',
      institution: 'Japan Sri Lanka Cultural Foundation',
      date: '2023',
      type: 'Language Course',
      icon: 'twemoji:flag-japan',
    },
  ],

  projects: [
    {
      title: 'Face Recognition Attendance Management System',
      description: 'A Flask web application that automates student attendance using face recognition, with manual and QR code alternatives.',
      features: [
        { title: 'Face Recognition', desc: 'Uses OpenCV, LBPH Face Recognizer, and Haar Cascade to identify students and mark attendance.' },
        { title: 'Attendance Alternatives', desc: 'Supports manual attendance and QR code-based attendance when camera recognition is unavailable.' },
        { title: 'Database Management', desc: 'Stores and manages student and attendance records with MySQL.' },
      ],
      highlights: [
        'Built the backend and web interface using Python, Flask, HTML, CSS, and JavaScript.',
        'Integrated OpenCV with persistent MySQL records.',
      ],
      image: 'https://www.slashgear.com/img/gallery/the-12-best-tech-inventions-of-april-2022/an-ai-that-judges-your-face-1651772490.jpg',
      extraImages: [
        'https://tse4.mm.bing.net/th/id/OIP.rbCyUFv_OWID-WEnjDUp5QHaEJ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
      ],
      tech: ['Python', 'Flask', 'OpenCV', 'LBPH', 'Haar Cascade', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
      githubUrl: 'https://github.com/neluwasana/Face-Recognition-Attendance-Management-System',
      liveUrl: 'https://example.com',
    },
    {
      title: 'Lion Juice Bar - MERN Full-Stack Application',
      description: 'A responsive full-stack juice bar web application with an interactive React interface and MongoDB-backed data.',
      features: [
        { title: 'Responsive Interface', desc: 'Designed an interactive customer-facing interface with React.js.' },
        { title: 'Backend API', desc: 'Implemented application functionality with Node.js and Express.js REST APIs.' },
        { title: 'Data Management', desc: 'Used MongoDB to store and manage application data.' },
      ],
      highlights: [
        'Built a complete MERN stack application with frontend and backend integration.',
        'Designed responsive application flows for a juice bar business.',
      ],
      image: 'https://tse3.mm.bing.net/th/id/OIP.jbttWkPWtJl0E2jddm1-ZgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
      extraImages: [
        'https://tse2.mm.bing.net/th/id/OIP.bTJMT7uIhq3v86tf-bdfgAHaEJ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
      ],
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      githubUrl: 'https://github.com/neluwasana/Lion-Juice-Bar-MERN-Full-Stack-Web-Application',
      liveUrl: 'https://example.com',
    },
    {
      title: 'Shop Lite - Retail Billing & Inventory Management System',
      description: 'A PHP and MySQL billing and inventory application with stock metrics, restocking, bill management, and printable receipts.',
      features: [
        { title: 'Billing Workflow', desc: 'Calculates totals automatically and stores generated bills as JSON.' },
        { title: 'Inventory Dashboard', desc: 'Displays live stock metrics and low-stock alerts, with a restock feature.' },
        { title: 'Bill Management', desc: 'Supports viewing, editing, deleting, and printing bills.' },
      ],
      highlights: [
        'Built a full-stack PHP and MySQL retail management application.',
        'Implemented JSON-based bill storage and stock monitoring.',
      ],
      image: 'https://i.pinimg.com/736x/c4/b1/54/c4b1542616759472f5d14d2b137c6ad8.jpg',
      extraImages: [
        'https://www.logicerp.com/blog/wp-content/uploads/2026/01/OGIC-ERP-Grocery-Shop-Billing-Software-Complete-Buyer-Guide-for-Modern-Retailers.jpg',
      ],
      tech: ['PHP', 'MySQL', 'HTML', 'CSS'],
      githubUrl: 'https://github.com/neluwasana/Shop-Lite-Retail-Billing-Inventory-Management-System',
      liveUrl: 'https://example.com',
    },
    {
      title: 'Student Attendance Management System',
      description: 'A browser-based student management system for attendance and student record operations.',
      features: [
        { title: 'Student Records', desc: 'Provides add, edit, search, and delete operations for student information.' },
        { title: 'QR Identification', desc: 'Generates QR codes for student identification and attendance tracking.' },
        { title: 'Local Data Storage', desc: 'Uses browser local storage for persistent student records.' },
      ],
      highlights: [
        'Built a responsive interface with HTML, CSS, and JavaScript.',
        'Implemented QR code generation and browser-based storage.',
      ],
      image: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=2000&auto=format&fit=crop',
      extraImages: [
        'https://img.freepik.com/premium-vector/gold-foil-id-card-template_619235-1722.jpg?w=1380',
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'Local Storage', 'QR Code'],
      githubUrl: 'https://github.com/neluwasana/Student-Attendance-Management-System',
      liveUrl: 'https://example.com',
    },
    {
      title: 'Northline Car Rental Management System',
      description: 'A Laravel-based car rental management system for Northline Rentals, Sri Lanka. Features include vehicle management, vehicle categories, rental inquiry submissions, email notifications, and an admin dashboard.',
      features: [
        { title: 'Vehicle Management', desc: 'Manage vehicle details, categories, and rental availability through the application.' },
        { title: 'Admin Dashboard', desc: 'Provides secure authentication and vehicle CRUD operations for administrators.' },
        { title: 'Rental Inquiries', desc: 'Sends customer rental inquiry details to the administrator by email.' },
        { title: 'Database Management', desc: 'Uses MySQL to store vehicle and rental inquiry records.' },
      ],
      highlights: [
        'Developed a Laravel-based web application to manage vehicle details, categories, and rental inquiries.',
        'Implemented an admin dashboard with secure authentication and vehicle CRUD operations.',
        'Integrated email notifications to send customer rental inquiries to the administrator.',
        'Used MySQL to store and manage vehicle and rental inquiry records.',
      ],
      image: 'https://tse4.mm.bing.net/th/id/OIP.nF9dU3wHWziX5rwjnXLmkwHaE8?r=0&w=1536&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3',
      extraImages: [
        'https://tse2.mm.bing.net/th/id/OIP.jIDE1qlIFAeUaFrh_AUqBwHaDp?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
        'https://raw.githubusercontent.com/neluwasana/northline-car-rental-system/ac335b3a12d24b3b3949ac9607d40bd11b228442/car%20images/Toyota%20Fortuner.jpg',
      ],
      tech: ['PHP', 'Laravel', 'Laravel Blade', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      githubUrl: 'https://github.com/neluwasana/northline-car-rental-system',
    },
  ],
};
