export interface GenerateStoryboardRequest {
  productImage: File | null;

  productName: string;

  platform: string;

  duration: number;

  style: string;
}

export interface GenerateStoryboardResponse {
  success: boolean;

  storyboard: string;

  message?: string;
}

class StoryboardService {
  async generate(
    data: GenerateStoryboardRequest
  ): Promise<GenerateStoryboardResponse> {
    try {
      // ==================================================
      // SIMULASI REQUEST AI
      // ==================================================

      await new Promise((resolve) =>
        setTimeout(resolve, 2500)
      );

      const storyboard = `
# STORYBOARD

Product
${data.productName || "AI Product"}

Platform
${data.platform}

Style
${data.style}

Duration
${data.duration} Seconds

------------------------------------------------

SCENE 1

Visual :
Talent memegang produk dan melihat ke kamera.

Camera :
Slow Push In

Dialog :
"Hari ini aku nemu produk yang lagi viral!"

------------------------------------------------

SCENE 2

Visual :
Close up produk dengan pencahayaan natural.

Camera :
Handheld

Dialog :
"Lihat detailnya, kualitasnya premium banget."

------------------------------------------------

SCENE 3

Visual :
Talent mencoba produk sambil tersenyum.

Camera :
Medium Shot

Dialog :
"Aku langsung suka sejak pertama kali pakai."

------------------------------------------------

SCENE 4

Visual :
Produk memenuhi frame.

Camera :
Static

Dialog :
"Buruan checkout sebelum kehabisan!"
`;

      return {
        success: true,

        storyboard,
      };
    } catch (error) {
      return {
        success: false,

        storyboard: "",

        message:
          error instanceof Error
            ? error.message
            : "Unknown Error",
      };
    }
  }
}

export const storyboardService =
  new StoryboardService();