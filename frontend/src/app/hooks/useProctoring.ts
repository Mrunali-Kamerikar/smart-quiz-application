import { useEffect, useState } from "react";

export function useProctoring(onViolation: () => void) {
  const [violations, setViolations] = useState(0);

  useEffect(() => {
    const triggerViolation = (reason: string) => {
      console.warn("Violation:", reason);
      setViolations((prev) => prev + 1);
      onViolation();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        triggerViolation("Tab switch detected");
      }
    };

    const handleBlur = () => {
      triggerViolation("Window lost focus");
    };

    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        triggerViolation("Exited fullscreen");
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleBlur);
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleBlur);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  return { violations };
}