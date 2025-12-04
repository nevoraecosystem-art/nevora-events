export class CompetitorAnalyzer {
  public scan(productName: string): string[] {
    // TODO: integrate with market intelligence.
    return [`${productName} competitor A`, `${productName} competitor B`];
  }
}
