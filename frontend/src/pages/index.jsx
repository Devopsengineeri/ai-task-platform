import { useEffect } from "react";
import { useRouter } from "react-router-dom";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    router.replace(token ? "/dashboard" : "/login");
  }, []);

  return null; // redirects immediately
}
