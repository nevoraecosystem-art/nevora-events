import { XROverlay } from './XRTypes';

export class XRFounderOverlay {
  public renderOverlay(): XROverlay {
    return {
      message: 'Founder presence activated',
      guidance: ['Highlight roadmap milestones', 'Show revenue metrics'],
    };
  }
}
