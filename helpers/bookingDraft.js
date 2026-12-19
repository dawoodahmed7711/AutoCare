const BOOKING_DRAFT_KEY = "autocare-booking-draft";

export function readBookingDraft() {
  if (typeof window === "undefined") {
    return {};
  }

  const savedDraft = window.sessionStorage.getItem(BOOKING_DRAFT_KEY);
  return savedDraft ? JSON.parse(savedDraft) : {};
}

export function updateBookingDraft(updates) {
  const currentDraft = readBookingDraft();
  window.sessionStorage.setItem(
    BOOKING_DRAFT_KEY,
    JSON.stringify({ ...currentDraft, ...updates }),
  );
}

export function clearBookingDraft() {
  window.sessionStorage.removeItem(BOOKING_DRAFT_KEY);
}
