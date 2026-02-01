
import { IoIosArrowRoundForward } from "react-icons/io";

const RiskFree = ({title ,content ,span}) => {
    return (
        <div className="relative z-0 "> 
        <div className=" relative  min-h-[375px]  text-[#FFFFFF] lg:mx-[94px] mx-[20px] lg:px-[136px] px-[30px] lg:py-[120px] py-[60px] ">
            <div className=" flex justify-between items-center  lg:flex-row md:flex-row flex-col lg:gap-20 gap-10 min-h-[135px] z-99">
                <div className="max-w-[589px]   ">
                    <h1 className="lg:text-5xl text-3xl font-semibold mb-[9px]">{title}</h1>
                    <p className="text-xl font-normal ">{content} <span className=" font-bold">{span}</span></p>
                </div>
                <a href="#contact"><button className="w-[155px] h-[50px] bg-my-primary rounded-md flex items-center justify-center gap-[5.2px]
                text-[#FFFFFF] cursor-pointer">Contact <IoIosArrowRoundForward size={30} /></button></a>
            </div>
            <img className="absolute top-0 left-0 w-[100%] h-[100%] z-[-1] " src="/Nawara-Portfolio/assets/img/layer.png" alt="" />
        </div>
        
        </div>
    )
}

export default RiskFree
