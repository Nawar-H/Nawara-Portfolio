import {Element} from "react-scroll"

const Hero = ({title1 , title2 ,description ,btn ,downloadbtn}) => {
    return (
        <>
        <Element id="home" className=" mt-[125px] flex flex-col justify-center items-center lg:flex-row  lg:justify-between lg:px-[70px] px-[20px] bg-[url('/assets/img/Lines.png')]
        bg-cover bg-no-repeat relative overflow-hidden">
            <div className="absolute lg:left-0 lg:top-1/4 top-0 left-1/4 w-[400px] h-[400px] bg-gradient-to-r from-blue-100
            to-transpernt rounded-full blur-2xl  z-[-1]"></div>
            <div className="lg:mt-[111px]  max-w-[645px] mb-[74.68px] text-center flex flex-col justify-center items-center lg:items-start lg:text-left">
                <h1 className="lg:text-[55px] text-[45px] font-normal mb-8 text-">{title1} <span className="font-bold">{title2}</span></h1>
                <p className="font-normal text-lg max-w-[370px] text-[#43495B] mb-[30px] dark:text-[#FFFFFF] ">{description}</p>
                <button className="flex items-center gap-2 w-[155px] h-[50px] rounded-md bg-[#FFFFFF99] text-[15px] mb-[10px] font-semibold cursor-pointer  shadow-xl
                dark:bg-my-primary">{downloadbtn}{btn}</button>
            </div>
            <div className="max-w-[437px] h-[444px] ">
                <img className="w-full h-full" src="/Nawara-Portfolio/assets/img/portfolio.png" alt="profile" />
            </div>
        </Element>
        <div className=" relative h-[22px]  flex justify-center items-center mt-[29px] ">
            <div className=" w-full  h-[2px] bg-[repeating-linear-gradient(to_right,#888_0px_10px,transparent_10px_20px)] "></div> 
            <div className=" absolute left-1/2 top-0 w-[22px] h-[22px] rounded-full border flex items-center justify-center z-10 dark:bg-[#ffffff]">
                <div className="w-[15.9px] h-[15.9px] rounded-full border flex items-center justify-center">
                    <div className="w-[4px] h-[4px] bg-[#1D2130] rounded-full"></div>
                </div>
            </div>
        </div>
        
        
        </>
    )
}

export default Hero
