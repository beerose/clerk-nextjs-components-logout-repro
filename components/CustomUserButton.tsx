"use client";

import { UserButton, useUser } from "@clerk/nextjs";
import { useEffect } from "react";

export const CustomUserButton = () => {
  const { isSignedIn, user, isLoaded } = useUser();

  useEffect(() => {
    if (!isLoaded) return;
    const extId = user?.externalId;
    if (isSignedIn && extId) {
    } else {
      // handle custom logic when user signs out
    }
  }, [isLoaded, isSignedIn, user?.externalId]);

  return (
    <UserButton>
      <UserButton.MenuItems>
        <UserButton.Action
          label="Open chat"
          labelIcon={"chat"}
          onClick={() => alert("init chat")}
        />
      </UserButton.MenuItems>
    </UserButton>
  );
};
