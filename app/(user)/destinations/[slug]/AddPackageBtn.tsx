"use client";
import { addToCart } from '@/redux/Slice/cartSlices';
import { Destination } from '@/types/alltypes';
import { ShoppingCart } from 'lucide-react';
import { useDispatch } from 'react-redux';

const AddPackageBtn = ({ destination }: { destination :Destination }) => {
    const dispatch = useDispatch();
    return <>
        <button
            className="w-full bg-sky-600 hover:bg-sky-700 text-white py-4 rounded-2xl text-lg font-bold flex items-center justify-center gap-3 transition-all duration-300 shadow-lg cursor-pointer"
            onClick={() => dispatch(addToCart(destination))}
        >
            <ShoppingCart size={22} />
            Add to cart
        </button>

        <button className="w-full mt-4 border-2 border-sky-600 text-sky-600 hover:bg-sky-600 hover:text-white py-4 rounded-2xl text-lg font-bold transition-all duration-300 cursor-pointer">
            Book Now
        </button>
    </>
}

export default AddPackageBtn