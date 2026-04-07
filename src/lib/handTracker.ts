import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';

export class HandTracker {
  private handLandmarker: HandLandmarker | null = null;
  private video: HTMLVideoElement | null = null;

  public async initialize(numHands: number = 2) {
    if (this.handLandmarker) {
      this.handLandmarker.close();
    }
    const vision = await FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
    );
    this.handLandmarker = await HandLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
        delegate: "GPU"
      },
      runningMode: "VIDEO",
      numHands: numHands,
      minHandDetectionConfidence: 0.5,
      minHandPresenceConfidence: 0.5,
      minTrackingConfidence: 0.5
    });
  }

  public setVideo(video: HTMLVideoElement) {
    this.video = video;
  }

  public detect() {
    if (!this.handLandmarker || !this.video || this.video.readyState < 2) return null;
    
    const results = this.handLandmarker.detectForVideo(this.video, performance.now());
    return results;
  }
}

export const handTracker = new HandTracker();
