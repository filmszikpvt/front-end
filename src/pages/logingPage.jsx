import axios from "axios";
import { useState } from "react"
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function LoginPage(){
    const[email,setEmail] = useState("");
    const[pass,setPass] = useState("");
    const navigate = useNavigate();
    
    async function loging(){
        try{
            const response = await axios.post(import.meta.env.VITE_API_URL + "/api/users/login",{
            email :email,
            password : pass
        })
        localStorage.setItem("token",response.data.token)
        const user = response.data.user;
        if (user.message = "Login Successful"){
            toast.success("Loging SuccessFull user:- "+user.firstName)
        }

        if(user.role == "admin"){
            navigate("/admin")
        }else{
            navigate("/")
        }
        }catch(e){
            console.log("Loging Failed",e)
            toast.error("Please Check Your Credintional...!")
        }
    }
    
    return(
        <div className="w-full h-screen bg-[url('/log-bg.jpg')] bg-cover bg-center relative overflow-hidden">
            {/* Background overlay for better contrast */}
            
            <div className="absolute top-0 left-0 w-full h-full bg-black/30"></div>

            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-orange-200/30 to-yellow-200/30 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-amber-200/20 to-orange-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-yellow-200/10 to-orange-200/10 rounded-full blur-3xl animate-pulse delay-500"></div>
            </div>

            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-orange-300/40 rounded-full animate-bounce delay-300"></div>
                <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-amber-400/50 rounded-full animate-bounce delay-700"></div>
                <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-yellow-300/40 rounded-full animate-bounce delay-1000"></div>
                <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-orange-400/30 rounded-full animate-bounce delay-500"></div>
            </div>
            
            <div className="w-full h-full flex relative z-10 backdrop-blur-sm">
                {/* Left side - Enhanced Brand section */}
                <div className="w-1/2 flex flex-col justify-center items-center px-16 relative">
                    {/* Decorative glass morphism background */}
                    <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                    
                    <div className="text-center space-y-8 relative z-10">
                        {/* Enhanced Logo with glow effect */}
                        <div className="mb-12 relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-orange-400/20 to-amber-400/20 rounded-full blur-2xl scale-150 animate-pulse"></div>
                            <div className="relative bg-white/20 backdrop-blur-md rounded-full p-8 shadow-2xl border border-white/30">
                                <img 
                                    src="/logo.png" 
                                    alt="CBC Logo" 
                                    className="w-24 h-24 mx-auto drop-shadow-2xl filter brightness-0 invert"
                                />
                            </div>
                        </div>
                        
                        {/* Enhanced Brand text with gradient */}
                        <div className="space-y-6">
                            <h1 className="text-5xl font-bold text-accent drop-shadow-2xl tracking-tight leading-tight">
                                Crystal Beauty Clear
                            </h1>
                            <div className="space-y-2">
                                <p className="text-xl text-accent font-light max-w-lg mx-auto leading-relaxed">
                                    Discover your natural radiance with premium cosmetic solutions
                                </p>
                                <p className="text-sm text-primary font-medium tracking-wide uppercase">
                                    Where Beauty Meets Perfection
                                </p>
                            </div>
                        </div>
                        
                        {/* Enhanced decorative elements */}
                        <div className="flex items-center justify-center space-x-6 mt-12">
                            <div className="w-16 h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent"></div>
                            <div className="relative">
                                <div className="w-4 h-4 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full"></div>
                                <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full blur-sm opacity-50 animate-pulse"></div>
                            </div>
                            <div className="w-16 h-px bg-gradient-to-l from-transparent via-orange-400 to-transparent"></div>
                        </div>

                        {/* Beauty icons */}
                        <div className="flex justify-center space-x-8 mt-12 opacity-30">
                            <div className="w-8 h-8 border-2 border-orange-400 rounded-full flex items-center justify-center">
                                <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
                            </div>
                            <div className="w-6 h-6 border-2 border-amber-400 rotate-45 flex items-center justify-center">
                                <div className="w-2 h-2 bg-amber-400"></div>
                            </div>
                            <div className="w-8 h-8 border-2 border-yellow-400 rounded-full flex items-center justify-center">
                                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Right side - Enhanced Login form */}
                <div className="w-1/2 flex justify-center items-center px-16 relative">
                    {/* Decorative background pattern */}
                    <div className="absolute inset-0 opacity-5">
                        <div className="absolute top-20 right-20 w-32 h-32 border border-orange-300 rounded-full"></div>
                        <div className="absolute bottom-32 right-40 w-20 h-20 border border-amber-300 rounded-full"></div>
                        <div className="absolute top-40 right-60 w-16 h-16 border border-yellow-300 rotate-45"></div>
                    </div>

                    <div className="w-full max-w-md relative">
                        {/* Enhanced Login card with glassmorphism */}
                        <div className="bg-primary/80 backdrop-blur-2xl shadow-2xl rounded-3xl p-12 border border-white/50 relative overflow-hidden">
                            {/* Card glow effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-orange-100/20 via-transparent to-amber-100/20 rounded-3xl"></div>
                            
                            <div className="relative z-10">
                                <div className="text-center mb-10">
                                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl mb-6 shadow-lg" style={{backgroundColor: '#fa812f'}}>
                                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center" style={{backgroundColor: '#fef3e2'}}>
                                            <div className="w-4 h-4 rounded-full" style={{backgroundColor: '#fa812f'}}></div>
                                        </div>
                                    </div>
                                    <h2 className="text-3xl font-bold text-secondary mb-3" style={{color: '#393e46'}}>
                                        Welcome Back
                                    </h2>
                                    <p className="text-secondary/70 font-medium" style={{color: '#393e46aa'}}>Sign in to your beauty account</p>
                                </div>
                                
                                <form className="space-y-6">
                                    {/* Enhanced Email input */}
                                    <div className="space-y-3">
                                        <label className="block text-sm font-semibold ml-2" style={{color: '#393e46'}}>
                                            Email Address
                                        </label>
                                        <div className="relative group">
                                            <div className="absolute inset-0 bg-gradient-to-r from-orange-400/20 to-amber-400/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                            <input 
                                                type="email"
                                                onChange={(e)=>{setEmail(e.target.value)}} 
                                                className="relative w-full h-14 bg-white/90 border-2 border-gray-200 rounded-2xl px-6 text-secondary placeholder-secondary/50 focus:outline-none focus:ring-0 transition-all duration-300 hover:shadow-lg"
                                                style={{
                                                    color: '#393e46',
                                                    borderColor: '#e5e7eb'
                                                }}
                                                onFocus={(e) => e.target.style.borderColor = '#fa812f'}
                                                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                                                placeholder="Enter your email"
                                            />
                                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 opacity-30">
                                                <svg className="w-5 h-5" style={{color: '#393e46'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"></path>
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Enhanced Password input */}
                                    <div className="space-y-3">
                                        <label className="block text-sm font-semibold ml-2" style={{color: '#393e46'}}>
                                            Password
                                        </label>
                                        <div className="relative group">
                                            <div className="absolute inset-0 bg-gradient-to-r from-orange-400/20 to-amber-400/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                            <input 
                                                type="password"
                                                onChange={(e)=>{setPass(e.target.value)}} 
                                                className="relative w-full h-14 bg-white/90 border-2 border-gray-200 rounded-2xl px-6 text-secondary placeholder-secondary/50 focus:outline-none focus:ring-0 transition-all duration-300 hover:shadow-lg"
                                                style={{
                                                    color: '#393e46',
                                                    borderColor: '#e5e7eb'
                                                }}
                                                onFocus={(e) => e.target.style.borderColor = '#fa812f'}
                                                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                                                placeholder="Enter your password"
                                            />
                                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 opacity-30">
                                                <svg className="w-5 h-5" style={{color: '#393e46'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Enhanced Forgot password link */}
                                    <div className="text-right">
                                        <a href="#" className="text-sm font-semibold hover:opacity-80 transition-all duration-200" style={{color: '#fa812f'}}>
                                            Forgot your password?
                                        </a>
                                    </div>
                                    
                                    {/* Enhanced Login button */}
                                    <button  
                                        type="button"
                                        onClick={loging} 
                                        className="relative w-full h-14 text-white font-semibold rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 overflow-hidden group"
                                        style={{backgroundColor: '#fa812f'}}
                                        onMouseEnter={(e) => e.target.style.backgroundColor = '#e8721a'}
                                        onMouseLeave={(e) => e.target.style.backgroundColor = '#fa812f'}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        <span className="relative flex items-center justify-center space-x-2">
                                            <span>Sign In</span>
                                            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                                            </svg>
                                        </span>
                                    </button>
                                    
                                    {/* Enhanced Sign up link */}
                                    <div className="text-center pt-8 border-t border-gray-200">
                                        <p className="text-secondary/70" style={{color: '#393e46aa'}}>
                                            Don't have an account? 
                                            <a href="#" className="font-semibold ml-1 hover:opacity-80 transition-all duration-200" style={{color: '#fa812f'}}>
                                                Sign up
                                            </a>
                                        </p>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Additional decorative elements */}
                        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-orange-200/30 to-amber-200/30 rounded-full blur-2xl animate-pulse delay-1000"></div>
                        <div className="absolute -top-4 -left-4 w-32 h-32 bg-gradient-to-br from-yellow-200/20 to-orange-200/20 rounded-full blur-2xl animate-pulse delay-500"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}