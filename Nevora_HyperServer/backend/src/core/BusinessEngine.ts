import { RevenueOptimizer } from '../modules/business/RevenueOptimizer';
import { PricingEngine } from '../modules/business/PricingEngine';
import { FunnelAnalyzer } from '../modules/business/FunnelAnalyzer';
import { BusinessInsights } from '../modules/business/BusinessTypes';

export class BusinessEngine {
  private revenueOptimizer: RevenueOptimizer;
  private pricingEngine: PricingEngine;
  private funnelAnalyzer: FunnelAnalyzer;

  constructor() {
    this.revenueOptimizer = new RevenueOptimizer();
    this.pricingEngine = new PricingEngine();
    this.funnelAnalyzer = new FunnelAnalyzer();
  }

  public analyzeRevenue(): BusinessInsights {
    const optimization = this.revenueOptimizer.calculateStrategy();
    const pricing = this.pricingEngine.suggestPricingModels();
    const funnel = this.funnelAnalyzer.evaluate();
    return {
      optimization,
      pricing,
      funnel,
    };
  }

  public suggestOptimizations(): string[] {
    const insights = this.analyzeRevenue();
    return [insights.optimization.summary, insights.pricing.primaryModel, insights.funnel.primaryIssue];
  }
}
