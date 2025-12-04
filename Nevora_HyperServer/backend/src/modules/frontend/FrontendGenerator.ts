import { DesignTokens, GeneratedScreen } from './NFXTypes';

export class FrontendGenerator {
  public generateScreens(productName: string, tokens: DesignTokens): GeneratedScreen[] {
    // Fake generation of UI screens.
    return [
      { name: `${productName}-home`, widgets: ['hero', 'cta', 'footer'], tokens },
      { name: `${productName}-dashboard`, widgets: ['stats', 'charts', 'activity'], tokens },
    ];
  }
}
