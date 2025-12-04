export interface DesignTokens {
  themeName: string;
  primaryColor: string;
  secondaryColor: string;
  typography: string;
}

export interface GeneratedScreen {
  name: string;
  widgets: string[];
  tokens: DesignTokens;
}

export interface NFXBlueprint {
  productName: string;
  competitorData: string[];
  uxInsights: { strengths: string[]; weaknesses: string[] };
  designTokens: DesignTokens;
  frontend: GeneratedScreen[];
}
