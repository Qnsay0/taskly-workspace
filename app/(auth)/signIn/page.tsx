import { signInAction } from "@/app/actions/auth";
import Form from "@/components/Form";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const Page = async () => {
  return <Form mode="signIn" onAction={signInAction} />;
};

export default Page;
