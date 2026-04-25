// "use client"
// import Image from "next/image"
// import Link from "next/link"
// import { useState } from "react"
// import {useRouter} from "next/router"

// const NavIcons = () => {
//     const [isProfileOpen, setIsProfileOpen] = useState(false)
//     const [isCartOpen, setIsCartOpen] = useState(false)

//     const router = useRouter();

//     const isLoggedIn = false

//     const handleProfile = () => {
//         if (!isLoggedIn) {
//             router.push("/login");
            
//         }
//         setIsProfileOpen((prev) => !prev);
//     };

//     return (
//         <div className="flex items-center gap-4 xl:gap-6 relative">
//             <Image src="/Nav_Icons/profile.svg" alt="profileImage" width={22} height={22} className="cursor-pointer"
//             onClick={handleProfile}
//             />
//             {isProfileOpen && <div className="absolute p-4 rounded-md top-12 left-0 text-sm shadow-[0_3px_10px_rgb(0,0,0,0.2)]">
//                 <Link href="/">Profile</Link>
//                 <div className="mt-2 cursor-pointer">Logout</div>
//             </div>}
//             <Image src="/Nav_Icons/notification.svg" alt="NotificationImage" width={ 22} height={22} className="cursor-pointer"/>
//             <Image src="/Nav_Icons/cart.svg" alt="CartImage" width={ 22} height={22} className="cursor-pointer" />
            
//         </div>
//     )
// }
// export default NavIcons
// ------------------------------------------------------------
"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import CartModel from "./CartModel"
import { useAuth } from "@/context/AuthContext"

const NavIcons = () => {
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const router = useRouter();
    const { user, logout } = useAuth();

    const handleProfile = () => {
        if (!user) {
            router.push("/login")
            return
        }
        setIsProfileOpen((prev) => !prev);
    }

    const handleLogout = async () => {
        await logout();
        setIsProfileOpen(false);
        router.push("/");
    };

    return (
        <div className="flex items-center gap-4 xl:gap-6 relative">
            <Image 
                src="/Nav_Icons/profile.svg" 
                alt="profileImage" 
                width={22} 
                height={22} 
                className="cursor-pointer"
                onClick={handleProfile}
            />
            {isProfileOpen && (
                <div className="absolute z-20 p-4 rounded-md top-12 left-0 text-sm bg-white shadow-xl min-w-[120px]">
                    <Link href="/profile" className="block hover:text-pink-600 transition-colors">Profile</Link>
                    <div 
                        className="mt-2 cursor-pointer hover:text-pink-600 transition-colors" 
                        onClick={handleLogout}
                    >
                        Logout
                    </div>
                </div>
            )}
            <Image 
                src="/Nav_Icons/notification.svg" 
                alt="NotificationImage" 
                width={24} 
                height={24} 
                className="cursor-pointer" 
            />
            <div className="relative cursor-pointer">
                
            <Image 
                src="/Nav_Icons/cart.svg" 
                alt="CartImage" 
                width={24} 
                height={24} 
                className="cursor-pointer" 
                onClick={() => setIsCartOpen((prev) => !prev)}
                />
                <div className="absolute text-white text-xs -top-2 -right-2 w-5 h-5 bg-[#F35C7A] flex items-center justify-center rounded-full">2</div>
            </div>
            {isCartOpen && <CartModel/>}
        </div>
    )
}

export default NavIcons
// -----------------------------------------