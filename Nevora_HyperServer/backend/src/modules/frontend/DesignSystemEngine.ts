import { DesignTokens } from './NFXTypes';

export class DesignSystemEngine {
  public generateTokens(productName: string): DesignTokens {
    return {
      themeName: `${productName}-default`,
      primaryColor: '#7C3AED',
      secondaryColor: '#10B981',
      typography: 'Inter',
    };
  }
}
