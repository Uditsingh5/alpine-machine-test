import {
    Hamburger,
    HamburgerIcon,
    LucideHamburger,
    LucideMenu,
    SearchCheck,
    SearchIcon,
} from "lucide-react";

import React from "react";

const Nav = () => {
    return (
        <div className="flex items-center gap-5">
            <div className="ham-burger p-8 bg-blue-50 border-md rounded-2xl h-5 aspect-square flex items-center justify-center">
                <LucideMenu />
            </div>
            <div className="logo font-bold text-4xl">UNITED DEALS</div>
            <div className="flash-sale">
                <img src="alpine-machine-test\src\assets\image 92.png" />

                <div className="searchBar bg-blue-100 h-10 rounded-md">
                    <input
                        type="text"
                        placeholder="Search essentials, groceries and more..."
                        className="w-full h-full px-4 ring-fuchsia-500"
                    />
                    <SearchIcon />
                </div>
            </div>
            <div className="my-deals">My Deals</div>
            <div className="sign-up">Sign Up/Sign In</div>
            <div className="cart">Cart</div>
        </div>
    );
};

export default Nav;
