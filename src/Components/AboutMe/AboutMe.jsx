import {Element} from "react-scroll"

const AboutMe = ({title, content ,skills }) => {
    return (
        <Element Element name="aboutme" className="lg:px-[70px] px-[20px] mt-[50px] mb-[125px]   flex  lg:justify-between lg:flex-row flex-col-reverse justify-center lg:items-center  gap-5">
            <div className="max-w-[509px]">
                <img className="w-full h-[530px]" src="/Nawara-Portfolio/assets/img/about.png" alt="aboutMe" />
            </div>
            <div className=" max-w-[587px] flex flex-col gap-y-[40px]">
                <div>
                    <h2 className="text-[40px] font-semibold mb-[12px]">{title}</h2>
                    <p className="text-lg font-normal ">{content}</p>
                </div>
                <div className="flex flex-col gap-[18px]">
                    {skills.map((skill ,index)=>{
                        return(
                            <div key={index} className="">
                                <p className="text-2xl font-semibold mb-[13px]">{skill.label}</p>
                                <div className="relative w-full bg-my-secondery rounded-full h-[11px]">
                                    <div className=" absolute bottom-0 h-[11px] bg-my-primary rounded-full" style={{width :`${skill.persentage}%`}}>
                                        <div className=" absolute top-1/2  left-full  -translate-x-1/2 -translate-y-1/2  w-[25px] h-[25px] rounded-full border border-my-primary border-[3px] bg-my-secondery"></div>
                                        <div className=" relative top-1/2 left-full -translate-y-[40px] -translate-x-1/2 w-[33px] h-[20px] rounded-sm bg-my-primary  text-white text-[10px] font-normal flex justify-center items-center">
                                            <div className="absolute top-full left-1/2 -translate-x-1/2  w-0 h-0 rounded-xs border-l-7
                                            border-r-7 border-t-7 border-transparent border-t-my-primary"></div>
                                            {skill.persentage}%
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
            
        </Element>
    )
}

export default AboutMe
