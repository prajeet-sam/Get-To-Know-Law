export interface Act {
  id: string;
  name: string;
  short_name: string;
  year: number;
  description: string | null;
  status: "active" | "repealed" | "partially_repealed";
  effective_from: string | null;
  source_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Section {
  id: string;
  act_id: string;
  section_number: string;
  title: string;
  official_text: string;
  simplified_explanation: string | null;
  punishment: string | null;
  status: "active" | "repealed" | "amended";
  keywords: string[];
  aliases: string[];
  search_vector: string | null;
  created_at: string;
  updated_at: string;
  act?: Act;
  categories?: Category[];
  examples?: Example[];
  sources?: SectionSource[];
  related_sections?: SectionRelationship[];
}

export type RelationshipType =
  | "equivalent"
  | "modified_equivalent"
  | "split"
  | "consolidated"
  | "new_provision"
  | "no_direct_equivalent"
  | "related";

export interface SectionRelationship {
  id: string;
  source_section_id: string;
  target_section_id: string;
  relationship_type: RelationshipType;
  explanation: string | null;
  verified: boolean;
  source_url: string | null;
  created_at: string;
  source_section?: Section;
  target_section?: Section;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  sections?: Section[];
}

export interface SectionCategory {
  section_id: string;
  category_id: string;
}

export interface Example {
  id: string;
  section_id: string;
  title: string;
  scenario: string;
  explanation: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  verified: boolean;
  created_at: string;
}

export type SourceType =
  | "government"
  | "legislative"
  | "official_gazette"
  | "court"
  | "editorial"
  | "other";

export interface SectionSource {
  id: string;
  section_id: string;
  source_name: string;
  source_url: string | null;
  source_type: SourceType;
  retrieved_at: string | null;
  verified_at: string | null;
}

export interface QuizQuestion {
  id: string;
  question: string;
  explanation: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  section_id: string | null;
  question_type: "mcq" | "true_false" | "section_identification" | "matching" | "scenario";
  created_at: string;
  section?: Section;
  options: QuizOption[];
}

export interface QuizOption {
  id: string;
  question_id: string;
  option_text: string;
  is_correct: boolean;
  explanation: string | null;
}

export interface SearchFilters {
  act?: string;
  category?: string;
  difficulty?: string;
}

export interface SearchResult {
  section: Section;
  relevance: "exact_number" | "exact_title" | "title_match" | "keyword_match" | "text_match";
  highlight?: string;
}

export interface ScenarioResult {
  section: Section;
  relevance_reason: string;
  confidence: "high" | "medium" | "low";
  related_sections: Section[];
}
