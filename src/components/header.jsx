import React, { useState } from "react";
import { RxCaretDown } from "react-icons/rx";
import { IoMdSearch } from "react-icons/io";
import { CiDiscount1 } from "react-icons/ci";
import { Link } from "react-router-dom";
import { IoIosHelpBuoy } from "react-icons/io";
import { GoSignIn } from "react-icons/go";
import { FaShoppingCart } from "react-icons/fa";




export default function Header() {
    const [Toggle, setToggle] = useState(false);
    const [location, setLocation] = useState("Sikandrabad");

    const showSideMenu = () => {
        console.log("hii");
        setToggle(true);
    }
    const hideSideMenu = () => {
        setToggle(false);
    }
    const links = [
        {
            icon: <IoMdSearch />,
            name: "search"
        },
        {
            icon: <CiDiscount1 />,
            name: "Offers",
            sup:"New"
        },
        {
            icon:<IoIosHelpBuoy/>,
            name:"Help"
        },
        {
            icon:<GoSignIn/>,
            name:"SignIn"
        },
        {
            icon:<FaShoppingCart/>,
            name:"Cart",
            sup:"(2)"
        }
    ]

    return (
        <>
            <div
                className="black-overlay w-full h-full fixed duration-500" onClick={hideSideMenu} style={{
                    opacity: Toggle ? 1 : 0,
                    visibility: Toggle ? "visible" : "hidden",
                    zIndex:9999999
                }}>
                <div onClick={(e) => {
                    e.stopPropagation();
                }} className="w-[500px] bg-white h-full absolute duration-[400ms]"
                    style={{
                        left: Toggle ? '0%' : '-100%'
                    }}
                >
                    <div className="p-6">
  <h2 className="text-2xl font-bold mb-4">Enter your location</h2>

  <input
    type="text"
    value={location}
    onChange={(e) => setLocation(e.target.value)}
    placeholder="Search for area..."
    className="w-full border p-3 rounded-lg outline-none focus:border-[#fc8019]"
     
  />

  <button
    onClick={hideSideMenu}
    className="mt-4 bg-[#fc8019] text-white px-5 py-2 rounded-lg"
  >
    Save Location
  </button>
  
</div>
                </div>
            </div>

            <header className="p-[15px] shadow-xl text-[#686b78] sticky top-0 bg-white z-[9999]">
                <div className="max-w-[1200px] flex items-center">
                    <div className="w-[100px]">
                        <img
                            src="/images/foodlogo2.jpg"
                            className="w-full"
                            alt="Swiggy Logo"
                        />
                    </div>

                    <div>
                    <span className="font-bold">
                            Uttar Pradesh
                            </span>{" "}
                            {location}, Bulandshaher, India
                        <RxCaretDown
                            onClick={showSideMenu}
                            fontSize={25}
                            className="inline text-[0.9rem] text-[#fc8019] cursor-pointer" />
                    </div>
                    <nav className=" hidden md:flex list-none gap-10  ml-auto text-[18px] font-semibold ">
                        {
                            links.map((link, index) => {
                                return (
                                    <li key={index} className=" cursor-pointer flex items-center hover:text-[#fc8019] gap-2">
                                        {link.icon} {link.name}<sup>{link.sup}</sup>
                                    </li>
                                );
                            })
                        }

                    </nav>
                </div>
            </header>
        </>
    );
}
