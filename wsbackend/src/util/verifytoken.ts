import jwt from "jsonwebtoken";
export type TokenPayload = Record<string, unknown>;
export  function verifyToken(token: string): TokenPayload | null {
    try {
        const secret = process.env.JWT_SECRET;
        if (!secret) return null;
        return jwt.verify(token, secret) as TokenPayload;
    } catch {
        return null;
    }
}