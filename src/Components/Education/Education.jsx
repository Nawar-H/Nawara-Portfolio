import { useEffect, useState } from "react";
import ExperienceCard from "../ExperienceCard/ExperienceCard"
import { FaArrowUp } from "react-icons/fa6";
import {Element} from "react-scroll"

const Education = ({description , title}) => {
    
    const [showArrow, setShowArrow] = useState(false);

    useEffect(() => {
    const handleScroll = () => {
        if (window.scrollY > document.body.scrollHeight / 4) {
            setShowArrow(true);
        } else {
            setShowArrow(false);
        }
    };

    window.addEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };
    const items =[
        {
            title :"informatics Engineer ",
            content :"Specialized in the design, development, and maintenance of software systems, computer networks, and artificial intelligence. "
        },
        {
            title :"Frontend Developer",
            content : "Passionate about building responsive and user-friendly interfaces using HTML, CSS, JavaScript, bootstrap , tailwind.css  and React."  
        },
    ]
    return (
        <Element name="education" className="lg:px-[70px] px-[20px] lg:pb-[79px] pb-[50px] relative    ">
            <div className="text-center ">
                <p className="text-xl font-medium text-my-primary ">{description}</p>
                <h2 className=" lg:text-[40px] text-[25px] font-semibold  ">{title}</h2>
            </div>
            <div id="continer" className="mt-[88px] flex lg:justify-between justify-start   gap-[15px] lg:flex-row md:flex-row lg:items-center  mb-[36px] flex-col ">
                <div className=" relative   pl-[47.13px] min-h-[268px]">
                    <div class="absolute top-0 left-0 h-full border-l-2 border-dashed border-[#1D2939]"></div>
                    <div class="absolute  -left-2 top-0 w-[20px] h-[20px] border-2 border-dashed  rounded-full flex items-center justify-center">
                        <div className="bg-my-primary w-[15px] h-[15px] rounded-full"></div>
                    </div>
                    <div class="absolute -left-2 top-0 translate-y-[180px]  w-[20px] h-[20px] border-2 border-dashed  rounded-full flex items-center justify-center">
                        <div className="bg-my-primary w-[15px] h-[15px] rounded-full"></div>
                    </div>
                    <ExperienceCard items={items} />
                </div>
                <div className=" relative   pl-[47.13px]">
                    <div class="absolute top-0 left-0 h-full border-l-2 border-dashed border-[#1D2939]"></div>
                    <div class="absolute  -left-2 top-0 w-[20px] h-[20px] border-2 border-dashed  rounded-full flex items-center justify-center">
                        <div className="bg-my-primary w-[15px] h-[15px] rounded-full"></div>
                    </div>
                    <div class="absolute -left-2 top-0  translate-y-[180px]  w-[20px] h-[20px] border-2 border-dashed  rounded-full flex items-center justify-center">
                        <div className="bg-my-primary w-[15px] h-[15px] rounded-full"></div>
                    </div>
                    <ExperienceCard items={items} />
                </div>
            </div>
            <img className="absolute left-0 translate-y-15 bottom-0" src="/assets/img/education1.png" alt="" />
            <img className="absolute right-0 top-0" src="/assets/img/education2.png" alt="" />
                <div className="flex justify-end">
                    {showArrow&&(<button onClick={scrollToTop} className=" fixed  bottom-0 right-0 mr-5 mb-5 w-[50px] h-[50px]   rounded-xl bg-my-primary flex items-center justify-center cursor-pointer ">
                        <FaArrowUp size={25} color="white" />
                    </button>)}
                </div>
            
        
        </Element>
    )
}

export default Education
