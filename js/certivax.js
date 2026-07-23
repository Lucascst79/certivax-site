function certivaxConversion() {
  try {
    if (typeof gtag === "function") {
      gtag("event", "conversion", {
        send_to: "AW-17985631262/63S6CP__2IEcEJ7om4BD",
        transaction_id: "",
      });
      gtag("event", "whatsapp_click", {
        event_category: "engagement",
        event_label: window.location.pathname || "/",
      });
    }
  } catch (e) {}
}
