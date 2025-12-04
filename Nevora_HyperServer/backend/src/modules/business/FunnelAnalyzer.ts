import { FunnelReport } from './BusinessTypes';

export class FunnelAnalyzer {
  public evaluate(): FunnelReport {
    return {
      primaryIssue: 'Drop-off at onboarding step 2',
      conversionRate: 0.21,
      recommendations: ['Add guided tours', 'Simplify signup form'],
    };
  }
}
