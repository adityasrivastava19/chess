import { Router } from "express";
import { limit } from "../middleware/ratelimiter.js";
import {login, signup} from "../httpauth/auth.js";
const logInRoute=Router();
logInRoute.post("/login",limit,login);
export default logInRoute;