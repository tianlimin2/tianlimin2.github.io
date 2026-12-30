/**
 * ============================================================================
 * 个人主页 & 简历内容配置文件（唯一需要编辑的文件）
 * ----------------------------------------------------------------------------
 * 使用方法：
 * 1. 把下面的示例信息（姓名、邮箱、经历、项目、教育等）替换成你自己的真实内容。
 * 2. 如需更换头像，把照片放进 assets/ 目录（例如 assets/photo.jpg），然后修改下面的 avatar 路径。
 * 3. 支持中文 (zh) 与英文 (en) 一键切换；如果你只需要单语，可把 defaultLang 改成 'zh' 或 'en'。
 * 4. 所有内容纯本地渲染，不加载任何第三方字体或追踪脚本，天然符合欧洲 GDPR。
 * ============================================================================
 */

window.SITE_DATA = {
  // 默认显示语言：'zh'（中文）或 'en'（英文）
  defaultLang: 'zh',

  // 通用信息（中英文共享）
  common: {
    brand: 'Lin Chen', // 顶部左上角品牌/姓名缩写
    avatar: 'assets/avatar.svg', // 替换为 'assets/photo.jpg' 即可使用真人头像
    email: 'hello@example.com',
    website: 'https://tianlimin2.github.io',
    socials: [
      { id: 'github', label: 'GitHub', url: 'https://github.com/yourusername' },
      { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/yourusername' },
      { id: 'x', label: 'X / Twitter', url: 'https://x.com/yourusername' }
    ]
  },

  // ==================== 中文内容 ====================
  zh: {
    pageTitle: '林晨 (Lin Chen) — 个人主页与简历',
    pageDescription: '常驻欧洲的软件工程师与产品构建者。查看我的工作经历、精选项目与联系方式。',
    skipLink: '跳转到主要内容',
    nav: {
      about: '关于我',
      experience: '经历',
      projects: '项目',
      skills: '技能',
      education: '教育',
      contact: '联系'
    },
    ui: {
      printBtn: '导出 PDF',
      copyEmail: '复制邮箱',
      emailCopied: '邮箱已复制到剪贴板',
      contactCta: '联系我',
      sendEmail: '直接发送邮件',
      allProjects: '全部',
      liveDemo: '在线访问',
      sourceCode: '源代码',
      impressum: '法律声明 (Impressum)',
      privacy: '隐私说明 (GDPR)',
      copyright: '© 2026 Lin Chen · 零 Cookie / 零追踪'
    },
    hero: {
      status: '目前开放欧洲本地 / 远程工作机会',
      name: '林晨 · Lin Chen',
      role: '全栈软件工程师 / 独立产品开发者',
      tagline: '专注于构建可靠、简洁、注重用户体验的 Web 应用与云端系统。常驻欧洲，习惯跨文化团队协作。',
      meta: [
        { icon: 'location', text: '欧洲 · 中欧时间 (CET/CEST)' },
        { icon: 'work', text: '持有欧盟合法工作许可' },
        { icon: 'lang', text: '中文 / English / Deutsch' }
      ],
      stats: [
        { value: '5+ 年', label: '工程研发经验' },
        { value: '12+', label: '上线产品与项目' }
      ]
    },
    about: {
      eyebrow: '01 / About',
      title: '关于我',
      paragraphs: [
        '你好！我是一名常驻欧洲的软件工程师，热衷于用简洁清晰的工程方案解决复杂业务问题。过去几年里，我从 0 到 1 参与过 SaaS 平台、数据可视化工具与自动化工作流系统的设计与落地。',
        '我信奉“少即是多”的设计理念——好的产品不仅要稳定高效，更要让使用者感到轻松自然。工作之外，我喜欢研究自托管云服务、阅读技术与设计书籍，并在欧洲各地徒步旅行。'
      ],
      highlightsTitle: '核心优势',
      highlights: [
        '端到端交付能力：涵盖需求梳理、界面原型、前后端开发到云端自动化部署',
        '注重性能与合规：熟悉欧洲隐私保护实践（GDPR），坚持简洁无冗余的代码规范',
        '跨文化沟通协作：适应英文远程/混合办公环境，能高效推进跨职能团队合作'
      ]
    },
    experience: {
      eyebrow: '02 / Experience',
      title: '工作经历',
      items: [
        {
          role: '高级全栈工程师',
          company: 'Nordic Cloud Systems GmbH',
          location: '柏林 / 远程（德国）',
          period: '2023.06 — 至今',
          summary: '负责核心 B2B SaaS 客户工作台架构演进与前端性能优化，直接服务 30+ 欧洲企业客户。',
          bullets: [
            '主导旧版单体前端重构为模块化架构，首屏加载时间缩短 48%，核心页面 Lighthouse 性能分提升至 96+',
            '设计并实现基于 RBAC 的细粒度权限与审计日志模块，协助团队顺利通过 ISO 27001 与客户合规审查',
            '搭建 CI/CD 自动化测试与发布流水线，将每周发布频率提升 3 倍，线上回归缺陷下降 60%'
          ],
          tags: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Docker']
        },
        {
          role: '软件工程师',
          company: 'EuroTech Digital Studio',
          location: '阿姆斯特丹（荷兰）',
          period: '2021.03 — 2023.05',
          summary: '参与多个面向欧洲市场的 Web 平台与数据看板开发，负责前端交互与后端 API 设计。',
          bullets: [
            '开发多语言内容管理与客户门户系统，支持英/德/荷三语实时切换与无障碍访问（WCAG 2.1 AA）',
            '优化核心查询接口与 Redis 缓存策略，将高峰期 P95 响应延迟从 620ms 降至 140ms',
            '编写组件文档与工程规范，协助 4 名新入职同事快速融入团队开发节奏'
          ],
          tags: ['Vue / Next.js', 'Python', 'Redis', 'REST API', 'Linux']
        }
      ]
    },
    projects: {
      eyebrow: '03 / Projects',
      title: '精选项目',
      items: [
        {
          title: 'CloudPulse 自托管监控面板',
          category: '开源工具',
          year: '2025',
          description: '一款轻量级服务器与网站可用性监控系统，单二进制部署，内存占用低于 30MB，专为个人云服务器（如 Oracle Always Free）打造。',
          impact: '亮点：GitHub 获得 400+ Star，支持 Webhook/Telegram 告警与公开状态页。',
          tags: ['Go', 'SQLite', 'Docker', 'Caddy'],
          demoUrl: 'https://example.com',
          repoUrl: 'https://github.com/yourusername/cloudpulse'
        },
        {
          title: 'EuroResume 双语简历引擎',
          category: 'Web 应用',
          year: '2025',
          description: '面向欧洲求职者的在线个人主页与 ATS 友好型 PDF 简历模板，内置中英双语切换、深浅主题与零追踪 GDPR 合规架构。',
          impact: '亮点：零外部依赖、单文件配置内容、一键导出标准 A4 排版 PDF。',
          tags: ['HTML5', 'CSS3', 'Vanilla JS', 'Print CSS'],
          demoUrl: 'https://example.com',
          repoUrl: 'https://github.com/yourusername/personal-site'
        },
        {
          title: 'InvoiceLite 自由职业者账单工具',
          category: 'Web 应用',
          year: '2024',
          description: '纯浏览器本地运行的欧盟 VAT 合规发票生成器，所有数据仅保存在本地浏览器，不上传服务器，保护个人财务隐私。',
          impact: '亮点：内置 SEPA 转账二维码生成与多币种（EUR/CHF/GBP）支持。',
          tags: ['TypeScript', 'Local-First', 'PDF', 'GDPR'],
          demoUrl: 'https://example.com',
          repoUrl: ''
        },
        {
          title: 'OCI 自动化备份脚本集',
          category: '云与运维',
          year: '2024',
          description: '针对 Oracle Cloud ARM64 服务器的定时增量备份与 Caddy 自动证书管理方案，实现数据库与静态资源的异地加密归档。',
          impact: '亮点：已稳定运行 18 个月，实现零数据丢失与 5 分钟快速灾备恢复。',
          tags: ['Linux', 'Docker Compose', 'Bash', 'Oracle Cloud'],
          demoUrl: '',
          repoUrl: 'https://github.com/yourusername/oci-backup'
        }
      ]
    },
    skills: {
      eyebrow: '04 / Skills & Languages',
      title: '技能栈与语言能力',
      groups: [
        {
          title: '前端与界面工程',
          items: ['HTML5 / CSS3', 'JavaScript / TypeScript', 'React', 'Next.js', '响应式设计', 'Web 无障碍 (a11y)']
        },
        {
          title: '后端与数据',
          items: ['Node.js', 'Python', 'Go', 'PostgreSQL', 'SQLite', 'REST / GraphQL']
        },
        {
          title: '云原生与运维',
          items: ['Linux', 'Docker / Compose', 'Caddy / Nginx', 'Oracle Cloud (OCI)', 'GitHub Actions', 'Cloudflare']
        },
        {
          title: '产品与协作',
          items: ['Figma 原型', '技术文档写作', '敏捷开发 (Scrum)', 'GDPR 隐私合规']
        }
      ],
      languagesTitle: '语言能力 (CEFR)',
      languages: [
        { name: '中文 (普通话)', level: '母语 / Native', percent: 100 },
        { name: 'English (英语)', level: 'C1 · 商务流利', percent: 90 },
        { name: 'Deutsch (德语)', level: 'B2 · 日常与工作交流', percent: 72 }
      ]
    },
    education: {
      eyebrow: '05 / Education',
      title: '教育背景与认证',
      items: [
        {
          period: '2019 — 2021',
          degree: '计算机科学硕士 (M.Sc. Computer Science)',
          school: '慕尼黑工业大学 (示例院校) · 德国',
          detail: '研究方向：分布式系统与人机交互；硕士论文聚焦轻量级边缘计算任务调度。'
        },
        {
          period: '2015 — 2019',
          degree: '软件工程学士 (B.Eng. Software Engineering)',
          school: '示例大学 · 中国',
          detail: '主修数据结构、操作系统、计算机网络与软件架构；校级优秀毕业生。'
        }
      ],
      certsTitle: '证书与荣誉',
      certs: [
        { name: 'Oracle Cloud Infrastructure Foundations Associate', year: '2024' },
        { name: 'AWS Certified Solutions Architect – Associate', year: '2023' }
      ]
    },
    contact: {
      eyebrow: '06 / Contact',
      title: '期待与你交流',
      description: '如果你有合适的工作机会、开源项目合作，或者只是想聊聊技术与欧洲生活，欢迎随时发邮件联系我。我通常会在 24 小时内回复。'
    },
    legal: {
      impressumTitle: '法律声明 (Impressum)',
      impressumParagraphs: [
        '【提示：如果你居住在德国/奥地利且网站用于公开求职或商业展示，请将下方占位信息替换为符合当地法规（如 DDG § 5）的真实联系信息；纯私人非公开用途可按需精简。】',
        '网站负责人：Lin Chen（请填写你的姓名）',
        '联系地址：Musterstraße 1, 10115 Berlin, Germany（请替换为你的实际联系地址或按当地规定填写）',
        '电子邮箱：hello@example.com'
      ],
      privacyTitle: '隐私政策 (GDPR / Datenschutzerklärung)',
      privacyParagraphs: [
        '本网站高度重视访客隐私，严格遵循欧盟《通用数据保护条例》(GDPR) 的数据最小化原则。',
        '1. 零第三方追踪与零 Cookie：本网站不使用 Google Analytics、广告像素、第三方外链字体或追踪 Cookie。主题与语言偏好仅在您手动点击切换按钮时保存于浏览器本地存储（localStorage），不会传输至任何服务器。',
        '2. 托管服务：本网站托管于 GitHub Pages（GitHub, Inc.）。托管服务商可能出于安全与运维目的记录访客 IP 等技术连接信息，详见 GitHub 隐私声明。本站自身不收集、不分析任何访客数据。',
        '3. 邮件联系：当您主动通过电子邮箱联系我时，您的邮件信息仅用于回复您的咨询，绝不会向第三方共享。您有权随时要求删除相关通信记录。'
      ]
    }
  },

  // ==================== English Content ====================
  en: {
    pageTitle: 'Lin Chen — Personal Website & Resume',
    pageDescription: 'Europe-based software engineer & product builder. Explore my experience, selected projects, and contact details.',
    skipLink: 'Skip to main content',
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      education: 'Education',
      contact: 'Contact'
    },
    ui: {
      printBtn: 'Export PDF',
      copyEmail: 'Copy Email',
      emailCopied: 'Email address copied to clipboard',
      contactCta: 'Get in Touch',
      sendEmail: 'Send an Email',
      allProjects: 'All',
      liveDemo: 'Live Demo',
      sourceCode: 'Source Code',
      impressum: 'Legal Notice (Impressum)',
      privacy: 'Privacy (GDPR)',
      copyright: '© 2026 Lin Chen · No Cookies / No Tracking'
    },
    hero: {
      status: 'Open to Europe On-site / Remote Opportunities',
      name: 'Lin Chen',
      role: 'Full-Stack Software Engineer & Product Builder',
      tagline: 'Building reliable, clean, user-focused web applications and cloud systems. Based in Europe with strong cross-cultural collaboration experience.',
      meta: [
        { icon: 'location', text: 'Europe · CET / CEST' },
        { icon: 'work', text: 'Authorized to work in the EU' },
        { icon: 'lang', text: 'English / 中文 / Deutsch' }
      ],
      stats: [
        { value: '5+ yrs', label: 'Engineering Experience' },
        { value: '12+', label: 'Shipped Products' }
      ]
    },
    about: {
      eyebrow: '01 / About',
      title: 'About Me',
      paragraphs: [
        'Hi! I am a software engineer based in Europe who enjoys turning complex business requirements into calm, maintainable software. Over the past few years, I have designed and delivered B2B SaaS platforms, analytics tools, and automated cloud workflows from zero to production.',
        'I value simplicity, performance, and privacy-first engineering. Outside of work, I enjoy self-hosting lightweight infrastructure, reading about systems design, and hiking across Europe.'
      ],
      highlightsTitle: 'Core Strengths',
      highlights: [
        'End-to-end delivery: from UX prototyping and full-stack architecture to automated cloud deployment',
        'Performance & privacy mindset: familiar with European GDPR best practices and clean, minimal codebases',
        'Cross-cultural teamwork: experienced in international remote/hybrid teams communicating clearly in English'
      ]
    },
    experience: {
      eyebrow: '02 / Experience',
      title: 'Work Experience',
      items: [
        {
          role: 'Senior Full-Stack Engineer',
          company: 'Nordic Cloud Systems GmbH',
          location: 'Berlin / Remote, Germany',
          period: 'Jun 2023 — Present',
          summary: 'Leading frontend architecture and core workspace services for a B2B SaaS platform serving 30+ European enterprise customers.',
          bullets: [
            'Led modular refactoring of legacy frontend, cutting initial load time by 48% and reaching 96+ Lighthouse performance scores',
            'Designed fine-grained RBAC permissions and audit logging, helping the team pass ISO 27001 and enterprise compliance reviews',
            'Built CI/CD automated testing and release pipelines, tripling deployment frequency while reducing regressions by 60%'
          ],
          tags: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Docker']
        },
        {
          role: 'Software Engineer',
          company: 'EuroTech Digital Studio',
          location: 'Amsterdam, Netherlands',
          period: 'Mar 2021 — May 2023',
          summary: 'Built multilingual web applications and data dashboards for European clients across frontend and backend services.',
          bullets: [
            'Delivered a trilingual (EN/DE/NL) customer portal meeting WCAG 2.1 AA accessibility standards',
            'Optimized database queries and Redis caching, reducing P95 API latency from 620ms down to 140ms',
            'Authored component documentation and onboarding guides, accelerating ramp-up for 4 new engineers'
          ],
          tags: ['Vue / Next.js', 'Python', 'Redis', 'REST API', 'Linux']
        }
      ]
    },
    projects: {
      eyebrow: '03 / Projects',
      title: 'Selected Projects',
      items: [
        {
          title: 'CloudPulse Self-Hosted Monitor',
          category: 'Open Source',
          year: '2025',
          description: 'Lightweight uptime and server monitoring tool compiled into a single binary (<30MB RAM), tailored for personal cloud instances like Oracle Always Free.',
          impact: 'Impact: 400+ GitHub stars, with Webhook/Telegram alerts and public status pages.',
          tags: ['Go', 'SQLite', 'Docker', 'Caddy'],
          demoUrl: 'https://example.com',
          repoUrl: 'https://github.com/yourusername/cloudpulse'
        },
        {
          title: 'EuroResume Bilingual CV Framework',
          category: 'Web App',
          year: '2025',
          description: 'Personal website and ATS-friendly printable PDF resume framework with instant EN/ZH switching, light/dark themes, and zero-tracker GDPR compliance.',
          impact: 'Impact: Zero external dependencies, single-file content config, crisp A4 print export.',
          tags: ['HTML5', 'CSS3', 'Vanilla JS', 'Print CSS'],
          demoUrl: 'https://example.com',
          repoUrl: 'https://github.com/yourusername/personal-site'
        },
        {
          title: 'InvoiceLite EU Freelancer Billing',
          category: 'Web App',
          year: '2024',
          description: 'Local-first EU VAT invoice generator running purely in the browser—no backend storage, keeping financial records completely private.',
          impact: 'Impact: Supports SEPA QR payment codes and multi-currency (EUR/CHF/GBP) output.',
          tags: ['TypeScript', 'Local-First', 'PDF', 'GDPR'],
          demoUrl: 'https://example.com',
          repoUrl: ''
        },
        {
          title: 'OCI Automated Backup Toolkit',
          category: 'Cloud & Ops',
          year: '2024',
          description: 'Encrypted incremental backup scripts and Caddy auto-HTTPS templates tailored for Oracle Cloud ARM64 instances.',
          impact: 'Impact: Running reliably for 18+ months with 5-minute disaster recovery.',
          tags: ['Linux', 'Docker Compose', 'Bash', 'Oracle Cloud'],
          demoUrl: '',
          repoUrl: 'https://github.com/yourusername/oci-backup'
        }
      ]
    },
    skills: {
      eyebrow: '04 / Skills & Languages',
      title: 'Skills & Languages',
      groups: [
        {
          title: 'Frontend & UI',
          items: ['HTML5 / CSS3', 'JavaScript / TypeScript', 'React', 'Next.js', 'Responsive Design', 'Accessibility (a11y)']
        },
        {
          title: 'Backend & Data',
          items: ['Node.js', 'Python', 'Go', 'PostgreSQL', 'SQLite', 'REST / GraphQL']
        },
        {
          title: 'Cloud & DevOps',
          items: ['Linux', 'Docker / Compose', 'Caddy / Nginx', 'Oracle Cloud (OCI)', 'GitHub Actions', 'Cloudflare']
        },
        {
          title: 'Product & Process',
          items: ['Figma Prototyping', 'Technical Writing', 'Agile / Scrum', 'GDPR Privacy']
        }
      ],
      languagesTitle: 'Languages (CEFR)',
      languages: [
        { name: 'Chinese (Mandarin)', level: 'Native', percent: 100 },
        { name: 'English', level: 'C1 · Professional Fluency', percent: 90 },
        { name: 'German (Deutsch)', level: 'B2 · Working Proficiency', percent: 72 }
      ]
    },
    education: {
      eyebrow: '05 / Education',
      title: 'Education & Certifications',
      items: [
        {
          period: '2019 — 2021',
          degree: 'M.Sc. in Computer Science',
          school: 'Technical University of Munich (Example) · Germany',
          detail: 'Focus on distributed systems and human-computer interaction; thesis on lightweight edge task scheduling.'
        },
        {
          period: '2015 — 2019',
          degree: 'B.Eng. in Software Engineering',
          school: 'Example University · China',
          detail: 'Core coursework in algorithms, operating systems, computer networks, and software architecture.'
        }
      ],
      certsTitle: 'Certifications',
      certs: [
        { name: 'Oracle Cloud Infrastructure Foundations Associate', year: '2024' },
        { name: 'AWS Certified Solutions Architect – Associate', year: '2023' }
      ]
    },
    contact: {
      eyebrow: '06 / Contact',
      title: "Let's Connect",
      description: 'Whether you have a role in mind, want to collaborate on an open-source project, or just want to say hello, feel free to reach out by email. I usually respond within 24 hours.'
    },
    legal: {
      impressumTitle: 'Legal Notice (Impressum)',
      impressumParagraphs: [
        '[Note: If you live in Germany or Austria and publish a public portfolio/CV website, replace these placeholders with your legally required contact details (e.g., per German DDG § 5).]',
        'Responsible Person: Lin Chen (Replace with your name)',
        'Address: Musterstraße 1, 10115 Berlin, Germany (Replace with your address as required)',
        'Email: hello@example.com'
      ],
      privacyTitle: 'Privacy Policy (GDPR)',
      privacyParagraphs: [
        'This website respects your privacy and follows the data minimization principle of the EU General Data Protection Regulation (GDPR).',
        '1. No Tracking & No Cookies: This site does not use Google Analytics, advertising pixels, external web fonts, or tracking cookies. Theme and language preferences are stored locally in your browser (localStorage) only when you toggle them and are never sent to any server.',
        '2. Hosting: This site is hosted on GitHub Pages (GitHub, Inc.). The hosting provider may log technical connection data such as visitor IP addresses for security and operations; see the GitHub Privacy Statement. This site itself does not collect or analyze any visitor data.',
        '3. Email Communication: If you email me, your contact details are used solely to reply to your inquiry and are never shared with third parties.'
      ]
    }
  }
};
