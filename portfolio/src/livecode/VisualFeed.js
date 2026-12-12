import { createContext } from "react";

// Set by App: call with a project's image URL to feed it into the Hydra background, or null to go
// back to the running patch.
export const VisualFeed = createContext(() => {});
