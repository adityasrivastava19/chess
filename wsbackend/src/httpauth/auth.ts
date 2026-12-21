import type { Request, Response } from "express";
import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { userSchema } from "../zod.js";
import "dotenv/config"
const adapter=new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
});
const prisma=new PrismaClient({ adapter });
const JWT_SECRET = process.env.JWT_SECRET;
export const signup = async (req: Request, res: Response) => {
    try{
        const result =userSchema.safeParse(req.body);
        if(!result.success)
        {
            return res.status(400).json({error:result.error.issues});
        }
        const {username,email ,password} = result.data;
        const user = await prisma.users.findFirst({ where: { username } });
        const mail=await prisma.users.findFirst({where:{email}});
        if(user)
        {
            return res.status(409).json({message:"username allready exist"})
        }
        else if(mail)
        {
            return res.status(409).json({message:" This Email is linked with other account"});
        }
        const hasedpass =await bcrypt.hash(password,10)
        const usercr=await prisma.users.create({
            data:{
                username:username,
                email:email,
                password:hasedpass
            }
        })
        // returning the token 
        const token=jwt.sign({userid:usercr.id},JWT_SECRET ?? "default_secret",{expiresIn:"7d"});
        return res.status(200).json({message:"singed up ",token});

    }
    catch(err)
    { 
        return res.status(500).json({message:"sever is down "});
    }
}

export const login = async (req: Request, res: Response) => {
    try{
        const {username,password}=req.body;
        const usern=await prisma.users.findFirst({where:{username}});
        if(!usern)
        {
            return res.status(400).json({message:"user not find "});
        }
        const match=await bcrypt.compare(password,usern.password);
        if(!match)
        {
            return res.status(401).json({message:"invalid cradentails"});
        }
       const token = jwt.sign(
            { userid: usern.id },
            JWT_SECRET ?? "default_secret",
            { expiresIn: "7d" }
        );
        return res.status(200).json({message:"loged in", token});
    }
    catch(e)
    {
        return res.status(500).json({message:"server error "});
    }
}