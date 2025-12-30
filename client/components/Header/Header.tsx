"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "@/hooks/useRouter";
import axios from "axios";
import TopNavigation from "./TopNavigation";
import MainHeader from "./MainHeader";

const Header = () => {
  const [userName, setUserName] = useState("Account");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [logOut, setLogOut] = useState("");
  const [profile, setProfile] = useState("");
  const [deposit, setDeposit] = useState("Deposit");
  const router = useRouter();

  const handleLogout = useCallback(() => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("token");
      window.localStorage.removeItem("userId");
      window.localStorage.removeItem("privateKey");
      window.localStorage.removeItem("publicKey");
      document.cookie =
        "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      setIsLoggedIn(false);
      setUserName("Account");
      window.localStorage.removeItem("fullName");
      router.push("/home");
    }
  }, [router]);

  const fetchUserData = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL_USER}/users/me`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (response.data && response.data.data) {
          const userData = response.data.data;
          const fullName = `${userData.firstName} ${userData.lastName}`;
          setLogOut("Log Out");
          setProfile("My Account");
          setUserName(fullName);
          localStorage.setItem("userId", userData.id);

          setIsLoggedIn(true);
        } else {
          handleLogout();
        }
      } catch (error) {
        handleLogout();
      }
    }
  }, [handleLogout]);

  useEffect(() => {
    fetchUserData();

    // Listen for the 'userLogin' event from LoginPage
    const handleUserLogin = () => {
      fetchUserData();
    };

    window.addEventListener("userLogin", handleUserLogin);

    return () => {
      window.removeEventListener("userLogin", handleUserLogin);
    };
  }, [fetchUserData]);

  return (
    <MainHeader
      userName={userName}
      isLoggedIn={isLoggedIn}
      onLogout={handleLogout}
      logOut={logOut}
      profile={profile}
      deposit={deposit}
    />
  );
};

export default Header;
