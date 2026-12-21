import z, { email } from "zod";
export const userSchema=z.object({
    username:z.string().min(3,"min length 3").max(30,"more then allowed length"),
    email:z.email("Invalid email address"),
    password:z.string().min(5,"min 5 charter").regex(/[A-Z]/, "Must contain an uppercase letter")
        .regex(/[a-z]/, "Must contain a lowercase letter")
        .regex(/[0-9]/, "Must contain a number")
        .regex(/[^A-Za-z0-9]/, "Must contain a special character")
})
