export interface RevenuePlan {
  summary: string;
  forecastedARR: number;
  actions: string[];
}

export interface PricingModel {
  primaryModel: string;
  secondaryModel: string;
  notes?: string;
}

export interface FunnelReport {
  primaryIssue: string;
  conversionRate: number;
  recommendations: string[];
}

export interface BusinessInsights {
  optimization: RevenuePlan;
  pricing: PricingModel;
  funnel: FunnelReport;
}
