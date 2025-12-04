export interface XRScene {
  anchorPoints: string[];
  lighting: string;
  assets: string[];
}

export interface XROverlay {
  message: string;
  guidance: string[];
}

export interface XRExperience {
  scene: XRScene;
  overlay: XROverlay;
}
