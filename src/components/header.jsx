export default function Header(){
    return(
        <header className="w-[80%] bg-accent h-[70px] text-white rounded-[50px] mt-[10px]">
            <div className="w-full h-full flex relative">
                 <img src="/logo-removebg-preview.png" className="w-auto h-full pl-[10px] pr-[10px] object-cover absolute" alt="Logo Image" />
                 <div className="h-full flex justify-center items-center w-full text-lg gap-[30px]">
                    <a href="/">Home</a>
                    <a href="/products">Product</a>
                    <a href="/about">About</a>
                    <a href="/contact">Contact</a>
                 </div>
            </div>
        </header>
    )
}