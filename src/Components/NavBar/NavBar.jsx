import {  useContext, useEffect, useState } from "react"
import { GrSun } from "react-icons/gr"
import { IoMoon } from "react-icons/io5";
import {ThemeContext} from "../../App"
import {Link} from "react-scroll"


const NavBar = ({logo,links,iconMood ,barsIcon ,closeIcon}) => {
    const {theme , toggelTheme} = useContext(ThemeContext)

    const[showMenue ,setShowMenue]=useState(false)
        const [scrollPosition, setScrollPosition] = useState(0);
            
        useEffect(() => {
        const handleScroll = () => {
        const currentScroll = window.scrollY;
        if (currentScroll > scrollPosition) {
            setScrollPosition(currentScroll);
        }
    };

    window.addEventListener("scroll", handleScroll);
    }, [scrollPosition]);
    
    
    
    return (
        
    <>
        <nav className=" fixed top-0  flex justify-between items-center w-full  lg:px-[70px] px-[20px] pt-[40px]  pb-[54px]
        cursor-pointer dark:bg-gray-800 dark:text-[#FFFFFF] ">
            <h1 className="text-2xl font-semibold">{logo}</h1>
            <div className="lg:flex gap-[24px]   hidden">
               {links?.map((link , index)=>{
                    return(
                        <ul key={index}>
                            <li className="text-base font-medium">
                                <Link
                                    to={link.id}
                                    smooth={true}
                                    duration={500}
                                    spy={true}
                                    offset={-200}
                                    activeClass="active-link"
                                >
                                    {link.content}
                                </Link>

              
                                   
                                 
                            </li>
                        </ul>
                    )
                })}
                    
                
            </div>
            <button onClick={()=>toggelTheme()} className=" hidden lg:block cursor-pointer"> 
                {theme== "dark" ? <GrSun size={30} className=" dark:text-white"/> : <IoMoon size={30}/>}
            </button>
            <button className="block lg:hidden cursor-pointer" onClick={()=>{setShowMenue(!showMenue)}}> {showMenue ? closeIcon : barsIcon}</button>
        </nav>
        <div className={`flex justify-between z-10 fixed top-[90px] dark:bg-gray-800 dark:text-[#FFFFFF] ${showMenue? "translate-x-0"  :"-translate-x-full"} duration-500 w-full px-[40px] py-6 bg-blue-50 ]`}>
            <div  className=" flex flex-col gap-y-[24px] dark:bg-gray-800 dark:text-[#FFFFFF">
                {links?.map((link , index)=>{
                    return(
                        <ul key={index}>
                            <li className="text-base font-medium">
                                <a  href={link.id} 
                                 >
                                    {link.content}
                                </a>
                            </li>
                        </ul>
                    )
                })}
            </div>
            <div>
                <button onClick={()=>toggelTheme()} className=" block lg:hidden cursor-pointer"> 
                    {theme== "dark" ? <GrSun size={30} className=" dark:text-white"/> : <IoMoon size={30}/>}
                </button>
            </div>
        </div>
    </>
    )
}

export default NavBar

