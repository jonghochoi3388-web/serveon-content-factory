export type Category =
  | "병원동행_사례"
  | "보호자_고민_해결"
  | "검사_진료별_안내"
  | "계절성_건강_콘텐츠"
  | "서비스_이용_안내"
  | "기업복지_콘텐츠"
  | "공공_사회적가치"
  | "매니저_신뢰_콘텐츠";

export type Persona =
  | "직장인_자녀"
  | "고령_1인가구"
  | "정기치료_환자가족"
  | "검사_보호자"
  | "기업_HR"
  | "지자체_복지기관";

export type PurposeTag = "노출" | "공감" | "신뢰" | "전환";
export type ContentStatus = "아이디어" | "초안" | "검수" | "승인" | "발행완료";

export const CATEGORY_LABELS: Record<Category, string> = {
  병원동행_사례: "병원동행 사례",
  보호자_고민_해결: "보호자 고민 해결",
  검사_진료별_안내: "검사·진료별 안내",
  계절성_건강_콘텐츠: "계절성 건강 콘텐츠",
  서비스_이용_안내: "서비스 이용 안내",
  기업복지_콘텐츠: "기업복지 콘텐츠",
  공공_사회적가치: "공공·사회적가치",
  매니저_신뢰_콘텐츠: "매니저 신뢰 콘텐츠",
};

export const PERSONA_LABELS: Record<Persona, string> = {
  직장인_자녀: "직장인 자녀 (부모님 병원 동행 고민)",
  고령_1인가구: "고령 1인가구",
  정기치료_환자가족: "정기치료 환자 가족",
  검사_보호자: "검사 보호자",
  기업_HR: "기업 HR",
  지자체_복지기관: "지자체·복지기관",
};

export const CONTENT_STATUS_OPTIONS: ContentStatus[] = [
  "아이디어",
  "초안",
  "검수",
  "승인",
  "발행완료",
];

export interface InstagramCard {
  title: string;
  body: string;
}

export interface SafetyFlag {
  phrase: string;
  suggestion: string;
}

export interface GeneratedContent {
  purposeTag: PurposeTag;
  blogTitles: string[];
  instagramCards: InstagramCard[];
  facebookPost: string;
  kakaoFaq: { question: string; answer: string };
  youtubeShortsScript: string;
  jisikinAnswer: string;
  ctaText: string;
  safetyFlags: SafetyFlag[];
  usedKeywords: string[];
}

export interface ContentItem {
  id: string;
  createdAt: string;
  sourceType: "blog" | "topic";
  sourceText: string;
  category: Category;
  persona: Persona;
  output: GeneratedContent;
  status: ContentStatus;
}

export interface GenerateRequestBody {
  sourceType: "blog" | "topic";
  sourceText: string;
  category: Category;
  persona: Persona;
}

export interface DemoSample {
  id: string;
  label: string;
  sourceType: "blog" | "topic";
  category: Category;
  persona: Persona;
  sourceText: string;
  output: GeneratedContent;
}

export interface DemoSamplesFile {
  samples: DemoSample[];
}
