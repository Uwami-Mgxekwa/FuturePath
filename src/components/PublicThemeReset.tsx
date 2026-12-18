"use client";

import { useEffect } from "react";

/**
 * Strips the `dark` class from <html> so public pages (home, about,
 * contact, auth) always render in light mode — even if the user had
 * dark mode active inside the authenticated app.
 */
export default function PublicThemeReset() {
  useEffect(() => {
    document.documentElement.classList.remove("dark");
  }, []);

  return null;
}
