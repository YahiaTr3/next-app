import mongoose, { Schema, Document } from "mongoose";

export interface ICurrency extends Document {
  code: string;
  name: string;
  flag: string;
}

const CurrencySchema = new Schema<ICurrency>({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  flag: { type: String, required: true },
});

export default mongoose.models.Currency ||
  mongoose.model<ICurrency>("Currency", CurrencySchema);
