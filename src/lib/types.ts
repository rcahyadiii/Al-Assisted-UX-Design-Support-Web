export type Persona = {
  name: string;
  goals: string[];
  painPoints: string[];
  behaviors: string[];
};

export type JourneyStep = {
  actions: string;
  painPoints: string;
  opportunities: string;
};

export type Journey = {
  steps: JourneyStep[];
};

export type FeatureIdea = {
  name: string;
  description: string;
  rationale: string;
};

export type GeneratedArtifacts = {
  persona: Persona;
  journey: Journey;
  features: FeatureIdea[];
};

export type GenerateInput = {
  problem: string;
  targetUser?: string;
  designGoal?: string;
};