

const Footer = ({rights , developer , media}) => {
    return (
        <div className="flex lg:flex-row flex-col justify-between items-center lg:px-[68px] px-[20px] lg:pb-[40px] border-t pt-[32px] font-second gap-6
        dark:bg-gray-800 dark:text-[#FFFFFF]" >
            <p className="text-base font-normal">{rights}</p>
            <p>{developer}</p>
            <div className="flex gap-[16px] text-[#ffff]">
                {media?.map((item,index)=>{
                    return(
                            <div className=" flex justify-center items-center w-[25px] h-[25px] bg-my-primary rounded-full">
                            <a href={item?.link}>{item?.icon}</a>
                            </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Footer
