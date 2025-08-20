import { Link } from "react-router-dom"
export default function Header(){
    return(
        <header className="w-[80%] bg-accent h-[70px] text-white rounded-[50px] mt-[10px]">
            <div className="w-full h-full flex relative">
                 <img src="/logo.png" className="w-auto h-full pl-[10px] pr-[10px] object-cover absolute" alt="Logo Image" />
                 <div className="h-full flex justify-center items-center w-full text-lg gap-[30px]">
                    <Link to="/">Home</Link>
                    <Link to="/products">Product</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                 </div>
            </div>
        </header>
    )
}