import { Router } from "express";
import { limit } from "../middleware/ratelimiter.js";
import {signup} from "../httpauth/auth.js";
const singUpRoute=Router();
singUpRoute.post("/",limit,signup);
export default singUpRoute;