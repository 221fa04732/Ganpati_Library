'use client'

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/toast"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useState } from "react";

export default function Login(){

  const [userName, setUserName] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [loader, setLoader] = useState<boolean>(false)

  const router = useRouter();

  const login = async()=>{
    if(userName==='' || userName === null || password === '' || password === null || userName === undefined || password === undefined){
      toast.add({
        type: "warning",
        description: "Invalid Credentials",
      });
      return;
    }
    setLoader(true);
    try{
      const res = await axios.post('/api/login',{userName : userName, password : password});
      setUserName('');
      setPassword('');
      toast.add({
        type: "success",
        description: "Login Successful",
      });
      router.push('/dashboard');
    }
    catch(err){
      toast.add({
        type: "error",
        description: "Server Error",
      });
    }
    finally{
      setLoader(false);
    }
  }

  return (<div className="h-lvh flex justify-center items-center">
    <Card className="w-full max-w-xl">
      <CardHeader className="p-6">Login</CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2 p-4">
              <Label htmlFor="email">Username</Label>
              <Input
                id="email"
                type="text"
                required
                value={userName}
                onChange={(e)=>{
                  setUserName(e.target.value)
                }}
              />
            </div>
            <div className="grid gap-2 px-4 pb-4">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
              </div>
              <Input 
                id="password" 
                type="password" 
                required 
                value={password}
                onChange={(e)=>{
                  setPassword(e.target.value)
                }}
              />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button onClick={login} className="w-full m-4" disabled={loader}>
          {loader ? "Please wait..." : "Login"}
        </Button>
      </CardFooter>
    </Card>
  </div>)
}