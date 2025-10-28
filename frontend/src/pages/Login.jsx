import React, { useContext, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router";
import Api from "@/utils/Api";

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    // setError(null);
    setLoading(true);
    try {
      const response = await Api.post("/auth/login", {
        email: email,
        password: password,
      });
      const { data, message, success } = response?.data;
      if (success) {
        await login(data.user, data.token);
        data.user.role === "admin"
          ? navigate("/admin-dashboard")
          : navigate("/user-dashboard");
        toast.success("Login successful", {
          style: {
            background: "#f0fdf4",
            color: "#0d542b",
          },
        });
      } else {
        toast.error(message, {
          style: {
            background: "#fef2f2",
            color: "#7f1d1d",
          },
        });
      }
    } catch (error) {
      toast.error(error.response?.data?.message, {
        style: {
          background: "#fef2f2",
          color: "#7f1d1d",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" flex items-center justify-center h-screen bg-slate-100">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            <div className="fle-col">
              <p>Enter your email below to login to your account</p>
            </div>
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            {loading ? (
              <Button disabled className="w-full">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
                {"wait please ..."}
              </Button>
            ) : (
              <Button type="submit" className="w-full">
                Login
              </Button>
            )}
            <Button variant="link">Sign Up</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default Login;
