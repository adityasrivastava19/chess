import {WebSocketServer, type RawData} from "ws";
import { Maneger } from "./Maneger.js";
import  express from "express";
import singUpRoute from "./httproutes/singup.js";
import logInRoute from "./httproutes/loging.js";
import { verifyToken } from "./util/verifytoken.js";
const app=express();
app.use(express.json());
app.use(singUpRoute);
app.use(logInRoute);
const server=app.listen(8080,()=>{
  console.log("http server is live");
})
// web socket server after verifying the token 

const wss=new WebSocketServer({server});
console.log("server is live");
const maneger=new Maneger();
wss.on("connection",(socket,req)=>{
  const params = new URLSearchParams(req.url?.split("?")[1]);
  const token = params.get("token");
  const user=token?verifyToken(token):null;
  if(!user)
  {
    socket.close(1008,"acess denied");
    return;
  }
  maneger.adduser(socket);
    socket.on("close",()=>maneger.removeuser(socket));
})


