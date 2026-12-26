/**
 * ============================================================================
 * Mengchen Liu — Personal Resume & Academic Portfolio Configuration
 * ============================================================================
 * Single source of truth for both the Homepage (/) and Printable CV (/cv).
 * 修改本文件即可同步更新个人主页和可打印的 CV 页面。
 */

export interface SocialLink {
  label: string;
  href: string;
  icon: 'email' | 'github' | 'scholar' | 'linkedin' | 'orcid' | 'rss';
}

export interface NewsItem {
  date: string;
  text: string;
}

export interface EducationItem {
  institution: string;
  department?: string;
  location: string;
  degree: string;
  period: string;
  gpa?: string;
  highlights: string[];
  coursework?: string[];
}

export interface ResearchProjectItem {
  title: string;
  subtitle: string;
  period: string;
  role: string;
  summary: string;
  highlights: string[];
  metrics: string[];
  tech: string[];
  links?: {
    github?: string;
    paper?: string;
    demo?: string;
  };
}

export interface PublicationItem {
  title: string;
  authors: string[];
  venue: string;
  year: string;
  status?: string;
  summary: string;
  links?: {
    pdf?: string;
    code?: string;
    arxiv?: string;
    project?: string;
  };
  bibtex?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: 'Leadership' | 'Robotics R&D' | 'Industry' | 'Research';
  highlights: string[];
  tech?: string[];
  links?: {
    label: string;
    href: string;
  }[];
}

export interface ProjectItem {
  title: string;
  period: string;
  category: string;
  summary: string;
  highlights: string[];
  tech: string[];
  github?: string;
  demo?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface AwardItem {
  title: string;
  issuer: string;
  year: string;
  note?: string;
}

export const profile = {
  name: 'Mengchen Liu',
  chineseName: '刘梦辰',
  initials: 'ML',
  tagline: 'B.Eng. Candidate in Mechatronic Engineering · Reinforcement Learning, Robot Control & Edge AI',
  location: 'Beijing, China',
  statusBadge: 'Seeking RL / Robotics Control / AI Internships & Overseas / HK / Macau Grad Programs',
  email: 'liumengchen@mail.ncut.edu.cn',
  backupEmail: 'escscience@163.com',
  githubUsername: 'SimpleAstronaut',
  // Place your portrait photo at public/avatar.jpg and set avatar: '/avatar.jpg'
  avatar: '' as string,
  // Place a custom compiled PDF at public/cv.pdf and set cvPdf: '/cv.pdf'
  cvPdf: '' as string,

  siteTitle: 'Mengchen Liu — Robotics, Reinforcement Learning & AI',
  siteDescription:
    'Personal academic homepage, curriculum vitae, and technical blog of Mengchen Liu (North China University of Technology). Focusing on reinforcement learning for robot control, real-time vision, and embedded mechatronic systems.',

  bio: [
    'I am Mengchen Liu, a third-year undergraduate majoring in Mechatronic Engineering at the School of Mechanical and Materials Engineering, North China University of Technology (NCUT). My work bridges physical mechatronic systems with modern machine learning — from GPU-accelerated reinforcement learning in NVIDIA Isaac Lab and lightweight edge neural networks to real-time RTOS firmware and multi-layer PCB design.',
    'As a former Control Systems Representative and Project Group Leader in our 30-member RoboMaster robotics team (National Second & Third Prize winner), I enjoy taking complex robotic systems from dynamics modeling and neural network training all the way to deterministic hardware deployment. I am actively seeking research or engineering internships in Reinforcement Learning, Robot Control, and AI, as well as future postgraduate opportunities (M.Phil. / M.Sc.) in Hong Kong, Macau, and overseas.',
  ],

  quickFacts: [
    { label: 'Affiliation', value: 'North China University of Technology (NCUT)' },
    { label: 'Major', value: 'B.Eng. Mechatronic Engineering (Junior)' },
    { label: 'Focus', value: 'RL Robot Control · Sim-to-Sim · Edge AI · RTOS' },
    { label: 'Targets', value: 'RL / Robotics / AI Internships & HK / Macau / Overseas M.Phil./M.Sc.' },
  ],

  researchInterests: [
    'Reinforcement Learning for Robot Control',
    'Sim-to-Sim & Sim-to-Real Dynamics',
    'Real-Time Vision & Edge AI Deployment',
    'Embedded Real-Time Control & Mechatronics',
  ],

  socials: [
    {
      label: 'liumengchen@mail.ncut.edu.cn',
      href: 'mailto:liumengchen@mail.ncut.edu.cn',
      icon: 'email',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/SimpleAstronaut',
      icon: 'github',
    },
  ] as SocialLink[],

  news: [
    {
      date: '2026.12',
      text: 'Completed split forward/reverse endurance validation (96/96 long runs) and Residual PPO v2 architecture (153 automated CPU tests) for the RL rear-swingarm self-balancing motorcycle in NVIDIA Isaac Lab.',
    },
    {
      date: '2026.12',
      text: 'Trained and exported DartHeatNet v1 (0.421M params) for 2027 RoboMaster dart guidance, achieving 99.24% Recall, 0.00% FPR, and 0.312 px MPE with dual-resolution ONNX inference (~227 FPS ROI on CPU).',
    },
    {
      date: '2026.11',
      text: 'Open-sourced Real-Time Chinese Hand Digit Recognition (99.85% Acc, 0.21% FPR, <1 MB ONNX) and Agent-Light (STM32F042 PCB + FreeRTOS + Python status indicator for AI coding agents).',
    },
    {
      date: '2026.08',
      text: 'Led the dart & motion control project group to win National Third Prize at the 2026 RoboMaster University Championship (RMUC).',
    },
    {
      date: '2025.08',
      text: 'Won Regional First Prize and National Second Prize at the 2025 RoboMaster University Championship (RMUC) as Control Systems R&D Representative.',
    },
  ] as NewsItem[],

  education: [
    {
      institution: 'North China University of Technology (NCUT)',
      department: 'School of Mechanical and Materials Engineering',
      location: 'Beijing, China',
      degree: 'B.Eng. in Mechatronic Engineering',
      period: 'Sep 2024 – Jun 2028 (Expected)',
      // Optional: uncomment and add your GPA / Rank when ready
      // gpa: 'GPA: X.XX / 4.00',
      highlights: [
        'Junior undergraduate focusing on robot dynamics, reinforcement learning control, embedded real-time systems, and edge computer vision.',
        'Core control engineer and project group leader in the university RoboMaster robotics team (~30 members), earning 3 national/regional competition awards across two seasons.',
      ],
      coursework: [
        'Automatic Control Theory',
        'Microcontroller & Embedded Systems',
        'Signals & Systems',
        'Mechanical Design & Dynamics',
        'C/C++ & Python Programming',
        'Linear Algebra & Probability',
      ],
    },
  ] as EducationItem[],

  researchProjects: [
    {
      title: 'RL-Based Rear-Swingarm Self-Balancing Motorcycle',
      subtitle: 'Closed-Loop Multibody Dynamics, NVIDIA Isaac Lab Migration & Residual PPO Control',
      period: '2026 – 2027 (Ongoing)',
      role: 'Lead Developer & Researcher',
      summary:
        'End-to-end simulation, dynamics calibration, and hierarchical reinforcement learning control for an underactuated rear-swingarm self-balancing motorcycle targeting forward/reverse locomotion, steering, and Sim-to-Sim verification.',
      highlights: [
        'Migrated a 5-body closed-loop four-bar motorcycle model (D6 cylindrical loop closure, 72-sphere analytic torus tires, M3508 actuator) from MATLAB/Simscape Multibody to NVIDIA Isaac Sim / Isaac Lab (500 Hz control, 0.25 ms PhysX substeps), verified with 20 automated USD structural checks and closed-loop kinematics/contact benchmarks (lock-axis error 2.4e-6 m; load-bearing error 0.675%).',
        'Architected a hierarchical 500 Hz controller combining damped LQR with a lightweight Residual PPO actor (16→64→64→1, deployable sensor/estimator-only observations) and asymmetric 46-D privileged critic across 512 parallel GPU environments (20.97M env-step budget).',
        'Validated static roll capture (−2.0° to +2.5°), impulse disturbance rejection (4.50 mN·m·s, 128/128 across blind seeds), and split forward/reverse endurance (96/96 long trials, 144/144 short regressions): cut +1.0 m/s forward lateral drift from 310.4 mm to 26.2 mm (−91.6%) and −0.50 m/s reverse swingarm oscillation from 38.90° to 20.26° (−47.9%).',
        'Built reproducible experiment infrastructure with SHA-256 artifact auditing, 153 automated CPU regression tests, deterministic zero-residual equivalence gates, and real-time GPU telemetry.',
      ],
      metrics: [
        '96/96 Endurance Pass',
        '−47.9% Reverse Oscillation',
        '−91.6% Forward Drift',
        '512 Parallel Isaac Envs',
        '153 Unit Tests',
      ],
      tech: ['PyTorch', 'NVIDIA Isaac Lab', 'PhysX GPU', 'Residual PPO', 'MATLAB / Simscape', 'LQR', 'USD', 'Python'],
    },
    {
      title: 'DartHeatNet: High-Performance Heatmap Neural Network for Dart Guidance Vision',
      subtitle: 'Anchor-Free Keypoint Localization, Physics-Driven Synthesis & Dual-Resolution Edge Deployment',
      period: '2026 – 2027 (Ongoing)',
      role: 'Vision Algorithm & System Architect',
      summary:
        'Ultra-lightweight fully convolutional heatmap + subpixel offset vision pipeline for detecting 520 nm green LED dart guidance beacons at 16–25.2 m under complex indoor arena lighting.',
      highlights: [
        'Designed DartHeatNet (421,043 parameters), an anchor-free, zero-NMS Encoder-FPN network with a multi-scale dilated context block (dilation 1/2/4), trained with AMP-safe Penalty-Reduced Focal Loss + Smooth L1 subpixel offset regression on RTX 4090 (BF16, TF32, zero-I/O shared-memory image caching).',
        'Engineered a complete optical-to-dataset loop for a Daheng MER-131-210U3C global-shutter industrial camera (1280×1024 @ 60 FPS): 3-thread async capture, anti-donut subpixel centroid pre-annotation for saturated LED cores, leakage-free temporal group splitting (1,884 frames), and physics-driven optical copy-paste + symmetric motion-blur augmentation.',
        'Achieved 99.24% Recall, 0.00% False Positive Rate, 0.312 px Mean Pixel Error (~1.08 mm center accuracy at 25.2 m), and 1.108 px P99 error on the validation set.',
        'Exported dual-resolution static ONNX graphs from shared weights with a dynamic SEARCH (640×480, 2.86 GMACs, 14.68 ms CPU) ↔ ROI (256×256, 0.61 GMACs, 4.41 ms / ~227 FPS CPU) tracking state machine targeting Jetson NX TensorRT FP16.',
      ],
      metrics: [
        '99.24% Recall · 0.00% FPR',
        '0.312 px MPE (~1.08 mm @ 25 m)',
        '0.421M Params (1.61 MB ONNX)',
        '~227 FPS ROI (CPU)',
      ],
      tech: ['PyTorch', 'ONNX Runtime', 'TensorRT FP16', 'OpenCV', 'CUDA / Jetson', 'Keypoint Heatmap', 'Industrial Camera SDK'],
    },
  ] as ResearchProjectItem[],

  // Ready for future papers/preprints; hidden automatically when empty
  publications: [] as PublicationItem[],

  experience: [
    {
      role: 'Project Group Leader — Embedded Control & Dart Launcher Systems',
      organization: 'RoboMaster University Championship (RMUC) · NCUT IFR Robotics Team',
      location: 'Beijing, China',
      period: '2025 – 2026',
      type: 'Leadership',
      highlights: [
        'Led motion control architecture for a ~30-member cross-functional robotics team using FreeRTOS and Finite State Machines (FSM), spanning mecanum/omnidirectional chassis kinematics, dual-axis gimbal stabilization, and friction-wheel launching.',
        'Designed and implemented a full-stack debugging and telemetry suite: an Electron/Node.js USB serial host console (2026RM_Dart_Cli) paired with an abstracted FreeRTOS USB CDC command protocol on STM32 for live motor parameter tuning, command dispatch, and state observability.',
        'Engineered an elastic-band-powered dart launcher control system combining variable-load feedforward PID, a deterministic multi-stage sequential state machine (tensioning, loading, safe standby, servo release), and closed-loop lead-screw tension control.',
        'Developed and open-sourced a reusable RS485 Modbus-RTU tension/load-cell sensor driver library (with CRC16 verification and tare/zero calibration) enabling high-precision, high-density force sensing.',
      ],
      tech: ['STM32', 'FreeRTOS', 'C/C++', 'FSM', 'Feedforward PID', 'RS485 Modbus-RTU', 'USB CDC', 'Node.js / Electron'],
      links: [
        { label: '2026RM_Dart_Cli (8★)', href: 'https://github.com/SimpleAstronaut/2026RM_Dart_Cli' },
        { label: 'Tension-sensor Driver', href: 'https://github.com/SimpleAstronaut/Tension-sensor' },
      ],
    },
    {
      role: 'Control Systems R&D Representative',
      organization: 'RoboMaster University Championship (RMUC) · NCUT IFR Robotics Team',
      location: 'Beijing, China',
      period: '2024 – 2025',
      type: 'Robotics R&D',
      highlights: [
        'Ported and configured FreeRTOS multi-tasking on STM32 microcontrollers to drive concurrent omnidirectional chassis kinematics and real-time closed-loop control.',
        'Decoupled chassis, gimbal, and friction-wheel launch subsystems via FreeRTOS queues and semaphores to achieve low-latency, high-frequency closed-loop responsiveness.',
        'Built and open-sourced a non-blocking STM32 timer PWM single-pulse stepper motor driver library supporting triangular, trapezoidal, and S-curve acceleration/deceleration profiles.',
        'Designed, soldered, and validated a 4-layer flight-controller PCB (OpenMV + HC32) for an unpowered X-configuration four-fin guided glider; implemented gyroscope & angle-of-attack flight stabilization alongside Python OpenMV target calibration/homing over SPI.',
      ],
      tech: ['STM32', 'HC32', 'FreeRTOS', 'OpenMV (Python)', '4-Layer PCB', 'PWM / SPI / CAN', 'Closed-Loop Control'],
      links: [
        { label: 'Step_motor Library', href: 'https://github.com/SimpleAstronaut/Step_motor' },
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      title: 'Real-Time Chinese Hand Digit Recognition (0–9)',
      period: 'Nov 2026',
      category: 'Computer Vision & Edge AI',
      summary:
        'Background- and skin-tone-invariant single-hand digit recognition system built with MediaPipe 21-landmarks, 88-D geometric features, and a lightweight residual MLP.',
      highlights: [
        'Engineered 88-D geometric features (14 finger-joint angles + 9 normalized fingertip distances) to disambiguate similar Chinese hand digits (6/7/8/9/0).',
        'Mined egocentric hard-negative samples from Ant Group’s OpenAoE-2000h dataset, reaching 99.85% test accuracy (0.9982 Macro-F1) and 0.21% FPR.',
        'Exported a <1 MB ONNX model running at <0.3 ms/frame (30–60 FPS) on standard PC CPUs.',
      ],
      tech: ['Python', 'PyTorch', 'MediaPipe', 'ONNX Runtime', 'Hard Negative Mining'],
      github: 'https://github.com/SimpleAstronaut/gesture-digit-recognition',
    },
    {
      title: 'Agent-Light: Physical USB Status Indicator for AI Coding Agents',
      period: 'Nov 2026',
      category: 'Mechatronics & AI Tooling',
      summary:
        'Full-stack hardware/software device displaying live AI coding agent lifecycle states (running, waiting, error, completed) via a custom tri-color LED USB board.',
      highlights: [
        'Designed and hand-soldered Rev A STM32F042F6P6 PCB (schematic, layout, BOM, Gerber) with FreeRTOS static tasks, USB CDC protocol, PWM animations, and link watchdog.',
        'Built a Python local daemon (HTTP + SQLite state aggregation + serial manager) and agent harness plugin for real-time multi-session status tracking.',
      ],
      tech: ['STM32F042', 'FreeRTOS', 'USB CDC', 'PCB Design', 'Python', 'SQLite', 'AI Agents'],
      github: 'https://github.com/SimpleAstronaut/Agent-Light',
    },
    {
      title: 'Dart Monitor (2026RM_Dart_Cli)',
      period: '2026',
      category: 'Robotics Tooling & HMI',
      summary:
        'Desktop serial control and telemetry console built with Electron and Node.js SerialPort for STM32-based RoboMaster dart launch systems (8 GitHub stars).',
      highlights: [
        'Implemented custom binary protocol framing, automatic heartbeat supervision, live motor/launcher/aiming telemetry visualization, and developer mode control.',
        'Packaged as an offline Windows executable for rapid field debugging during competition.',
      ],
      tech: ['Electron', 'Node.js', 'JavaScript', 'USB Serial', 'Binary Protocol'],
      github: 'https://github.com/SimpleAstronaut/2026RM_Dart_Cli',
    },
    {
      title: 'STM32 Open-Source Control Driver Suite',
      period: '2025 – 2026',
      category: 'Embedded Firmware',
      summary:
        'Modular C/HAL peripheral driver libraries extracted from RoboMaster competition robots for non-blocking motion and precision force sensing.',
      highlights: [
        'Step_motor: Non-blocking advanced-timer PWM stepper driver with configurable triangular/trapezoidal acceleration profiles and angle-to-step conversion.',
        'Tension-sensor: RS485 Modbus-RTU driver (function codes 03/06, automatic CRC16, tare/zero) for digital load-cell transmitters.',
      ],
      tech: ['C', 'STM32 HAL', 'PWM / Timers', 'RS485 Modbus-RTU', 'Embedded Systems'],
      github: 'https://github.com/SimpleAstronaut/Step_motor',
    },
  ] as ProjectItem[],

  skills: [
    {
      category: 'Reinforcement Learning & AI',
      items: [
        'PyTorch',
        'NVIDIA Isaac Sim / Isaac Lab',
        'PPO & Residual RL',
        'ONNX / ONNX Runtime',
        'TensorRT (FP16)',
        'OpenCV',
        'MediaPipe',
        'Keypoint Heatmaps & HNM',
      ],
    },
    {
      category: 'Programming & Simulation',
      items: [
        'C / C++',
        'Python',
        'TypeScript / Node.js',
        'Go',
        'MATLAB / Simulink (Simscape)',
        'Git & GitHub',
        'Linux / SSH / tmux',
        'VS Code',
      ],
    },
    {
      category: 'Embedded Control & Hardware',
      items: [
        'STM32 (HAL / CubeMX / Keil)',
        'FreeRTOS & RT-Thread',
        'LQR / PID / Feedforward Control',
        'CAN / RS485 / SPI / I2C / USART / USB CDC',
        'Multi-Layer PCB & Buck-Boost Circuit Design',
      ],
    },
    {
      category: 'AI-Assisted Engineering & Agents',
      items: [
        'Claude Code',
        'OpenAI Codex',
        'Antigravity',
        'Agentic & Vibe Coding Workflows',
        'Automated Test & Eval Harnesses',
      ],
    },
    {
      category: 'Collaboration & Languages',
      items: [
        'Cross-Functional Robotics R&D (~30-Person Team)',
        'English (Technical Reading & Writing)',
        'Mandarin Chinese (Native)',
      ],
    },
  ] as SkillGroup[],

  awards: [
    {
      title: 'National Third Prize — RoboMaster University Championship (RMUC)',
      issuer: 'DJI RoboMaster Organizing Committee',
      year: '2026',
      note: 'Served as Project Group Leader responsible for motion control architecture, dart launcher control, and host telemetry tooling.',
    },
    {
      title: 'National Second Prize — RoboMaster University Championship (RMUC)',
      issuer: 'DJI RoboMaster Organizing Committee',
      year: '2025',
      note: 'Served as Control Systems R&D Representative for STM32/FreeRTOS control and guided glider avionics.',
    },
    {
      title: 'Regional First Prize — RoboMaster University Championship (RMUC)',
      issuer: 'DJI RoboMaster Organizing Committee',
      year: '2025',
      note: 'Advanced to National Finals with top regional performance.',
    },
  ] as AwardItem[],
};
