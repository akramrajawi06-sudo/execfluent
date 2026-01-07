import { Language, Student, Translation, CourseMaterial } from './types';

export const TRANSLATIONS: Record<Language, Translation> = {
  en: {
    dashboard: "Executive Dashboard",
    students: "Enrolled Executives",
    materials: "Course Materials",
    schedule: "Upcoming Sessions",
    launchSession: "Launch Live Studio",
    uploadMaterial: "Upload Resource",
    aiAssistant: "AI Lesson Planner",
    welcome: "Welcome back,",
    role: "Current Role",
    techSpecs: "System Architecture & Compliance",
    generatePlan: "Generate Lesson Plan",
    landingHeroTitle: "Master the Language of Global Business.",
    landingHeroSubtitle: "The premier executive coaching platform connecting East Asia's elite professionals with world-class professors.",
    enterPortal: "Start Journey",
    login: "Log In",
    signup: "Sign Up",
    feature1Title: "Regionally Compliant",
    feature1Desc: "Full adherence to China's Double Reduction Policy & PIPL, plus GDPR standards.",
    feature2Title: "High-Fidelity Audio",
    feature2Desc: "Crystal clear, low-latency voice architecture for precise intonation coaching.",
    feature3Title: "AI-Enhanced Curriculum",
    feature3Desc: "Gemini-powered lesson planning tailored to real-time market trends.",
    emailLabel: "Corporate Email",
    passwordLabel: "Password",
    nameLabel: "Full Name",
    iAmA: "I am a...",
    student: "Executive Student",
    professor: "Professor",
    profNote: "Note: Professor accounts are issued by administration only.",
    createAccount: "Create Account",
    signIn: "Sign In",
    noAccount: "New here?",
    hasAccount: "Already have an account?",
    myProgress: "My Learning Path",
    findProfessor: "Find a Professor",
    upcomingClass: "Next Session",
  },
  zh: {
    dashboard: "高管仪表盘",
    students: "注册学员",
    materials: "课程资料",
    schedule: "即将开始的课程",
    launchSession: "启动直播教室",
    uploadMaterial: "上传资料",
    aiAssistant: "AI 备课助手",
    welcome: "欢迎回来，",
    role: "当前角色",
    techSpecs: "系统架构与合规",
    generatePlan: "生成教案",
    landingHeroTitle: "掌握全球商业语言。",
    landingHeroSubtitle: "连接东亚精英专业人士与世界级教授的顶级高管辅导平台。",
    enterPortal: "开启旅程",
    login: "登录",
    signup: "注册",
    feature1Title: "区域合规",
    feature1Desc: "完全符合中国“双减”政策及个人信息保护法 (PIPL)，以及 GDPR 标准。",
    feature2Title: "高保真音频",
    feature2Desc: "水晶般清晰的低延迟语音架构，实现精准的语调辅导。",
    feature3Title: "AI 增强课程",
    feature3Desc: "基于 Gemini 的教案生成，紧贴实时市场趋势。",
    emailLabel: "企业邮箱",
    passwordLabel: "密码",
    nameLabel: "全名",
    iAmA: "我是...",
    student: "高管学员",
    professor: "教授",
    profNote: "注意：教授账号仅由管理层发放。",
    createAccount: "创建账号",
    signIn: "登录",
    noAccount: "新用户？",
    hasAccount: "已有账号？",
    myProgress: "我的学习路径",
    findProfessor: "寻找教授",
    upcomingClass: "下一节课",
  },
  jp: {
    dashboard: "エグゼクティブ・ダッシュボード",
    students: "受講生一覧",
    materials: "教材",
    schedule: "今後のセッション",
    launchSession: "ライブスタジオを開始",
    uploadMaterial: "資料をアップロード",
    aiAssistant: "AI レッスンプランナー",
    welcome: "お帰りなさいませ、",
    role: "現在の役割",
    techSpecs: "システムアーキテクチャとコンプライアンス",
    generatePlan: "レッスンプラン作成",
    landingHeroTitle: "グローバルビジネスの言語を極める。",
    landingHeroSubtitle: "東アジアのエリート専門家と世界クラスの教授をつなぐ、最高級のエグゼクティブコーチングプラットフォーム。",
    enterPortal: "旅を始める",
    login: "ログイン",
    signup: "登録",
    feature1Title: "地域コンプライアンス",
    feature1Desc: "中国の「双減」政策および個人情報保護法 (PIPL)、GDPR基準に完全準拠。",
    feature2Title: "高忠実度オーディオ",
    feature2Desc: "正確なイントネーション指導のための、クリアで低遅延な音声アーキテクチャ。",
    feature3Title: "AI 強化カリキュラム",
    feature3Desc: "リアルタイムの市場トレンドに合わせた Gemini 搭載のレッスンプランニング。",
    emailLabel: "会社メールアドレス",
    passwordLabel: "パスワード",
    nameLabel: "氏名",
    iAmA: "私は...",
    student: "受講生",
    professor: "教授",
    profNote: "注：教授アカウントは管理者のみが発行します。",
    createAccount: "アカウント作成",
    signIn: "ログイン",
    noAccount: "初めてですか？",
    hasAccount: "すでにアカウントをお持ちですか？",
    myProgress: "学習パス",
    findProfessor: "教授を探す",
    upcomingClass: "次回のセッション",
  },
  kr: {
    dashboard: "임원 대시보드",
    students: "등록된 수강생",
    materials: "강의 자료",
    schedule: "예정된 세션",
    launchSession: "라이브 스튜디오 시작",
    uploadMaterial: "자료 업로드",
    aiAssistant: "AI 수업 계획 도우미",
    welcome: "환영합니다,",
    role: "현재 역할",
    techSpecs: "시스템 아키텍처 및 규정 준수",
    generatePlan: "수업 계획 생성",
    landingHeroTitle: "글로벌 비즈니스 언어를 마스터하세요.",
    landingHeroSubtitle: "동아시아의 엘리트 전문가와 세계적인 교수진을 연결하는 최고의 임원 코칭 플랫폼.",
    enterPortal: "여정 시작",
    login: "로그인",
    signup: "회원가입",
    feature1Title: "지역 규정 준수",
    feature1Desc: "중국의 '이중 감축' 정책 및 개인정보보호법(PIPL), GDPR 표준 완전 준수.",
    feature2Title: "고음질 오디오",
    feature2Desc: "정확한 억양 코칭을 위한 깨끗하고 지연 시간이 짧은 음성 아키텍처.",
    feature3Title: "AI 강화 커리큘럼",
    feature3Desc: "실시간 시장 트렌드에 맞춘 Gemini 기반 수업 계획 수립.",
    emailLabel: "회사 이메일",
    passwordLabel: "비밀번호",
    nameLabel: "성명",
    iAmA: "나는...",
    student: "수강생",
    professor: "교수",
    profNote: "참고: 교수 계정은 관리자가 발급합니다.",
    createAccount: "계정 생성",
    signIn: "로그인",
    noAccount: "처음이신가요?",
    hasAccount: "이미 계정이 있으신가요?",
    myProgress: "학습 경로",
    findProfessor: "교수 찾기",
    upcomingClass: "다음 세션",
  }
};

export const MOCK_STUDENTS: Student[] = [
  {
    id: '1',
    name: 'Li Wei',
    company: 'Tencent Holdings',
    level: 'Advanced Business',
    nextSession: new Date(Date.now() + 3600000).toISOString(),
    avatar: 'https://picsum.photos/id/1011/200/200',
    region: 'CN'
  },
  {
    id: '2',
    name: 'Kenji Sato',
    company: 'Mitsubishi Corp',
    level: 'Intermediate',
    nextSession: new Date(Date.now() + 86400000).toISOString(),
    avatar: 'https://picsum.photos/id/1005/200/200',
    region: 'JP'
  },
  {
    id: '3',
    name: 'Park Ji-min',
    company: 'Samsung Electronics',
    level: 'TOEIC Prep',
    nextSession: new Date(Date.now() + 172800000).toISOString(),
    avatar: 'https://picsum.photos/id/1027/200/200',
    region: 'KR'
  }
];

export const MOCK_MATERIALS: CourseMaterial[] = [
  { id: '1', title: 'Q3 Financial Reporting Vocabulary', type: 'PDF', uploadDate: '2023-10-15' },
  { id: '2', title: 'Cross-Cultural Negotiation Tactics', type: 'PPT', uploadDate: '2023-10-18' },
];

export const SQL_SCHEMA = `
-- ExecFluent Database Schema (PostgreSQL)

-- 1. EXTENSIONS for Timezone handling
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ENUMS for Localization & Status
CREATE TYPE region_enum AS ENUM ('CN', 'JP', 'KR', 'GLOBAL');
CREATE TYPE user_role_enum AS ENUM ('professor', 'student', 'admin');
CREATE TYPE session_status_enum AS ENUM ('scheduled', 'live', 'completed', 'cancelled');

-- 3. USERS TABLE
-- Stores profile info and region for compliance checks
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role user_role_enum NOT NULL,
    region region_enum NOT NULL,
    timezone VARCHAR(50) NOT NULL, -- e.g., 'Asia/Shanghai', 'Asia/Tokyo'
    
    -- Compliance Columns
    is_icp_verified BOOLEAN DEFAULT FALSE, -- For CN professors
    certification_id VARCHAR(100), -- Teacher Cert ID (CN Double Reduction)
    neulbom_eligible BOOLEAN DEFAULT FALSE, -- For KR edu-care matching
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. ACADEMIES
-- Professors manage their own "Digital Academy"
CREATE TABLE academies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    professor_id UUID REFERENCES users(id),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. ENROLLMENTS
-- Strict pairing logic
CREATE TABLE enrollments (
    student_id UUID REFERENCES users(id),
    academy_id UUID REFERENCES academies(id),
    enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(50) DEFAULT 'active',
    PRIMARY KEY (student_id, academy_id)
);

-- 6. SESSIONS
-- Time-zone sensitive scheduling
CREATE TABLE sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    academy_id UUID REFERENCES academies(id),
    student_id UUID REFERENCES users(id),
    start_time TIMESTAMP WITH TIME ZONE NOT NULL,
    end_time TIMESTAMP WITH TIME ZONE NOT NULL,
    status session_status_enum DEFAULT 'scheduled',
    meeting_url TEXT, -- Link to Live Classroom
    
    -- Compliance: Ensure CN sessions are not during restricted hours (handled by app logic, constrained here if needed)
    CONSTRAINT no_overlap EXCLUDE USING gist (
        student_id WITH =, 
        tstzrange(start_time, end_time) WITH &&
    )
);

-- 7. AUDIT LOGS (PIPL/GDPR)
CREATE TABLE data_access_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    actor_id UUID REFERENCES users(id),
    target_user_id UUID REFERENCES users(id),
    action VARCHAR(50) NOT NULL,
    accessed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    ip_address INET
);
`;

export const PRIVACY_STRATEGY = `
# GDPR & PIPL (China) Compliance Strategy

## 1. Data Localization & Residency
- **China (PIPL):** All user data for CN citizens (IDs 1-3 in mock) is stored on Alibaba Cloud instances located within mainland China (Shanghai Region). Cross-border transfer requires explicit consent and security assessment.
- **Japan/Korea:** Data stored on AWS Tokyo/Seoul regions respectively.
- **Implementation:** The backend routes DB writes/reads to region-specific shards based on the \`users.region\` field.

## 2. "Double Reduction" Policy (CN)
- **Restricted Hours:** The scheduling API enforces a hard block on booking sessions after 9:00 PM (CST) on weekdays and anytime on weekends/holidays for students flagged as K-12 (if applicable).
- **Teacher Verification:** Professors serving CN students must upload valid teaching certifications (stored in \`users.certification_id\`), verified against the Ministry of Education database.

## 3. Real-Name Authentication
- **CN:** Integration with Alipay/WeChat Pay Real-Name Auth API.
- **KR:** Integration with Kakao "Cert" API.

## 4. Data Minimization & Rights
- **Right to be Forgotten:** Automated workflows to anonymize user records in PostgreSQL upon request.
- **Access Logs:** All access to student PII is logged in \`data_access_logs\` for PIPL compliance audits.
`;