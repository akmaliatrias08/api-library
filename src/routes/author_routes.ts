// src/routes/author_route.ts
import { Router } from "express";
import { AuthorController } from "../controllers/author_controller";

const AuthorRoutes = Router();

AuthorRoutes.post('/create', AuthorController.createAuthor);
AuthorRoutes.get('/get-all', AuthorController.getAllAuthor)

export default AuthorRoutes;