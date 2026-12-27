export interface EngineeringProject {
  id: string;
  title: string;
  stack: string[];
  description: string;
  engineering: string[];
  mermaid: string;
  category: "Robotics" | "UAV" | "Space" | "Automation";
  date: string;
  stage: string;
  role: string;
  aliases?: string[];
  repository?: string;
  repoLabel?: string;
  resources?: { label: string; link: string }[];
  figures?: { src: string; caption: string }[];
}

export const projectPath = (project: EngineeringProject) => "/projects/" + project.id;
export const engineeringProjects: EngineeringProject[] = [
  {
    id: "aerothon-2026",
    title: "AeroTHON · Autonomous quadrotor",
    category: "UAV",
    date: "2026",
    stage: "MATLAB simulation",
    role: "Flight dynamics and controller comparison",
    description:
      "I modelled a 1.8 kg quadrotor for AeroTHON and compared how two controllers respond to a roll command. I also tested how a wind gust affects hover in simulation.",
    stack: ["MATLAB", "Flight dynamics", "PID control", "LQR", "Quadrotor modelling"],
    repository: "https://github.com/sudoaptinstalltarun/AeroTHON-2026-Challengers-Simulations",
    resources: [
      {
        label: "Model parameters",
        link: "https://github.com/sudoaptinstalltarun/AeroTHON-2026-Challengers-Simulations/blob/e6ce4df92c1c0bc21dc3b86d8e4c534ffb713418/src/drone_params.m",
      },
    ],
    figures: [
      {
        src: "/evidence/controls.png",
        caption:
          "Simulated roll response. Blue shows PID and red shows LQR. The curves reach different steady-state angles.",
      },
      {
        src: "/evidence/wind.png",
        caption: "Simulated gust response. The highlighted interval runs from 3.0 to 3.5 seconds.",
      },
    ],
    engineering: [
      "I modelled a quadrotor carrying 100 g and simulated step responses for roll, pitch, yaw and altitude.",
      "I compared PID and LQR roll responses. The PID trace overshoots, while the LQR trace settles at a lower angle. The different final angles matter when comparing overshoot.",
      "I applied a half-second gust at three seconds and compared the roll response at several wind speeds.",
    ],
    mermaid: `graph TD
  A[Mass, arm length and inertia] --> B[Roll dynamics]
  B --> C[PID controller]
  B --> D[LQR controller]
  C --> E[Step response comparison]
  D --> E
  F[Wind disturbance] --> G[Hover simulation]
  C --> G
  G --> H[Roll error over time]`,
  },
  {
    id: "autonomous-mobile-robot",
    title: "Autonomous mobile robot",
    category: "Robotics",
    date: "Since Jan 2026",
    stage: "Robot prototype",
    role: "ROS 2 integration, mapping and navigation",
    description:
      "I built a differential-drive robot around a Raspberry Pi 5. It maps indoor spaces with LiDAR and SLAM Toolbox, then uses Nav2 to plan routes around obstacles.",
    stack: ["ROS 2 Jazzy", "Nav2", "SLAM Toolbox", "Raspberry Pi 5", "Python/C++", "LiDAR"],
    aliases: ["AMR"],
    repository: "https://github.com/sudoaptinstalltarun/articulat_bot",
    repoLabel: "Simulation repo",
    resources: [
      {
        label: "Map settings",
        link: "https://github.com/sudoaptinstalltarun/articulat_bot/blob/01230bd8d312fbbc9ed056bbfdbe660ce3a37bc0/src/my_bot/config/my_map.yaml",
      },
    ],
    figures: [
      {
        src: "/evidence/my_map.png",
        caption:
          "Gazebo map from the Jazzy workspace. The 177 × 146 cells cover 8.85 × 7.30 m. Black marks obstacles, white marks free space and grey marks unknown space.",
      },
    ],
    engineering: [
      "I linked wheel encoders and motor control to a Raspberry Pi and used a differential-drive model for odometry.",
      "I used SLAM Toolbox to build an occupancy grid from LiDAR scans. Each cell in the Gazebo map covers 5 cm.",
      "I worked on Nav2 costmaps for obstacle avoidance. The public repository covers the Gazebo mapping setup.",
    ],
    mermaid: `graph TD
    classDef hw fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#fff;
    classDef sw fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff;
    classDef nav2 fill:#1e293b,stroke:#f59e0b,stroke-width:2px,color:#fff;

    subgraph Compute [Raspberry Pi 5 / ROS 2 Jazzy]
        SLAM[SLAM Toolbox]:::sw
        AMCL[Localization AMCL]:::sw
        Nav2[Nav2 Stack / BT]:::nav2
    end

    subgraph Physical [Hardware Layer]
        Lidar[2D LiDAR]:::hw
        Enco[Wheel Encoders]:::hw
        Driver[Motor Driver]:::hw
    end

    Lidar -->|/scan| SLAM
    Enco -->|/odom| AMCL
    SLAM -->|/map| Nav2
    AMCL --> Nav2
    Nav2 -->|/cmd_vel| Driver`,
  },
  {
    id: "ice-path",
    title: "ICE-PATH · Lunar rover planning",
    category: "Space",
    date: "2026",
    stage: "Synthetic terrain",
    role: "Radar fusion and route planning with the hackathon team",
    description:
      "Our team used synthetic lunar terrain and radar signals to rank landing sites and plan rover routes for ISRO’s Bharatiya Antariksh Hackathon.",
    stack: ["Python", "FastAPI", "React.js", "Vite", "DFSAR Radar Fusion", "A* Search Algorithm", "pytest"],
    repository: "https://github.com/sudoaptinstalltarun/ICE-PATH",
    resources: [
      {
        label: "Mission report",
        link: "https://github.com/sudoaptinstalltarun/ICE-PATH/blob/639f30ea2714b8254ab8f6f8ebb641a452a67634/pipeline/output/mission_report.md",
      },
    ],
    engineering: [
      "We generated synthetic terrain and dual-band radar signals modelled on Chandrayaan-2 products.",
      "Combining the two radar bands rejected 19 cells that a single band flagged as potential ice in the example run.",
      "Both route preferences produced the same 1.56 km traverse with 11 waypoints to Target Beta. The simulated maximum slope was 14.71°.",
    ],
    mermaid: `graph TD
    classDef radar fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#fff;
    classDef process fill:#1e293b,stroke:#a855f7,stroke-width:2px,color:#fff;
    classDef out fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff;

    subgraph Input [Synthetic lunar inputs]
        LBand[Simulated L-band radar]:::radar
        SBand[Simulated S-band radar]:::radar
        DEM[Digital Elevation Models]:::radar
    end

    subgraph Fusion [Explainable Fusion Logic]
        Index[Ice Confidence Index]:::process
        Filter[Roughness / Terrain Filter]:::process
    end

    subgraph Plan [FastAPI / A* Planner]
        Rank[Landing Site Ranker]:::out
        AStar[Weighted A* Traverse Planner]:::out
        Dash[Interactive React Dashboard]:::out
    end

    LBand --> Index
    SBand --> Index
    DEM --> Filter
    Index --> Filter
    Filter --> Rank
    Rank --> AStar
    AStar --> Dash`,
  },
  {
    id: "agridrone-audit",
    title: "AgriDrone · Crop monitoring",
    category: "UAV",
    date: "Since Sep 2024",
    stage: "Team Challengers",
    role: "Crop detection and GPS integration",
    description:
      "Our aerial vision system pairs crop detections with GPS coordinates to map crop health and support irrigation audits with Team Challengers.",
    stack: ["YOLOv5", "OpenCV", "Edge AI", "MAVLink", "Team Challengers"],
    aliases: ["agriculture", "AgriDrone Audit", "crop health"],
    engineering: [
      "I used YOLOv5 and OpenCV to detect crop features in aerial images.",
      "I paired detections with GPS coordinates from MAVLink telemetry so the team could locate observations on a field map.",
      "The map helps direct irrigation audits to areas that need inspection. Detection alone does not measure water use.",
    ],
    mermaid: `graph LR
    classDef hw fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#fff;
    classDef ai fill:#1e293b,stroke:#a855f7,stroke-width:2px,color:#fff;
    classDef logic fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff;

    subgraph UAV [Airborne Platform]
        Cam[Downward Camera]:::hw
        Inference[YOLOv5 Model]:::ai
        Parse[Data Parser]:::logic
        Flight[Flight Controller / Pixhawk]:::hw
    end

    subgraph Ground [GCS]
        Log[Telemetry Logs / Mapping]:::logic
    end

    Cam --> Inference
    Inference -->|Detection| Parse
    Flight -->|MAVLink Telemetry| Parse
    Parse -->|Combined Data Stream| Log`,
  },
  {
    id: "deepspace-anomaly",
    title: "Spacecraft anomaly detection",
    category: "Space",
    date: "2026",
    stage: "Simulated telemetry",
    role: "Model comparison and anomaly response logic",
    description:
      "I compared four anomaly detectors on simulated telemetry and built a dashboard that maps unusual sensor readings to recovery actions.",
    stack: ["Python", "Isolation Forest", "PCA", "One-Class SVM", "Z-score", "Jupyter"],
    repository: "https://github.com/sudoaptinstalltarun/deep-space-anomaly-detection",
    resources: [
      {
        label: "Evaluation code",
        link: "https://github.com/sudoaptinstalltarun/deep-space-anomaly-detection/blob/9bc3b56e8deb58608b0c9de01ccd24d914682272/main_pipeline.py#L250-L262",
      },
      { label: "Completion Letter", link: "/isa_project_completion_letter.pdf" },
      { label: "Participation Certificate", link: "/isa_participation_certificate.pdf" },
    ],
    engineering: [
      "I generated simulated engine and spacecraft sensor records and compared four anomaly detection methods.",
      "I used PCA reconstruction error as a proxy for an autoencoder. The published run uses synthetic C-MAPSS-style engine data.",
      "Isolation Forest and the Z-score baseline had similar AUC values. Their false alarm rates were 2.4% and 8.0% respectively, an important difference for automated recovery.",
    ],
    mermaid: `graph LR
    classDef data fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#fff;
    classDef model fill:#1e293b,stroke:#a855f7,stroke-width:2px,color:#fff;
    classDef control fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff;

    subgraph Inputs [Simulated telemetry streams]
        CMAPSS[Synthetic engine data]:::data
        System[Subsystem Sensor Feed]:::data
        Weather[Space Weather/Solar Storms]:::data
    end

    subgraph Inference [Onboard ML Pipeline]
        Forest[Isolation Forest / SVM / Z-score]:::model
        PCA[PCA reconstruction]:::model
        RUL[RUL Prediction Node]:::model
    end

    subgraph Action [Decision & UI]
        Engine[Autonomous Decision Engine]:::control
        UI[Mission Control Dashboard]:::control
    end

    CMAPSS --> Forest
    System --> PCA
    Weather --> Forest
    Forest -->|Anomaly Flag| Engine
    PCA -->|Reconstruction Error| Engine
    CMAPSS --> RUL
    RUL -->|Time-to-Failure| Engine
    Engine -->|Trigger Corrective Script| Subsystems:::control
    Engine -->|Update Stream| UI`,
  },
  {
    id: "hybrid-navigation-system",
    title: "Articubot · Hybrid navigation",
    category: "Robotics",
    date: "2026",
    stage: "Gazebo simulation",
    role: "Camera-based steering and navigation integration",
    description:
      "A simulated mobile robot switches between Nav2 route planning and camera-based line following. A velocity multiplexer resolves competing commands.",
    stack: ["ROS 2", "Nav2", "OpenCV", "Gazebo", "Twist Mux", "PID Control"],
    repository: "https://github.com/sudoaptinstalltarun/Articubot-Line-Navigator",
    resources: [
      {
        label: "TF tree",
        link: "https://github.com/sudoaptinstalltarun/Articubot-Line-Navigator/blob/1790047c9284416d5220adc5789f8664dc12e6aa/frames_2026-03-14_06.48.15.pdf",
      },
      {
        label: "Line follower",
        link: "https://github.com/sudoaptinstalltarun/Articubot-Line-Navigator/tree/master/src/line_follower_pkg",
      },
    ],
    figures: [
      {
        src: "/evidence/final.png",
        caption:
          "Saved SLAM occupancy grid. The bounding area spans 9.90 × 9.90 m. Black lines mark occupied cells.",
      },
    ],
    engineering: [
      "I used OpenCV to isolate the line in the camera image. Its offset from the image centre provides the steering error.",
      "I connected line following to a navigation action and routed competing velocity commands through a multiplexer.",
      "The saved occupancy grid has 198 cells on each side at 5 cm per cell. The linked TF tree shows how the sensor frames connect.",
    ],
    mermaid: `graph TD
    classDef sim fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#fff;
    classDef vision fill:#1e293b,stroke:#a855f7,stroke-width:2px,color:#fff;
    classDef nav fill:#1e293b,stroke:#f59e0b,stroke-width:2px,color:#fff;
    classDef mux fill:#1e293b,stroke:#ef4444,stroke-width:2px,color:#fff;

    subgraph Simulation [Gazebo Physics]
        Robot[URDF Model]:::sim
        Sensors[Camera / LiDAR / Odom]:::sim
    end

    subgraph Global [ROS 2 Nav2 Stack]
        SLAM[SLAM Toolbox / AMCL]:::nav
        Nav2[Nav2 Controller]:::nav
    end

    subgraph Local [Vision Action Server]
        CV[OpenCV HSV Filter]:::vision
        PID[PID Line Tracker]:::vision
    end

    Mux[Twist Multiplexer]:::mux

    Sensors -->|/scan & /odom| SLAM
    SLAM --> Nav2
    Sensors -->|/camera/image_raw| CV
    CV --> PID

    Nav2 -->|nav_cmd_vel| Mux
    PID -->|vision_cmd_vel| Mux
    Mux -->|Arbitrated /cmd_vel| Robot`,
  },
  {
    id: "warehouse-picking",
    title: "Warehouse picking robot",
    category: "Robotics",
    date: "2026",
    stage: "Gazebo simulation",
    role: "Task scheduling and perception with Sudo Squad",
    description:
      "Our team used OpenCV and ArUco markers to identify items in a simulated warehouse and update the robot’s picking order as priorities changed.",
    stack: [
      "ROS 2 Humble",
      "OpenCV",
      "ArUco Markers",
      "A* Planner",
      "DWA Controller",
      "SLAM Toolbox",
      "Gazebo Classic",
    ],
    repository: "https://github.com/sudoaptinstalltarun/smart-warehouse-bot",
    resources: [
      {
        label: "Task scheduler",
        link: "https://github.com/sudoaptinstalltarun/smart-warehouse-bot/blob/a7dc47cc736b2d6a3cbe029bbccf6aac1a2658c6/warehouse_robot/task_scheduler.py",
      },
    ],
    engineering: [
      "Our team used ArUco markers to identify picks in Gazebo.",
      "The scheduler ranks tasks using 0.6 × distance + 0.2 × weight − 0.5 × priority. It selects the lowest score, so an urgent order can outrank a nearer one.",
      "When an order arrives, the scheduler re-evaluates the queue and passes the next destination to the navigation stack.",
    ],
    mermaid: `graph TD
    classDef perception fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#fff;
    classDef scheduler fill:#1e293b,stroke:#a855f7,stroke-width:2px,color:#fff;
    classDef nav fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff;

    subgraph Vision [Perception Engine]
        Camera[RGB Camera Stream]:::perception
        Aruco[ArUco Target Detection]:::perception
        Filter[Multi-Frame Temp Filter]:::perception
    end

    subgraph Decision [Dynamic Scheduler]
        Queue[Order Task Queue]:::scheduler
        Cost[Cost Solver weight/dist]:::scheduler
    end

    subgraph Navigation [ROS2 Nav2 & Safety]
        SLAM[SLAM Toolbox Mapping]:::nav
        Nav2[A* Global / DWA Local]:::nav
        Clamp[Velocity Clamping / Safety]:::nav
    end

    Camera --> Aruco
    Aruco --> Filter
    Filter -->|Validated Pick XYZ| Cost
    Queue --> Cost
    Cost -->|Active Target Command| Nav2
    SLAM --> Nav2
    Nav2 --> Clamp
    Clamp -->|Safe Velocity Commands| Motors:::nav`,
  },
  {
    id: "smart-room-occupancy",
    title: "Room occupancy detection",
    category: "Automation",
    date: "Nov 2025",
    stage: "Sahyadri College",
    role: "Data preparation and occupancy modelling",
    description:
      "An edge computing project at Sahyadri College that uses sensor data to estimate whether a room is occupied on hardware with limited memory and processing power.",
    stack: ["AI/ML", "Data Modeling", "Sensor Fusion", "Edge Deployment", "TensorFlow"],
    engineering: [
      "I prepared sensor readings and trained a model to classify rooms as occupied or empty.",
      "I worked on reducing the resources needed to run inference on an embedded device.",
    ],
    mermaid: `graph TD
    classDef preprocess fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#fff;
    classDef ml fill:#1e293b,stroke:#a855f7,stroke-width:2px,color:#fff;
    classDef deploy fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff;

    subgraph Raw [Data Acquisition]
        Sensors[PIR / Temperature / Image]:::preprocess
    end

    subgraph Pipeline [Training Workflow]
        Pre[Pre-processing / Feature Eng]:::ml
        Train[Model Training / Data Modeling]:::ml
    end

    subgraph Edge [Inference Layer]
        Opt[Model Optimization]:::deploy
        Infer[Edge Inference]:::deploy
    end

    Sensors --> Pre
    Pre --> Train
    Train --> Opt
    Opt --> Infer
    Infer -->|Occupancy State| Action:::deploy`,
  },
  {
    id: "catapult-launcher",
    title: "Portable UAV launcher",
    category: "UAV",
    date: "Feb – May 2025",
    stage: "NIT Karnataka internship",
    role: "Mechanical design and finite element analysis",
    description:
      "At NIT Karnataka, I designed a portable catapult for fixed-wing aircraft and analysed the structure under launch loads in ANSYS Workbench.",
    stack: ["SolidWorks", "Ansys Workbench", "FEA Simulation", "Aerodynamics", "Mechanical Design"],
    engineering: [
      "I built the launcher assembly in SOLIDWORKS and reviewed how its components fit together.",
      "I used ANSYS Workbench to model how the structure deflects under load and identify stress concentrations for further design review.",
    ],
    mermaid: `graph TD
    classDef process fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#fff;
    classDef validation fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff;
    classDef result fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff;

    subgraph Design [Mechanical Workflow]
        CAD[SolidWorks 3D Modeling]:::process
        Assembly[Tolerance Assembly]:::process
    end

    subgraph Sim [Simulation Layer]
        FEA[Ansys Structural Analysis]:::validation
        Stress[Stress/Load Testing]:::validation
    end

    subgraph Fabrication [Validation]
        Limit[Operational Limit Validated]:::result
    end

    CAD --> Assembly
    Assembly --> FEA
    FEA --> Stress
    Stress --> Limit`,
  },
  {
    id: "smart-surveillance-robot",
    title: "Remote surveillance robot",
    category: "Robotics",
    date: "Apr 2025",
    stage: "Robot prototype",
    role: "Camera streaming and motor communication",
    description:
      "A Raspberry Pi processes camera images while an Arduino handles the motors. A serial link lets the two boards coordinate motion.",
    stack: ["Raspberry Pi", "Arduino IDE", "Distributed Control", "Serial Comms", "OpenCV"],
    engineering: [
      "I used a Raspberry Pi for camera processing and an Arduino for motor commands.",
      "I connected the boards over UART so that the motor controller could handle commands independently of the camera stream.",
    ],
    mermaid: `graph LR
    classDef pi fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#fff;
    classDef ard fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff;
    classDef output fill:#1e293b,stroke:#f59e0b,stroke-width:2px,color:#fff;

    subgraph HighLevel ["Raspberry Pi (Perception)"]
        Server[Web Video Server]:::pi
        Logic[High Level Control Logic]:::pi
    end

    subgraph LowLevel ["Arduino (Actuation)"]
        Comms[UART Serial Interface]:::ard
        Motion[Movement Controller]:::ard
    end

    Server -.->|Live Feed| Logic
    Logic -->|Serial Command| Comms
    Comms --> Motion
    Motion -->|Actuation| Motors:::output`,
  },
  {
    id: "articulate-x",
    title: "ArticulateX · Robotic arm",
    category: "Robotics",
    date: "Dec 2024 – Jan 2025",
    stage: "Sahyadri College",
    role: "Manipulator kinematics and joint control",
    description:
      "A five-axis manipulator uses forward and inverse kinematics to turn target coordinates into joint angles and plan gripper movements.",
    stack: [
      "Kinematics (FK/IK)",
      "Trajectory Planning",
      "Multi-DoF Control",
      "Microcontrollers",
      "Robotic Arm",
    ],
    engineering: [
      "I modelled the relationship between joint angles and gripper position using forward kinematics.",
      "I used inverse kinematics to convert a target position into joint commands and worked on synchronising the servos.",
    ],
    mermaid: `graph LR
    classDef compute fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#fff;
    classDef sw fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff;
    classDef motor fill:#1e293b,stroke:#f59e0b,stroke-width:2px,color:#fff;

    subgraph Input [Goal State]
        Pose[Target Pose XYZ]:::compute
    end

    subgraph Planning [Compute Layer]
        IK[Inverse Kinematics Solver]:::sw
        Path[Trajectory Planner]:::sw
    end

    subgraph Control [Embedded Layer]
        Micro[Joint Controller Node]:::compute
        Motors[Servo Drivers / Motors]:::motor
    end

    Pose --> IK
    IK -->|Joint Angles| Path
    Path -->|Trajectory Data| Micro
    Micro -->|PWM Commands| Motors`,
  },
  {
    id: "autonomous-drone",
    title: "Autonomous flight control",
    category: "UAV",
    date: "Jul 2024",
    stage: "Team Challengers",
    role: "Flight controller setup and position hold",
    description:
      "With Team Challengers, I worked on GPS waypoint missions, position hold and flight controller failsafes for an autonomous UAV.",
    stack: ["GPS Navigation", "Flight Controllers", "MAVLink", "Failsafes", "Team Challengers"],
    engineering: [
      "I worked on GPS position hold and tuned the controller for stable hover.",
      "Our team configured waypoint missions and reviewed how the controller responds to a loss of signal.",
    ],
    mermaid: `graph TD
    classDef pilot fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#fff;
    classDef sw fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff;
    classDef act fill:#1e293b,stroke:#f59e0b,stroke-width:2px,color:#fff;

    subgraph GCS [Ground Station]
        Missions[Mission Planner]:::sw
    end

    subgraph Autopilot [Flight Controller]
        EKF[Extended Kalman Filter]:::sw
        Logic[Nav Logic / RTL Failsafe]:::sw
        PID[PID Controllers]:::sw
    end

    subgraph Physical [Hardware Layer]
        Sensors[GPS / IMU / Baro]:::pilot
        Motors[ESCs / Motors]:::act
    end

    Missions -->|Waypoint Mission| Logic
    Sensors -->|Raw Data| EKF
    EKF -->|State Estimate| Logic
    Logic -->|Control Signal| PID
    PID -->|PWM| Motors`,
  },
];

function normalize(value: string) {
  return value.toLowerCase().replace(/[\s·-]+/g, "");
}

export function matchesSearch(p: EngineeringProject, query: string) {
  const term = normalize(query);
  const values = [
    p.title,
    p.category,
    p.role,
    p.description,
    p.stage,
    ...p.stack,
    ...p.engineering,
    ...(p.aliases ?? []),
  ];
  return !term || values.some((value) => normalize(value).includes(term));
}
