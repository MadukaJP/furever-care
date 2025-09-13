import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { Heart, User } from "lucide-react";

const Header = () => {
  const { user, showSidebar, setShowSidebar } = useApp();

  return (
    <header className="bg-background shadow-sm z-50 border-b-gray-200 border-b fixed w-full">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img src="/logo.png" alt="Logo" className="size-10" />
            <h1 className="text-2xl font-bold ">
              FurEver Care
            </h1>
          </div>

          {user && (
            <>
              <div className="max-lg:hidden flex items-center space-x-4 text-sm">
                <div className="flex size-7 justify-center items-center rounded-full bg-foreground">
                  <User className="size-5 stroke-text-inverse" />
                </div>
                <span className="font-medium ">
                  {" "}
                  {user?.userType === "veterinarian" && "Dr."} {user.firstName}
                </span>

              </div>

              <div
                onClick={() => setShowSidebar((prev) => !prev)}
                className="lg:hidden flex items-center space-x-4 text-sm "
              >
                <div className="flex size-7 justify-center items-center rounded-full bg-sage-400">
                  <User className="size-5 stroke-white" />
                </div>

                <span className="font-medium">
                  {" "}
                  {user?.userType === "veterinarian" && "Dr."} {user.firstName}
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
