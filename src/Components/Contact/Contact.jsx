import {Element} from "react-scroll"

const Contact = ({subTitle , title ,span ,myInfo ,form ,btn}) => {
    return (
        <Element name="contact" className="  flex flex-col gap-[56px]  lg:px-[70px] px-[20px]   lg:py-[94px] py-[50px]   ">
            <div className="flex flex-col gap-[8px] ">
                <h3 className="text-my-primary font-medium text-xl">{subTitle}</h3>
                <h1 className="font-semibold lg:text-[40px] text-4xl">{title} <span className="text-my-primary">{span}</span></h1>
            </div>
            <div className="flex justify-between items center lg:flex-row flex-col gap-10">
                <div className=" max-w-[386px] flex flex-col gap-[24px]">
                    {myInfo?.map((item ,index)=>{
                        return(
                            <div className=" lg:py-[24px] py-[15px]">
                                <div className="flex  gap-[10px]">
                                    <div className=" flex justify-center items-center w-[61px] h-[56px] rounded-lg bg-my-primary text-[#ffff] ">
                                    {item?.icon}
                                    </div>
                                    <div key={index} className="text-base flex flex-col justify-between">
                                        <h3 className=" font-normal text-[#92929D] ">{item?.lable}</h3>
                                        <p className="font-medium">{item?.value}</p>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
                <div className="flex flex-col max-w-[779px] font-second gap-[24px]  ">
                    <div className=" flex lg:flex-row flex-col lg:justify-between  gap-[26px] items-center">
                        <input className="border border-[#BEC0BF] rounded-lg lg:w-[375px] w-full h-[56px] pl-[26px]" type="email" placeholder="Your email"/>
                        <input className="border border-[#BEC0BF] rounded-lg lg:w-[375px] w-full  h-[56px] pl-[26px]" type="email" placeholder="Your email"/>
                    </div>
                    <div className="flex flex-col gap-[24px]">
                        <input className="w-full h-[56px] border border-[#BEC0BF] rounded-lg pl-[26px]  " type="text" placeholder="Phone number" />
                        <textarea className="w-full h-[170px] border border-[#BEC0BF] rounded-lg pl-[26px] pt-[26px] resize-none" name="" id="" placeholder="Message"></textarea>
                    </div>
                    <button className="w-[200px] h-[50px] bg-my-primary text-[#FFFFFF] text-sm font-medium rounded-lg">{btn}</button>
                </div>
            </div>
        </Element>

        
        
    )
}

export default Contact
