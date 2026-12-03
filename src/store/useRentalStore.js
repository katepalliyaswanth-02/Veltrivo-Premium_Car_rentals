
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useRentalStore = create(
  persist(
    (set) => ({
      wishlist: [],
      compareList: [],
      bookings: [],

      toggleWishlist: (id) =>
        set((state) => ({
          wishlist: state.wishlist.includes(id)
            ? state.wishlist.filter((item) => item !== id)
            : [...state.wishlist, id]
        })),

      toggleCompare: (id) =>
        set((state) => {
          if (state.compareList.includes(id)) {
            return {
              compareList: state.compareList.filter(
                (item) => item !== id
              )
            };
          }

          if (state.compareList.length >= 2) {
            return state;
          }

          return {
            compareList: [...state.compareList, id]
          };
        }),

      clearCompare: () => set({ compareList: [] }),

      clearWishlist: () => set({ wishlist: [] }),

      addBooking: (booking) =>
        set((state) => ({
          bookings: [booking, ...state.bookings]
        })),

      cancelBooking: (id) =>
        set((state) => ({
          bookings: state.bookings.map((booking) =>
            booking.id === id
              ? {
                  ...booking,
                  status: "Cancelled",
                  cancelledAt: new Date().toISOString()
                }
              : booking
          )
        })),

      deleteBooking: (id) =>
        set((state) => ({
          bookings: state.bookings.filter(
            (booking) => booking.id !== id
          )
        }))
    }),

    {
      name: "veltrivo-rental-storage"
    }
  )
);
