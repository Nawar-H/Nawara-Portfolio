

const ExperienceCard = ({items}) => {
    return (
        <div className="flex flex-col gap-[46px]">
            {items?.map((item ,index)=>{
                return(
                    <div key={index} className=" max-w-[498.24px] min-h-[111px]">
                        <div>
                            <h3 className="font-medium text-[25px] mb-[14px]">{item?.title}</h3>
                            <p className="text-[#98A2B3] max-w-[444px] text-base font-normal">{item?.content}</p>
                        </div>
                    </div>
                )

            })}
        </div>
    )
}

export default ExperienceCard
