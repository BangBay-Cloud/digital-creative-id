//============== Types ==============//

export interface GenerateImageRequest {
  model: string;

  prompt: string;

  negativePrompt?: string;

  aspectRatio: string;

  referenceImages?: File[];
}

export interface GenerateImageResponse {
  success: boolean;

  imageUrl: string;

  message?: string;
}

//============== Service ==============//

class PromptToImageService {
  async generate(data: GenerateImageRequest): Promise<GenerateImageResponse> {
    try {
      //============== Simulation API ==============//

      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log("Generate Image :", data);

      return {
        success: true,

        imageUrl: "https://placehold.co/1020x1020/png",
      };
    } catch (error) {
      return {
        success: false,

        imageUrl: "",

        message: error instanceof Error ? error.message : "Unknown Error",
      };
    }
  }
}

//============== Export ==============//

export const promptToImageService = new PromptToImageService();
