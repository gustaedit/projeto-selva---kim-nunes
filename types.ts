
export interface Module {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface VideoSample {
  id: string;
  title: string;
  thumbnail: string;
}

export interface Testimonial {
  id: number;
  name: string;
  achievement: string;
  quote: string;
  avatar: string;
}

export interface Achievement {
  id: number;
  title: string;
}
