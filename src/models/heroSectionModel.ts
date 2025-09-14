import { Schema, model, models, Document } from "mongoose";

export interface ISlide {
  image: string;
  title: string;
  subtitle: string;
}

export interface IHero extends Document {
  slides: ISlide[];
}

const SlideSchema = new Schema<ISlide>({
  image: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
});

const HeroSchema = new Schema<IHero>({
  slides: { type: [SlideSchema], required: true },
});

const Hero = models.Hero || model<IHero>("Hero", HeroSchema);
export default Hero;
