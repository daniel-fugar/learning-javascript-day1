import { x } from "./myModule.js"

// Close over an imported live binding
export const getX = () => x;