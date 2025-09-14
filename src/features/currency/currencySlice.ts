import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { fetchCurrency } from "./currencyThunks";

interface Currency {
  code: string;
  name: string;
  flag: string;
}

interface CurrencyError {
  type: "backend" | "network" | "unknown";
  message: string;
}

interface CurrencyState {
  selectedCurrency: Currency | null;
  currencies: Currency[];
  status: "loading" | "succeeded" | "failed";
  error: CurrencyError | null;
}

const initialState: CurrencyState = {
  selectedCurrency: null,
  currencies: [],
  status: "succeeded",
  error: null,
};

const currencySlice = createSlice({
  name: "currency",
  initialState,
  reducers: {
    setCurrency: (state, action: PayloadAction<Currency>) => {
      state.selectedCurrency = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrency.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchCurrency.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.currencies = action.payload;
        if (!state.selectedCurrency && action.payload.length > 0) {
          state.selectedCurrency = action.payload[0];
        }
      })
      .addCase(fetchCurrency.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || {
          type: "unknown",
          message: "Something went wrong",
        };
      });
  },
});

export const { setCurrency } = currencySlice.actions;
export default currencySlice.reducer;
