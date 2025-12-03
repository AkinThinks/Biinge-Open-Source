import routes from "@/constants/routes";
import { loadAuthToken } from "@/services/auth";
import { IAuthToken } from "@/services/auth/types";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function withAlreadyAuth(Component: any) {
  return function WithAlreadyAuth(props: any) {
    const router = useRouter();
    const accessToken = loadAuthToken();

    const [access, setAccess] = useState<IAuthToken | null>(null);
    useEffect(() => {
      setAccess(accessToken);
      console.log(accessToken);
    }, [accessToken]);

    if (access?.access) {
      router.push(routes.dashboard);
      return <p>You are already logged in.</p>;
    } else {
      return <Component {...props} />;
    }
  };
}
