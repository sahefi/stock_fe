"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Provider, useDispatch } from "react-redux";
import { store } from "../redux/store";
import { setIsAuthenticated, setIsLogin } from "../redux/slices/authenticateSlice";
import { useAppSelector } from "../redux/hook";
import PageLoading from "./page/page-loading";
import { setMyProfile } from "../redux/slices/myProfileSlice";
import { fetchInitialData } from "../service/fetchInitialData";


function InnerLayout({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const isAuthenticated = useAppSelector((state) => state.authenticate.isAuthenticated);
  const isLogin = useAppSelector((state) => state.authenticate.isLogin);
  const [checkingAuth, setCheckingAuth] = useState(false);
  useEffect(() => {
    if (!isAuthenticated && !isLogin) {
      const checkAuth = async () => {

        try {
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/auth/me`, {
            method: "GET",
            credentials: "include",
          });
          const data = await res.json();
          if (res.ok) {
            dispatch(setMyProfile(data.data));
            await fetchInitialData(dispatch);
            dispatch(setIsAuthenticated(true));
            if (pathname !== "/app") {
              router.replace("/app");
            }
          } else {
            dispatch(setIsLogin(true));
            router.replace("/login");
          }
        } catch (error) {
          console.error("Auth check failed:", error);
           dispatch(setIsLogin(true));
          router.replace("/login");
        } finally {
          setTimeout(() => {
            setCheckingAuth(false);
          }, 4000);
        }
      };

      checkAuth();
    }
  }, [isAuthenticated, dispatch, router, pathname]);


  if (checkingAuth) return <PageLoading />;
  return <>{children}</>;
}

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <InnerLayout>{children}</InnerLayout>
    </Provider>
  );
}
