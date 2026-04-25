"use client";
import Image from "next/image";
const CartModel = () => {
    const cartItems = true
    return (
        <div className="w-150 absolute p-4 rounded-md shadow-[0_3px_10px_rgb(0,0,0,0.2] bg-white top-12 right-0 flex flex-col">
            {!cartItems ? (
                <div className="">cart is empty</div>
            ) : (
                    <>
                        <h2 className="font-medium text-2xl text-center p-4">Shopping cart</h2>
                    {/* list */}
                    <div className="flex flex-col gap-8">
                        {/* ITEM */}
                        <div className="flex gap-4">
                            <Image src="https://images.pexels.com/photos/17703498/pexels-photo-17703498/free-photo-of-stream-under-rocks.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load" alt="image" width={72} height={96} className="object-cover rounded-md" />
                            <div className="flex flex-col justify-between w-full">
                            {/* top */}
                                <div className="">
                                {/* title */}
                                    <div className="flex items-center justify-between gap-8">
                                        <h3 className="font-semibold">product name</h3>
                                        <div className="p-1 bg-gray-50 rounded-sm">$49</div>
                                    </div>
                                    {/* desc */}
                                    <div className="text-sm text-gray-500">
                                        availavble
                                    </div>
                                </div>
                                {/* bottom */}
                                <div className="flex justify-between text-sm">
                                    <span className="text-grey-500">qty 2</span>
                                    <span className="text-blue-500">remove</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <Image src="https://images.pexels.com/photos/17703498/pexels-photo-17703498/free-photo-of-stream-under-rocks.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load" alt="image" width={72} height={96} className="object-cover rounded-md" />
                            <div className="flex flex-col justify-between w-full">
                            {/* top */}
                                <div className="">
                                {/* title */}
                                    <div className="flex items-center justify-between gap-8">
                                        <h3 className="font-semibold">product name</h3>
                                        <div className="p-1 bg-gray-50 rounded-sm">$49</div>
                                    </div>
                                    {/* desc */}
                                    <div className="text-sm text-gray-500">
                                        availavble
                                    </div>
                                </div>
                                {/* bottom */}
                                <div className="flex justify-between text-sm">
                                    <span className="text-grey-500">qty 2</span>
                                    <span className="text-blue-500">remove</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/*  Bottom */}
                    <div className="">
                            <div className="flex items-center justify-between font-semibold">
                                <span className="">Subtotal</span>
                                <span className="">$49</span>
                            </div>
                            <p className="text-gray-500 text-sm mt-2 mb-4">
                                Shiping and tax calculated at checkout
                            </p>
                            <div className="flex justify-between text-sm">
                                <button className="rounded-md py-3 px-4 ring-1 ring-gray-300">View Cart</button>
                                <button className="rounded-md py-3 px-4 bg-black text-white ">Checkout</button>
                            </div>
                    </div>
               </>     
            )}
        
        </div>
    )
}
export default CartModel