import { Button } from "@/components/ui/button";
import {
  Card,
  //   CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { Field, FieldLabel } from "@/components/ui/field";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";

import { Textarea } from "@/components/ui/textarea";
import AlertManager from "@/utils/AlertManager";
import Api from "@/utils/Api";
import { useAuth } from "@/context/AuthContext";
import { set } from "zod";
const Profile = () => {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const addressRef = useRef(null);
  const [disabled, setDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { user, setUser } = useAuth();
  // let user = JSON.parse(localStorage.getItem("pos-user"));
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    address: "",
    role: "",
  });
  const handleChanges = (e) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
  };
  const editUser = async (userInfo) => {
    setLoading(true);

    try {
      const response = await Api.put(`/user/${user.userID}`, userInfo, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
        },
      });
      const { data, message, success } = response?.data;
      AlertManager(success, message);
      if (success) {
        setUser(data);
        localStorage.setItem("pos-user", JSON.stringify(data));
        setDisabled(true);
      }
    } catch (error) {
      AlertManager(false, error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (disabled) {
      // To refresh re-intialize user state
      setUserInfo({
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role,
      });
      // To refresh frontend ui inputs
      nameRef.current.value = user.name;
      emailRef.current.value = user.email;
      addressRef.current.value = user.address;
    }
  }, [disabled]);

  useEffect(() => {
    if (!user) navigate("/");
    else
      setUserInfo({
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role,
      });
  }, []);

  return (
    <div className="w-auto mx-auto flex flex-col gap-y-8 items-center justify-center px-4 md:p-10">
      <h1 className="text-lg md:text-xl lg:text-2xl font-bold">Profile</h1>
      <hr className="w-full border-slate-900" />
      <Card className="w-full md:max-w-2xl">
        <CardHeader>
          <CardTitle>Information account</CardTitle>
          <CardDescription>This is your information account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <Field>
            <FieldLabel htmlFor="name">User name</FieldLabel>
            <Input
              className="bg-slate-50"
              id="name"
              name="name"
              ref={nameRef}
              defaultValue={userInfo?.name}
              onChange={handleChanges}
              disabled={disabled}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              className="bg-slate-50"
              id="email"
              name="email"
              ref={emailRef}
              defaultValue={userInfo?.email}
              onChange={handleChanges}
              disabled={disabled}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="address">Address</FieldLabel>
            <Textarea
              className=" bg-slate-50"
              id="address"
              name="address"
              ref={addressRef}
              defaultValue={userInfo?.address}
              onChange={handleChanges}
              disabled={disabled}
            />
          </Field>
        </CardContent>
        <CardFooter className="flex items-center justify-between">
          <Button
            onClick={() => setDisabled(!disabled)}
            className={`w-28 ${
              !disabled ? "bg-slate-200 hover:bg-slate-300 text-slate-900" : ""
            }`}
          >
            {disabled ? "Edit" : "Cancel"}
          </Button>
          {!disabled && (
            <Button className="w-28" onClick={() => editUser(userInfo)}>
              {loading ? "Wait please..." : "Save"}
            </Button>
          )}
          {/* <button onChange={}></button> */}
        </CardFooter>
      </Card>
    </div>
  );
};

export default Profile;
