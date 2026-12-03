window.PORTFOLIO_DATA = {
  email: "2404030111@stu.hrbust.edu.cn",
  github: "https://github.com/jyu-wang",
  cvUrl: "assets/cv.pdf",

  ui: {
    en: {
      nav: {
        about: "About",
        research: "Research",
        systems: "Systems",
        opensource: "Open Source",
        honors: "Honors",
      },
      sections: {
        news: { title: "News", kicker: "TIMELINE" },
        research: { title: "Research & Publications", kicker: "SELECTED WORKS" },
        systems: { title: "Selected Systems & Engineering", kicker: "HARDWARE-SOFTWARE CO-DESIGN" },
        opensource: { title: "Open-Source & Tooling", kicker: "GITHUB.COM/JYU-WANG" },
        honors: { title: "Selected Honors", kicker: "COMPETITIONS" },
      },
      buttons: {
        copyEmail: "Email",
        github: "GitHub",
        cv: "CV (Coming Soon)",
        scholar: "Scholar",
        bibtex: "BibTeX",
        copy: "Copy",
        zoom: "ZOOM",
      },
      toast: {
        emailCopied: "Email copied to clipboard",
        bibtexCopied: "BibTeX copied to clipboard",
      },
      footer: "© 2026 Jingyu Wang · Computer Vision & Edge Intelligence.",
    },
    zh: {
      nav: {
        about: "简介",
        research: "科研论文",
        systems: "代表作系统",
        opensource: "开源仓库",
        honors: "荣誉奖项",
      },
      sections: {
        news: { title: "近期动态", kicker: "TIMELINE" },
        research: { title: "科研与论文", kicker: "SELECTED WORKS" },
        systems: { title: "代表性软硬件系统", kicker: "HARDWARE-SOFTWARE CO-DESIGN" },
        opensource: { title: "开源代码与工具", kicker: "GITHUB.COM/JYU-WANG" },
        honors: { title: "荣誉奖项精选", kicker: "COMPETITIONS" },
      },
      buttons: {
        copyEmail: "复制邮箱",
        github: "GitHub",
        cv: "简历 (筹备中)",
        scholar: "Scholar",
        bibtex: "BibTeX",
        copy: "复制",
        zoom: "放大",
      },
      toast: {
        emailCopied: "已复制邮箱地址",
        bibtexCopied: "已复制 BibTeX 引用",
      },
      footer: "© 2026 王景钰 · 计算机视觉与边缘智能。",
    },
  },

  profile: {
    en: {
      name: "Jingyu Wang",
      altName: "王景钰",
      status: "Seeking Fall 2027 Master's / Ph.D. Opportunities",
      affiliation: "B.Eng. Student in IoT Engineering · Harbin University of Science and Technology (Expected 2028)",
      bio: "I work at the intersection of <strong>Computer Vision</strong> and <strong>Edge Intelligence</strong>. My research and engineering bridge upper-level visual perception (multi-task driving perception, weakly supervised video understanding) with low-level <strong>hardware-software co-design</strong> on heterogeneous platforms (FPGA, Rockchip NPU, and embedded Linux).",
      interests: [
        "Computer Vision",
        "Edge Intelligence",
        "Hardware-Software Co-Design",
        "Multi-Task Perception",
        "Video Understanding",
        "FPGA / NPU Deployment",
      ],
    },
    zh: {
      name: "王景钰",
      altName: "Jingyu Wang",
      status: "正在寻求 2027 级保研（硕士 / 博士）机会",
      affiliation: "哈尔滨理工大学 · 计算机科学与技术学院 · 物联网工程本科生（2028 届）",
      bio: "我的研究与工程聚焦于<strong>计算机视觉</strong>与<strong>边缘智能</strong>的交叉领域，核心特色是打通上层视觉算法（自动驾驶多任务感知、弱监督视频异常检测）与底层<strong>软硬件协同</strong>（FPGA、Rockchip NPU 量化部署与嵌入式异构系统集成）。",
      interests: [
        "计算机视觉",
        "边缘智能",
        "软硬件协同",
        "多任务感知",
        "弱监督视频理解",
        "FPGA / NPU 端侧部署",
      ],
    },
  },

  news: {
    en: [
      {
        date: "2026.11",
        html: "Submitted a first-author manuscript on real-time multi-task ADAS perception and edge deployment to <strong>CSCWD 2027</strong>.",
      },
      {
        date: "2026.11",
        html: "Awarded <strong>National Second Prize</strong> in the China Undergraduate Mathematical Contest in Modeling (CUMCM 2026).",
      },
      {
        date: "2026.08",
        html: "Won <strong>National Second Prize</strong> in the National Embedded Chip &amp; System Design Competition (FPGA Track) for our RK3566 + FPGA ADAS system.",
      },
      {
        date: "2025.08",
        html: "Won <strong>National First Prize</strong> in the National University IoT Design Competition and China Robot &amp; AI Competition for <em>HuiShu</em>.",
      },
    ],
    zh: [
      {
        date: "2026.11",
        html: "以第一作者将实时边缘多任务 ADAS 感知与量化部署研究论文投稿至 <strong>CSCWD 2027</strong>。",
      },
      {
        date: "2026.11",
        html: "获得 2026 年全国大学生数学建模竞赛（CUMCM）<strong>国家级二等奖</strong>。",
      },
      {
        date: "2026.08",
        html: "基于 RK3566 + FPGA 异构智能辅助驾驶系统获全国大学生嵌入式芯片与系统设计竞赛 FPGA 赛道<strong>国家级二等奖</strong>。",
      },
      {
        date: "2025.08",
        html: "主导研发的“慧枢”多模态智慧养老系统获全国大学生物联网设计竞赛<strong>国家级一等奖</strong>及中国机器人及人工智能大赛<strong>国家级一等奖</strong>。",
      },
    ],
  },

  publications: [
    {
      id: "adas-mtl",
      image: "assets/diagrams/pub-adas-mtl.svg",
      venue: { en: "Under Review · CSCWD 2027", zh: "审稿中 · CSCWD 2027" },
      statusType: "accent",
      title: {
        en: "Real-Time Joint Object Detection and Semantic Segmentation on Heterogeneous Edge Platforms for ADAS",
        zh: "面向异构边缘平台的实时自动驾驶联合目标检测与语义分割研究",
      },
      authors: "<strong>Jingyu Wang</strong> et al.",
      tldr: {
        en: "Unified multi-task perception architecture evaluated on BDD100K and deployed via INT8 RKNN quantization and RK3566 + FPGA PCIe co-processing, balancing real-time edge latency with small-object and traffic-light fidelity.",
        zh: "在 BDD100K 上构建轻量化联合检测与语义分割架构，结合 INT8 RKNN 量化与 RK3566 + FPGA PCIe 异构流水线，在端侧严苛算力下兼顾实时帧率与交通灯、小目标检测精度。",
      },
      caption: {
        en: "Architecture overview: FPGA preprocessing + PCIe DMA + RK3566 NPU INT8 multi-task perception pipeline.",
        zh: "系统与算法框架图：FPGA 硬件预处理 + PCIe 异构传输 + RK3566 NPU INT8 多任务联合推理。",
      },
      links: [
        { label: "Paper (Under Review)", url: null },
        { label: "Related Edge Repo", url: "https://github.com/jyu-wang/four-stream-polling-research" },
      ],
      bibtex: `@inproceedings{wang2027edgeadas,
  title     = {Real-Time Joint Object Detection and Semantic Segmentation on Heterogeneous Edge Platforms for ADAS},
  author    = {Wang, Jingyu},
  booktitle = {Proceedings of CSCWD (Under Review)},
  year      = {2027}
}`,
    },
    {
      id: "wsvad",
      image: "assets/diagrams/pub-wsvad.svg",
      venue: { en: "Manuscript in Preparation", zh: "在研课题 · 论文撰写中" },
      statusType: "neutral",
      title: {
        en: "Information Entry, Optimization Boundaries, and Temporal Ranking in CLIP-Based Weakly Supervised Video Anomaly Detection",
        zh: "基于 CLIP 的弱监督视频异常检测：信息入口位置、优化边界与时序异常排序机制研究",
      },
      authors: "<strong>Jingyu Wang</strong> (Independent Research)",
      tldr: {
        en: "Investigates where semantic priors enter the visual pipeline, how MIL aggregation and pseudo-labeling shape optimization boundaries, and anomaly ranking stability across UCF-Crime and XD-Violence benchmarks.",
        zh: "面向 UCF-Crime 与 XD-Violence 基准，深入分析视觉-语言先验的信息入口位置、MIL 特征聚合与伪标签优化边界，以及异常排序机制的稳定性，而非盲目堆叠模块。",
      },
      caption: {
        en: "WS-VAD study pipeline: CLIP priors, temporal aggregation boundary analysis, and snippet-level anomaly ranking.",
        zh: "WS-VAD 研究框架：CLIP 语义先验、时序聚合优化边界与片段级异常得分排序。",
      },
      links: [
        { label: "Preprint (Coming Soon)", url: null },
        { label: "Code (On Submission)", url: null },
      ],
      bibtex: `@article{wang2027wsvad,
  title   = {Information Entry and Optimization Boundaries in CLIP-Based Weakly Supervised Video Anomaly Detection},
  author  = {Wang, Jingyu},
  journal = {Manuscript in Preparation},
  year    = {2027}
}`,
    },
  ],

  systems: [
    {
      badge: { en: "National 2nd Prize · FPGA Track", zh: "全国总决赛二等奖 · FPGA 赛道" },
      year: "2026",
      image: "assets/diagrams/pub-adas-mtl.svg",
      caption: {
        en: "RK3566 + FPGA Heterogeneous Edge ADAS System Architecture.",
        zh: "RK3566 + FPGA 异构边缘智能辅助驾驶系统架构图。",
      },
      title: {
        en: "RK3566 + FPGA Heterogeneous Edge ADAS",
        zh: "RK3566 + FPGA 异构边缘智能辅助驾驶系统",
      },
      desc: {
        en: "End-to-end heterogeneous driving perception platform coupling FPGA hardware preprocessing and PCIe communication with ARM/NPU multi-task YOLO and segmentation inference.",
        zh: "面向低功耗车载边缘端的异构协同感知平台，打通 FPGA 硬件预处理、PCIe 通信契约与 ARM/NPU INT8 多任务目标检测、交通灯与小目标推理流水线。",
      },
      metrics: {
        en: [
          { value: "RK3566 + FPGA", label: "PCIe Heterogeneous Co-Design" },
          { value: "INT8 RKNN", label: "Multi-Task Detection & Seg" },
        ],
        zh: [
          { value: "RK3566 + FPGA", label: "PCIe 异构协同计算架构" },
          { value: "INT8 RKNN", label: "多任务检测与语义分割部署" },
        ],
      },
      tags: ["FPGA", "RK3566 NPU", "PCIe", "RKNN", "YOLO", "Multi-Task"],
    },
    {
      badge: { en: "2× National 1st Prize · IoT & AI", zh: "双项国家级一等奖 · 物联网 & AI" },
      year: "2025",
      image: "assets/diagrams/sys-huishu.svg",
      caption: {
        en: "HuiShu Multimodal Smart Elderly Care & IoT Ecosystem Architecture.",
        zh: "慧枢多模态智慧养老与物联网协同系统架构图。",
      },
      title: {
        en: "HuiShu (慧枢): Multimodal Eldercare IoT Ecosystem",
        zh: "慧枢：多模态居家养老与智能健康管理物联网系统",
      },
      desc: {
        en: "Full-stack intelligent eldercare ecosystem spanning ESP32 sensing nodes, MQTT telemetry, FastAPI backend, touch/Web dashboards, and LLM + MCP tool orchestration.",
        zh: "独立主导系统架构与软硬件全栈集成，涵盖 ESP32 多模态传感器采集、MQTT 边缘通信、后端服务、Web/触摸屏可视化以及大语言模型 + MCP 工具调用协同。",
      },
      metrics: {
        en: [
          { value: "ESP32 + MQTT", label: "Edge Sensing & Telemetry" },
          { value: "LLM + MCP", label: "Agentic Tool Orchestration" },
        ],
        zh: [
          { value: "ESP32 + MQTT", label: "多模态传感与边缘通信" },
          { value: "LLM + MCP", label: "大模型工具调用与健康联动" },
        ],
      },
      tags: ["ESP32", "MQTT", "FastAPI", "LLM + MCP", "Full-Stack", "Patents"],
    },
  ],

  repos: [
    {
      name: "four-stream-polling-research",
      url: "https://github.com/jyu-wang/four-stream-polling-research",
      lang: "Python",
      langColor: "#3572A5",
      desc: {
        en: "Reproducible four-stream video polling and RK3566 edge inference scheduling experiments.",
        zh: "可复现的四路视频流轮询调度与 RK3566 端侧实时推理基准实验。",
      },
      tag: "Edge AI",
    },
    {
      name: "huishu-eldercare",
      url: "https://github.com/jyu-wang/huishu-eldercare",
      lang: "C++",
      langColor: "#f34b7d",
      desc: {
        en: "Embedded firmware and multimodal edge integration for the HuiShu smart eldercare system.",
        zh: "“慧枢”多模态居家养老物联网系统的嵌入式核心固件与终端集成代码。",
      },
      tag: "Embedded IoT",
    },
    {
      name: "xiaozhi-esp32-eldercare-assistant",
      url: "https://github.com/jyu-wang/xiaozhi-esp32-eldercare-assistant",
      lang: "Python",
      langColor: "#3572A5",
      desc: {
        en: "Voice-enabled ESP32 eldercare assistant integrating conversational LLM workflows.",
        zh: "基于 ESP32 与大模型对话工作流的适老化智能语音交互助手。",
      },
      tag: "LLM + Edge",
    },
    {
      name: "office-ai-switch",
      url: "https://github.com/jyu-wang/office-ai-switch",
      lang: "Python",
      langColor: "#3572A5",
      desc: {
        en: "Desktop GUI gateway switcher for Office AI add-ins and Anthropic-compatible APIs.",
        zh: "面向 Office 插件与 Anthropic 兼容接口的桌面端轻量网关切换工具。",
      },
      tag: "Tooling",
    },
  ],

  honors: {
    en: [
      { year: "2026", title: "China Undergraduate Mathematical Contest in Modeling (CUMCM)", level: "National 2nd Prize", highlight: false },
      { year: "2026", title: "National Embedded Chip & System Design Competition (FPGA Track)", level: "National 2nd Prize", highlight: false },
      { year: "2026", title: "Lanqiao Cup Embedded Systems Design (3rd in Province)", level: "Provincial 1st Prize", highlight: false },
      { year: "2025", title: "National University IoT Design Competition", level: "National 1st Prize", highlight: true },
      { year: "2025", title: "China Robot and Artificial Intelligence Competition (Smart Home Track)", level: "National 1st Prize", highlight: true },
      { year: "2025", title: "Artificial Intelligence Innovation Competition", level: "National 1st Prize", highlight: true },
    ],
    zh: [
      { year: "2026", title: "全国大学生数学建模竞赛（CUMCM）", level: "国家级二等奖", highlight: false },
      { year: "2026", title: "全国大学生嵌入式芯片与系统设计竞赛（FPGA 创新设计赛道）", level: "国家级二等奖", highlight: false },
      { year: "2026", title: "蓝桥杯嵌入式设计与开发赛道（全省第三）", level: "省级一等奖", highlight: false },
      { year: "2025", title: "全国大学生物联网设计竞赛（慧枢系统）", level: "国家级一等奖", highlight: true },
      { year: "2025", title: "中国机器人及人工智能大赛（智能家电创新赛）", level: "国家级一等奖", highlight: true },
      { year: "2025", title: "人工智能创新赛", level: "国家级一等奖", highlight: true },
    ],
  },
};
