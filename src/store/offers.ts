import { create } from "zustand";

export type OfferStatus = "draft" | "approved" | "declined";

interface OffersState {
  statuses: Record<string, OfferStatus>;
  setStatus: (offerId: string, status: OfferStatus) => void;
}

export const useOffersStore = create<OffersState>((set) => ({
  statuses: {},
  setStatus: (offerId, status) =>
    set((state) => ({ statuses: { ...state.statuses, [offerId]: status } })),
}));
