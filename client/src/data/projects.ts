export interface EngineeringProject {
  id: string;
  title: string;
  stack: string[];
  description: string;
  engineering: string[];
  mermaid: string;
  buttons: { label: string; link?: string }[];
}

export const engineeringProjects: EngineeringProject[] = [
  {
    id: "ice-path",
    title: "ICE-PATH · Lunar rover planning",
    stack: ["Python", "FastAPI", "React.js", "Vite", "DFSAR Radar Fusion", "A* Search Algorithm", "pytest"],
    description: "For ISRO’s Bharatiya Antariksh Hackathon, our team combined lunar radar and terrain data to rank landing sites and plan rover routes near the south pole.",
    engineering: [
      "Fuses dual-frequency (L/S-band) DFSAR radar data with terrain and illumination models into an explainable 'Ice Confidence Index', rejecting single-band false positives from rough terrain.",
      "Ranks candidate landing sites against safety and resource constraints, including slope hazard, illumination profiles, communication line-of-sight, and ice potential.",
      "Plans rover traverses with a weighted A* search supporting customized Safety-First and Shortest-Path profiles that re-run dynamically in-browser when selecting different sites.",
      "Developed the end-to-end data pipeline, radar fusion logic, and FastAPI back-end API verified with a comprehensive pytest suite."
    ],
    mermaid: `graph TD
    classDef radar fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#fff;
    classDef process fill:#1e293b,stroke:#a855f7,stroke-width:2px,color:#fff;
    classDef out fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff;
    
    subgraph Input [Chandrayaan-2 Data]
        LBand[DFSAR L-band Radar]:::radar
        SBand[DFSAR S-band Radar]:::radar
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
    buttons: [
      { label: "GitHub Repo", link: "https://github.com/sudoaptinstalltarun/ICE-PATH" }
    ]
  },
  {
    id: "aerothon-2026",
    title: "AeroTHON · Autonomous quadrotor",
    stack: ["ROS 2 Humble", "PX4 Autopilot", "MAVROS", "YOLOv8", "Jetson Nano", "MATLAB/Simulink", "Gazebo SITL"],
    description: "A 1.8 kg quadrotor for aerial surveillance and delivery. ROS 2 and PX4 handle waypoint flight, while a vision node locates the drop target.",
    engineering: [
      "Architected a full ROS 2 Humble + PX4/MAVROS offboard control pipeline on a Jetson Nano interfacing with PX4 over serial, achieving stable waypoint navigation and takeoff sequences.",
      "Built a YOLOv8 real-time target identification node with PID-based camera-to-ground offset correction to trigger precision payload release.",
      "Performed flight dynamics simulation in Simulink to model 4-axis control loop response, wind shear disturbances, and evaluate PID vs LQR stability.",
      "Validated the complete navigation and vision stack inside a custom Gazebo SITL environment before physical test flights."
    ],
    mermaid: `graph TD
    classDef jetson fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#fff;
    classDef pixhawk fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff;
    classDef ground fill:#1e293b,stroke:#f59e0b,stroke-width:2px,color:#fff;
    
    subgraph Jetson [Jetson Nano - ROS 2 Humble]
        YOLO[YOLOv8 CV Node]:::jetson
        PID[PID Pixel-to-Metre Target Calc]:::jetson
        Nav[Autonomy Mission Coordinator]:::jetson
    end
    
    subgraph Pixhawk [Pixhawk Flight Controller - PX4]
        Mavlink[MAVROS Node]:::pixhawk
        EKF[PX4 EKF3 Estimator]:::pixhawk
        Control[Attitude/Position Loops]:::pixhawk
        Actuator[Payload Servo & Motors]:::pixhawk
    end
    
    subgraph Simulation [Gazebo SITL / MATLAB]
        Sim[Virtual Environment]:::ground
    end
    
    YOLO -->|Relative Position| PID
    PID -->|Target Vector| Nav
    Nav -->|Offboard Commands| Mavlink
    Mavlink -->|State Feedback| Nav
    EKF --> Control
    Control --> Actuator
    Sim -.->|Telemetry & Camera feed| Jetson`,
    buttons: [
      { label: "GitHub Repo", link: "https://github.com/sudoaptinstalltarun/AeroTHON-2026-Challengers-Simulations" }
    ]
  },
  {
    id: "deepspace-anomaly",
    title: "Spacecraft anomaly detection",
    stack: ["Python", "Isolation Forest", "One-Class SVM", "LSTM Autoencoder", "Jupyter Notebooks", "HTML/JS Control Board"],
    description: "I compared four models for spotting unusual spacecraft telemetry and built a simulated response system for when ground stations can’t intervene in time.",
    engineering: [
      "Built and evaluated 4 ML pipelines, achieving best-in-class anomaly detection using an Isolation Forest model (AUC-ROC: 0.976, False Alarm Rate: 2.4%).",
      "Developed a Remaining Useful Life (RUL) regression predictor based on NASA CMAPSS datasets, yielding a Mean Absolute Error of 51.8 cycles.",
      "Architected a 5-level Autonomous Decision Engine (Nominal to Critical) to trigger self-healing script protocols on simulated onboard subsystems.",
      "Created an interactive mission control dashboard in HTML/JavaScript to visualize real-time spacecraft state predictions."
    ],
    mermaid: `graph LR
    classDef data fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#fff;
    classDef model fill:#1e293b,stroke:#a855f7,stroke-width:2px,color:#fff;
    classDef control fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff;
    
    subgraph Inputs [Spacecraft Telemetry Streams]
        CMAPSS[NASA CMAPSS Data]:::data
        System[Subsystem Sensor Feed]:::data
        Weather[Space Weather/Solar Storms]:::data
    end
    
    subgraph Inference [Onboard ML Pipeline]
        Forest[Isolation Forest / SVM]:::model
        LSTM[LSTM Autoencoder]:::model
        RUL[RUL Prediction Node]:::model
    end
    
    subgraph Action [Decision & UI]
        Engine[Autonomous Decision Engine]:::control
        UI[Mission Control Dashboard]:::control
    end
    
    CMAPSS --> Forest
    System --> LSTM
    Weather --> Forest
    Forest -->|Anomaly Flag| Engine
    LSTM -->|Reconstruction Error| Engine
    CMAPSS --> RUL
    RUL -->|Time-to-Failure| Engine
    Engine -->|Trigger Corrective Script| Subsystems:::control
    Engine -->|Update Stream| UI`,
    buttons: [
      { label: "GitHub Repo", link: "https://github.com/sudoaptinstalltarun/deep-space-anomaly-detection" },
      { label: "Completion Letter", link: "/isa_project_completion_letter.pdf" },
      { label: "Participation Certificate", link: "/isa_participation_certificate.pdf" }
    ]
  },
  {
    id: "autonomous-mobile-robot",
    title: "Autonomous mobile robot",
    stack: ["ROS 2 Jazzy", "Nav2", "SLAM Toolbox", "Raspberry Pi 5", "Python/C++", "LiDAR"],
    description: "I built a differential-drive robot around a Raspberry Pi 5. It maps indoor spaces with LiDAR and SLAM Toolbox, then uses Nav2 to plan routes around obstacles.",
    engineering: [
      "Tuned global and local costmaps for robust navigation through complex environments.",
      "Developed custom hardware-middleware interface nodes on Raspberry Pi 5 to link motors and wheel encoders.",
      "Implemented localization and mapping algorithms using SLAM Toolbox and AMCL for reliable navigation."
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
    buttons: [
      { label: "GitHub Profile", link: "https://github.com/sudoaptinstalltarun" }
    ]
  },
  {
    id: "hybrid-navigation-system",
    title: "Articubot · Hybrid navigation",
    stack: ["ROS 2", "Nav2", "OpenCV", "Gazebo", "Twist Mux", "PID Control"],
    description: "A simulated mobile robot switches between Nav2 route planning and camera-based line following. A velocity multiplexer resolves competing commands.",
    engineering: [
      "Simulated a custom URDF mobile robot in Gazebo, utilizing SLAM Toolbox and AMCL for real-time mapping and localization.",
      "Developed a custom vision pipeline utilizing OpenCV (HSV filtering) and PID control for high-precision local line-tracking.",
      "Architected custom ROS 2 Action Servers and implemented a Twist Multiplexer to autonomously resolve command velocity conflicts between the global Nav2 controller and the local vision node."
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
    buttons: [
      { label: "GitHub Repo", link: "https://github.com/sudoaptinstalltarun/Articubot-Line-Navigator" }
    ]
  },
  {
    id: "warehouse-picking",
    title: "Warehouse picking robot",
    stack: ["ROS 2 Humble", "OpenCV", "ArUco Markers", "A* Planner", "DWA Controller", "SLAM Toolbox", "Gazebo Classic"],
    description: "Our team used OpenCV and ArUco markers to identify items in a simulated warehouse and update the robot’s picking order as priorities changed.",
    engineering: [
      "Engineered an OpenCV + ArUco marker detection pipeline with temporal filters to stabilize pick targets and suppress false detections.",
      "Designed a dynamic task cost-scheduler scoring distance, priority, and weight, enabling path re-planning in <200ms upon new orders.",
      "Configured Nav2 stack (A* global, DWA local) and SLAM Toolbox, integrating a safety layer with laser velocity clamps."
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
    buttons: [
      { label: "GitHub Repo", link: "https://github.com/sudoaptinstalltarun/smart-warehouse-bot" }
    ]
  },
  {
    id: "smart-room-occupancy",
    title: "Room occupancy detection",
    stack: ["AI/ML", "Data Modeling", "Sensor Fusion", "Edge Deployment", "TensorFlow"],
    description: "An edge computing project at Sahyadri College that uses sensor data to estimate whether a room is occupied on hardware with limited memory and processing power.",
    engineering: [
      "Managed the complete ML lifecycle, from data acquisition and preprocessing to model training and data modeling.",
      "Optimized model parameters for inference stability on embedded edge hardware."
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
    buttons: [
      { label: "GitHub Profile", link: "https://github.com/sudoaptinstalltarun" }
    ]
  },
  {
    id: "catapult-launcher",
    title: "Portable UAV launcher",
    stack: ["SolidWorks", "Ansys Workbench", "FEA Simulation", "Aerodynamics", "Mechanical Design"],
    description: "At NIT Karnataka, I designed a portable catapult for fixed-wing aircraft and analysed the structure under launch loads in ANSYS Workbench.",
    engineering: [
      "Performed structural analysis (FEA) using Ansys to validate the launch catapult's operational limits.",
      "Managed the complete CAD-to-Simulation workflow for mechanical stress, tolerance stack-up, and aerodynamic load validation."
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
    buttons: [
      { label: "GitHub Profile", link: "https://github.com/sudoaptinstalltarun" }
    ]
  },
  {
    id: "smart-surveillance-robot",
    title: "Remote surveillance robot",
    stack: ["Raspberry Pi", "Arduino IDE", "Distributed Control", "Serial Comms", "OpenCV"],
    description: "A Raspberry Pi processes camera images while an Arduino handles the motors. A serial link lets the two boards coordinate motion.",
    engineering: [
      "Implemented the asynchronous serial communication protocol (UART) between the two controllers.",
      "Deployed a lightweight live video streaming server from the Raspberry Pi."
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
    buttons: [
      { label: "GitHub Profile", link: "https://github.com/sudoaptinstalltarun" }
    ]
  },
  {
    id: "articulate-x",
    title: "ArticulateX · Robotic arm",
    stack: ["Kinematics (FK/IK)", "Trajectory Planning", "Multi-DoF Control", "Microcontrollers", "Robotic Arm"],
    description: "A five-axis manipulator uses forward and inverse kinematics to turn target coordinates into joint angles and plan gripper movements.",
    engineering: [
      "Modeled the manipulator kinematics (Forward & Inverse Kinematics) for cartesian target positioning.",
      "Programmed the low-level motion control firmware for multi-axis joint synchronization."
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
    buttons: [
      { label: "GitHub Profile", link: "https://github.com/sudoaptinstalltarun" }
    ]
  },
  {
    id: "agridrone-audit",
    title: "AgriDrone · Crop monitoring",
    stack: ["YOLOv5", "OpenCV", "Edge AI", "MAVLink", "Team Challengers"],
    description: "Our aerial vision system pairs crop detections with GPS coordinates to map crop health and support irrigation audits with Team Challengers.",
    engineering: [
      "Implemented and optimized a YOLO model for crop health detection and mapping.",
      "Developed the telemetry parsing system to link aerial vision data with precise GPS coordinates."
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
    buttons: [
      { label: "GitHub Profile", link: "https://github.com/sudoaptinstalltarun" }
    ]
  },
  {
    id: "autonomous-drone",
    title: "Autonomous flight control",
    stack: ["GPS Navigation", "Flight Controllers", "MAVLink", "Failsafes", "Team Challengers"],
    description: "With Team Challengers, I worked on GPS waypoint missions, position hold and flight controller failsafes for an autonomous UAV.",
    engineering: [
      "Calibrated flight control parameters (PIDs) for extended, stable hover and waypoint mission accuracy.",
      "Configured complex failsafes including autonomous emergency landing and Return-to-Launch (RTL) scenarios."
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
    buttons: [
      { label: "GitHub Profile", link: "https://github.com/sudoaptinstalltarun" }
    ]
  }
];
