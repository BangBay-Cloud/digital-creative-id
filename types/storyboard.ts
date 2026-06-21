//============== Scene ==============//

export interface StoryboardScene {
  id: number;

  title: string;

  duration: string;

  visual: string;

  character: string;

  outfit: string;

  environment: string;

  camera: string;

  motion: string;

  dialog: string;

  voice: string;

  cta?: string;
}

//============== Storyboard ==============//

export interface StoryboardProject {
  productName: string;

  category: string;

  platform: string;

  style: string;

  totalDuration: number;

  description: string;

  scenes: StoryboardScene[];
}
