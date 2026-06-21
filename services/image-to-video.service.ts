export interface ImageToVideoRequest {
  image: File | null;

  prompt: string;

  duration: number;

  aspectRatio: string;
}

export interface ImageToVideoResponse {
  success: boolean;

  videoUrl: string;

  message?: string;
}

class ImageToVideoService {
  async generate(data: ImageToVideoRequest): Promise<ImageToVideoResponse> {
    try {
      // simulasi request API

      await new Promise((resolve) => setTimeout(resolve, 3000));

      return {
        success: true,

        videoUrl:
          "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      };
    } catch (error) {
      return {
        success: false,

        videoUrl: "",

        message: error instanceof Error ? error.message : "Unknown Error",
      };
    }
  }
}

export const imageToVideoService = new ImageToVideoService();
