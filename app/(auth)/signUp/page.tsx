import { signUpAction } from "@/app/actions/auth";
import Form from "@/components/Form";

const Page = () => {
  return <Form mode="signUp" onAction={signUpAction} />;
};

export default Page;
