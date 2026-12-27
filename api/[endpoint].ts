import express from "express";
import { registerRoutes } from "../server/routes.js";

// Vercel forwards the original /api/<endpoint> URL. This entry only serves
// the API and never imports the development server or attempts to listen.
const app = express();
app.use(express.json());
registerRoutes(app);
export default app;
