import { create } from "zustand";

type AlertType = "success" | "error";

interface AlertState {
  open: boolean;
  type: AlertType;
  message: string;
  showAlert: (type: AlertType, message: string) => void;
  closeAlert: () => void;
}

export const useAlertStore = create<AlertState>((set) => ({
  open: false,
  type: "success",
  message: "",
  showAlert: (type, message) => set({ open: true, type, message }),
  closeAlert: () => set({ open: false, message: "" }),
}));
