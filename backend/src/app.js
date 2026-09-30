import 'dotenv/config';
import express from "express"
import authRoutes from './modules/auth/auth.routes.js';
import userRoutes from "./modules/users/user.routes.js"
import elderRoutes from "./modules/elders/elder.routes.js"
import familyRoutes from "./modules/families/family.routes.js"
import familyMemberRoutes from './modules/familyMember/familyMember.routes.js';

const app = express();

// Middleware to parse incoming JSON bodies
app.use(express.json());

// Base Home Route
app.get("/", (req, res) => {
  res.send("Elder Care Backend is running!");
});

// Feature Routes
app.use("/api/auth", authRoutes);
app.use("/api/elders", elderRoutes);
app.use("/api/families", familyRoutes);
app.use("/api/family-members", familyMemberRoutes);
app.use("/api/users", userRoutes);
export default app  