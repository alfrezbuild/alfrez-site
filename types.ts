
export interface KeywordResult {
  keyword: string;
  intent: 'Informational' | 'Navigational' | 'Transactional' | 'Commercial';
  difficulty: number;
  volumeTrend: string;
  relatedTerms: string[];
}

export interface MetaResult {
  title: string;
  description: string;
  keywords: string[];
  ogTitle: string;
  ogDescription: string;
}

export interface TitleIdea {
  title: string;
  type: string;
  score: number;
}
