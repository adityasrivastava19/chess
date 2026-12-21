import { rateLimit } from "express-rate-limit";
export const limit=rateLimit({
    windowMs:15*60*1000,
    limit:10,
      message: {
        message: "Too many login attempts. Try again after 15 minutes."
    },
    standardHeaders: "draft-8",
    legacyHeaders: false,
})