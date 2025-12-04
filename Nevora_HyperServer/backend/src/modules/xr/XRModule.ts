import { XRSpatialEngine } from './XRSpatialEngine';
import { XRFounderOverlay } from './XRFounderOverlay';
import { XRExperience } from './XRTypes';

export class XRModule {
  constructor(
    private spatial: XRSpatialEngine = new XRSpatialEngine(),
    private overlay: XRFounderOverlay = new XRFounderOverlay()
  ) {}

  public launchExperience(): XRExperience {
    const scene = this.spatial.generateSpatialScene();
    const overlayData = this.overlay.renderOverlay();
    return {
      scene,
      overlay: overlayData,
    };
  }
}
