export interface AgentState {
  planId: string;
  ingredients: string[];
  days: number;
  dietary: string[];
  cookingLevel: string;
  userId: string;
  
  // Planner output
  plannerOutline?: {
    theme: string;
    recipes: Array<{ day: number; title: string; desc: string }>;
  };

  // Compiler output (current draft)
  draftPlan?: {
    batch_title: string;
    total_prep_time: string;
    build_phase: Array<{
      task: string;
      duration: string;
      temp: string;
      why: string;
    }>;
    runtime_phase: Array<{
      day: number;
      title: string;
      time: string;
      instructions: string[];
      macros: {
        calories: number;
        protein: number;
        carbs: number;
        fats: number;
      };
      image?: string;
    }>;
    storage_tip: string;
  };

  // Auditor feedback
  critiqueFeedback?: string;
  isValid: boolean;
  violationsCount: number;
}
