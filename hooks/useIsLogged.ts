import { useState, useEffect } from "react";
import AuthClient from "../http/AuthService";

const useIsLogged = () => {
  const [isLogged, setIsLogged] = useState(false);

  useEffect(() => {
    let active = true;
    const check = async () => {
      try {
        const authClient = new AuthClient("/core/signin/");
        const response = await authClient.checkLogin();
        const data = response.data;
        if (active) {
          setIsLogged(data?.["detail"] === "Authenticated");
        }
      } catch {
        if (active) setIsLogged(false);
      }
    };
    check();
    return () => {
      active = false;
    };
  }, []);
  return { isLogged };
};
export default useIsLogged;
