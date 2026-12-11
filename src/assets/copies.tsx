export const youtubeVideos = [
  {
    videoId: "c0BD83TTN2g",
    videoTitle:
      "Years after a faulty incubator killed 25 chicks I redeem myself with a risk-assessed incubator.",
  },
  {
    videoId: "ipwiKTBkyi0",
    videoTitle:
      "We created our own decentralised currency system to simplify the basics of bitcoin and blockchain.",
  },
  {
    videoId: "nACGXdyO0Jw",
    videoTitle:
      "One invention for every day of the Valentine's Week hoping to finally get a girlfriend.",
  },
  {
    videoId: "5cn1-zTlr6c",
    videoTitle: "A set of inventions that may or may not help us hike easily.",
  },
  {
    videoId: "5MhvuZvl0Pk",
    videoTitle:
      "We oversimplified our favourite projects from Nepal's biggest tech festival.",
  },
  {
    videoId: "jsEMLAb3UFE",
    videoTitle:
      "We oversimplified the basic concept of electricity (current voltage and power) which troubled a lot of casuals.",
  },
  {
    videoId: "qH0R85JNOHU",
    videoTitle:
      "We competed against each other to see who could make the most unnecessary invention.",
  },
  {
    videoId: "50Pt141f-Mg",
    videoTitle:
      "A plasma speaker created out of a flyback transformer from an old Television set.",
  },
  {
    videoId: "o0eYXKOH0rQ",
    videoTitle:
      "A propanol-fueled turret cannon we made just for the fun of it.",
  },
  {
    videoId: "0DCpCSC6Efc",
    videoTitle:
      "Series of unnecessary inventions to to brush teeth, cook food, clean rooms, do dishes and talk to girls.",
  },
  {
    videoId: "UNcxobltQyU",
    videoTitle:
      "A Capacitor Gun that served as a safe and legal alternative to firecrackers which were banned in Nepal.",
  },
  {
    videoId: "4ZWP32GZ8BM",
    videoTitle:
      "A RC Fiber Glass Boat to sail across ponds and holy rivers during heavy monsoon floods.",
  },
];

export const jobExperience = [
  {
    title: "Co-Founder & Lead Engineer",
    organization: "Makit Labs (Educational Robotics)",
    date: "Feb 2024 – Jul 2026",
    place: "Kathmandu, Nepal",
    points: [
      "Co-founded a bootstrapped startup and led its six-person team from concept to market: product direction, hiring, and management.",
      "Led development of two products from scratch, a modular multi-robot kit and a quadruped robot dog for learning robotics, owning their mechanical, electrical, and firmware design.",
      "Validated both in classrooms at 10 partner institutions, personally teaching most classes for 1,000+ students.",
    ],
    media: [
      { type: "image" as const, src: "/photo/car-kit.jpg", caption: "Robotics kit: one kit, many robots" },
      { type: "image" as const, src: "/photo/robot-dog2.jpg", caption: "Robot dog kit (open source)" },
      { type: "image" as const, src: "/photo/students.jpg", caption: "1,000+ students taught" },
    ],
    button: [{ title: "makitlabs.com", link: "https://makitlabs.com" }],
  },
  {
    title: "Lecturer",
    organization: "Kantipur College of Management and Information Technology",
    date: "May 2024 – Jul 2026",
    place: "Kathmandu, Nepal",
    points: [
      "Taught Discrete Mathematics, Digital Logic, and Computer Networks.",
    ],
  },
  {
    title: "Electronics Engineer",
    organization: "Sandbox Software Pvt. Ltd.",
    date: "Jan 2024 – Apr 2024",
    place: "Pokhara, Nepal",
    points: [
      "Led hardware development and production of 1,000 HID devices (keyboards and mice) built on microcontrollers and ASICs.",
    ],
  },
  {
    title: "Robotics Engineer",
    organization: "North Star Developer’s Village",
    date: "Aug 2023 – Sep 2023",
    place: "Kathmandu, Nepal",
    points: [
      "Built camera-based person following for a wheeled ROS robot using deep-learning tracking and SLAM; 75% tracking accuracy.",
    ],
  },
];

export const Projects = [
  {
    id: "vtol",
    title: "Reusable Autonomous VTOL Vehicle",
    organization: "Undergraduate Thesis, Pulchowk Campus",
    date: "2023",
    place: "",
    points: [
      "Built a VTOL vehicle with a custom flight computer (IMU, barometer, GPS, LiDAR) and GNC software; demonstrated autonomous takeoff and landing.",
      "Implemented sensor-fusion pose estimation with an asynchronous EKF, cutting GPS horizontal noise by 96% for sub-meter position accuracy.",
      "Ran 250 Hz embedded attitude estimation; identified models via MOESP and designed an LQG controller with integral action.",
      "Developed MPC trajectory tracking in CasADi/IPOPT; multiple shooting made solves 20× faster.",
    ],
    // Loops the whole YouTube video (add start/end in seconds to loop just a section).
    clip: { videoId: "sy4MgeHsBhg" },
    button: [
      {
        title: "GitHub",
        link: "https://github.com/sakar111/UAV-Model-Rocket-with-Guidance-Navigation-and-Control",
      },
      {
        title: "Thesis Report",
        link: "https://elibrary.tucl.edu.np/JQ99OgQIizUxyjI9nB0on9OyLkqsGIf4/api/core/bitstreams/50768bc5-b571-4bc2-9ae1-6c3d998d0251/content",
      },
    ],
  },
  {
    id: "quadruped",
    title: "Open-Source 12-DOF Quadruped Robot",
    organization: "Makit Labs",
    date: "",
    place: "",
    points: [
      "Designed a low-cost (sub-$80) 12-DOF quadruped robot with custom mechanical and embedded system architecture.",
      "Developed Python GUI tools for kinematics, calibration, stabilization, and real-time control.",
      "Developed crawl and trot gaits validated in physics-based simulation and on real hardware.",
      "Implemented IMU-based stabilization and calibration pipelines for robust locomotion under disturbances.",
      "Led iterative mechanical and control design through multiple hardware revisions and open-sourced the complete platform.",
    ],
    clip: { videoId: "LkegFqLjT9M" },
    button: [
      {
        title: "GitHub",
        link: "https://github.com/Third-World-Nerd/Robot-Dog",
      },
    ],
  },
];

export const education = [
  {
    school: "University of Nevada, Reno",
    degree: "M.S. in Electrical Engineering",
    date: "Aug 2026 – May 2028 (Expected)",
    detail: ["Graduate Research Assistant, Autonomous Systems Laboratory"],
  },
  {
    school: "Pulchowk Campus, Tribhuvan University (4% acceptance rate)",
    degree: "B.E. in Electronics, Communication & Information Engineering · Full Scholarship",
    date: "2018 – 2023",
    detail: [
      "Ranked 24th of 16,000 (top 0.2%) in the national engineering entrance exam; 1st in program.",
      "Graduated 9th of 500+ in program.",
    ],
  },
];

export const honors = [
  "Winner, National Science Exhibition (2018).",
  "Hardware Coordinator, LOCUS 2023: ran six robotics contests for 20,000+ visitors.",
];

export const skills = [
  {
    group: "Hardware",
    items: ["Analog/mixed-signal design", "Multilayer PCB (Altium, KiCad)", "LTspice", "Board bring-up", "Oscilloscope-based debugging", "Hardware validation/test"],
  },
  {
    group: "Embedded",
    items: ["C/C++", "STM32", "ESP32", "Teensy", "Raspberry Pi", "NVIDIA Jetson", "FreeRTOS", "I2C", "SPI", "UART", "JTAG/SWD debugging (ST-Link/J-Link)"],
  },
  {
    group: "Robotics & Controls",
    items: ["ROS 2", "ArduPilot", "MAVLink", "SLAM", "PID", "LQR/LQG", "MPC", "Kalman filtering", "System ID"],
  },
  {
    group: "Software & Tools",
    items: ["Python", "MATLAB/Simulink", "VHDL (coursework)", "Signal processing", "Computer vision", "Fusion 360", "Git"],
  },
];
