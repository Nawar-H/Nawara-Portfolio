import { Route, Routes } from "react-router-dom"
import MainPage from "./Pages/MainPage"
import { createContext, useState } from "react"
import NavBar from "./Components/NavBar/NavBar"
import Footer from "./Components/Footer/Footer"
import { FaFacebookF } from "react-icons/fa";
import { IoLogoTwitter } from "react-icons/io";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { IoMdMoon } from "react-icons/io";
import { AiOutlineBars } from "react-icons/ai";
import { IoClose } from "react-icons/io5";
import ProjectPage from "./Pages/ProjectPage"

export const ThemeContext =createContext()

function App() {
    const [theme ,setTheme] =useState( localStorage.getItem("theme"))
    const toggelTheme = ()=>{
        const newTheme = theme === "light" ? "dark" : "light"
        setTheme(newTheme)
        localStorage.setItem("theme" , newTheme)
    }
    

    const media=[
        {
            icon:<FaFacebookF size={15} />,
            link:"https://www.facebook.com/share/17yGwpwFRE/"
        },
        {
            icon:<IoLogoTwitter size={15} />,
            link:"https://x.com/nawar_h38848"
        },
        {
            icon:<FaLinkedinIn size={15} />,
            link:"https://www.linkedin.com/in/nawar-houssein-692b4b363?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
        },
        {
            icon:<FaInstagram size={15} />
        },
    ]
    const links =[
            {
                content:"Home",
                id : "home"
            },
            {
                content:"About me",
                id : "aboutme"
            },
            {
                content:"Education",
                id : "education"
            },
            {
                content:"Projects",
                id : "projects"
            },
            {
                content:"Contact",
                id : "contact"
            }
        ]

    return (
        <>
        
        <ThemeContext.Provider value={{theme , toggelTheme }}>
        <div className={`font-sans ${theme ==="dark" ?"dark" :""}`}>
<NavBar logo="Nawara" links={links}  iconMood={<IoMdMoon size={30} />} barsIcon={<AiOutlineBars size={30} />} closeIcon={<IoClose size={30} />}  />
            <Routes>
            <Route path="/" element={<MainPage />}/>
            <Route path="/projectpage/:id" element={<ProjectPage />}/>
            </Routes>
            <Footer  rights="@ 2026. All Rights Reserved" developer="Develpoment by Nawar" media={media} />
        </div>
        </ThemeContext.Provider>
        </> 
    )
}

export default App
