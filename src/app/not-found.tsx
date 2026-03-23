"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const notFound = () => {
  const router = useRouter();
  useEffect(() => {
    router.push("/");
  }, []);
  return null;
};

export default notFound;
