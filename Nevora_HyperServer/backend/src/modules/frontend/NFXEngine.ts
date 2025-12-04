import { CompetitorAnalyzer } from './CompetitorAnalyzer';
import { UXComparator } from './UXComparator';
import { DesignSystemEngine } from './DesignSystemEngine';
import { FrontendGenerator } from './FrontendGenerator';
import { NFXBlueprint } from './NFXTypes';

export class NFXEngine {
  constructor(
    private competitorAnalyzer: CompetitorAnalyzer = new CompetitorAnalyzer(),
    private uxComparator: UXComparator = new UXComparator(),
    private designSystem: DesignSystemEngine = new DesignSystemEngine(),
    private generator: FrontendGenerator = new FrontendGenerator()
  ) {}

  public craftBlueprint(productName: string): NFXBlueprint {
    const competitorData = this.competitorAnalyzer.scan(productName);
    const uxInsights = this.uxComparator.compare();
    const designTokens = this.designSystem.generateTokens(productName);
    const frontend = this.generator.generateScreens(productName, designTokens);

    return {
      productName,
      competitorData,
      uxInsights,
      designTokens,
      frontend,
    };
  }
}
