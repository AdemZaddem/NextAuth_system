import { Button } from "@/components/ui/button";
import Link from "next/link";
import LoginForm from "./login-form";

const Page = () => {
  return (
    <div>
      <Button size={'xs'}><Link href={"/"}>Go back</Link></Button>
      <h1>Login</h1>
      <LoginForm/>
    </div>
  );
};
export default Page;
