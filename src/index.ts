

import express, { Request, Response } from "express";
import cors from "cors";

import { userRouter } from "./modules/users/user.routes";
import { cardRouter } from "./modules/cards/card.routes";

const cors_middleware = cors();
const app = express();
const PORT = 3000;

app.use(cors_middleware);

app.use("/api/v1/users", userRouter(express));
app.use("/api/v1/cards", cardRouter(express));

    
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});