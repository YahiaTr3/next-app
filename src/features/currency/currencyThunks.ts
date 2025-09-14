import { createAsyncThunk } from "@reduxjs/toolkit";

interface Currency {
  code: string;
  name: string;
  flag: string;
}

interface CurrencyError {
  type: "backend" | "network" | "unknown";
  message: string;
}

export const fetchCurrency = createAsyncThunk<
  Currency[], 
  void,     
  { rejectValue: CurrencyError } 
>(
  "currency/fetchCurrency",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("/api/currency");

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        return rejectWithValue({
          type: "backend",
          message: errorData.error || `Server error: ${res.status}`,
        });
      }

      const data = await res.json();
      return data.currencies as Currency[];
    } catch (err: any) {
      if (err.name === "TypeError" && err.message.includes("fetch")) {
        return rejectWithValue({
          type: "network",
          message: "Network error. Please check your connection.",
        });
      }

      return rejectWithValue({
        type: "unknown",
        message: err.message || "An unknown error occurred",
      });
    }
  }
);
