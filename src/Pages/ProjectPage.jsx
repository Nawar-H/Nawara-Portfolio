import { useParams } from "react-router-dom"
import { projects } from "../Data/ProjectArray"
import { LuCircleArrowOutUpRight } from "react-icons/lu"
import { useRef } from "react"
import Slider from "../Components/Slider/Slider"
import { FaChevronLeft, FaChevronRight } from "react-icons/fa"

const ProjectPage = () => {
    const { id } = useParams()
    const project = projects.find((p) => String(p.id) === String(id))
    const prevRef = useRef(null)
    const nextRef = useRef(null)
    

    return (
        <div id="projects" className="dark:bg-gray-800 dark:text-[#FFFFFF]">
            <div className=" pt-[150px] lg:mb-[79px] lg:mx-[70px] mx-[20px]   flex lg:flex-row flex-col gap-10 justify-between dark:bg-gray-800 dark:text-[#FFFFFF]  ">
                <div className="max-w-[613px] bg-green-600 h-[400px]  rounded-lg ">
                    <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full"
                    />
                </div>
                <div className="max-w-[613px] min-h-[400px]  relative  ">
                    <div className="flex justify-between mb-[12px]">
                        <div className=" ">
                            <h1 className="text-[28px] ">{project.title}</h1>
                            <p className="text-sm font-medium text-[#A6A6A6]">{project.date}</p>
                        </div>
                            <div className="">
                            {project.demoLink && (
                            <a href={project.demoLink} target="_blank"
                            className="text-my-primary">
                            <LuCircleArrowOutUpRight size={30} />
                            </a>
                            )}
                        </div>
                    </div>

                    <div className="">
                        <p className="mb-[16px] text-lg font-normal">{project.details}</p>
                        <ul className="mb-[29px]">
                            <li className="mb-[12px] font-normal "><span className="font-medium text-lg">Basic language: </span> {project.tech}</li>
                            <li className="mb-[12px] font-normal"><span className="font-medium text-lg"> Framework: </span>{project.framework}</li>
                            <li className="mb-[12px] font-normal"><span className="font-medium text-lg">Library: </span>{project.library}</li>
                        </ul>
                        {project.githubLink && (
                        <button className="bg-my-primary w-[163px] h-[51px] absolute bottom-0 rounded-lg text-[#FFFFFF] text-base text-base">
                            <a
                            href={project.githubLink}
                            target="_blank"
                            className="">
                            GitHub Repo
                        </a>
                        </button>
                        )}
                    </div>
                </div>
            </div>

            <div className=" relative h-[22px]  flex justify-center items-center mt-[29px] ">
                <div className=" w-full  h-[2px] bg-[repeating-linear-gradient(to_right,#888_0px_10px,transparent_10px_20px)] "></div> 
                <div className=" absolute left-1/2 top-0 w-[22px] h-[22px] rounded-full border flex items-center justify-center z-10 dark:bg-[#ffffff]">
                    <div className="w-[15.9px] h-[15.9px] rounded-full border flex items-center justify-center">
                        <div className="w-[4px] h-[4px] bg-[#1D2130] rounded-full"></div>
                    </div>
                </div>
            </div>
            <div className=" lg:mx-[70px] mx-[20px] lg:py-[80px] py-[50px] ">
                <div className="flex justify-between lg:flex-row flex-col gap-10   mb-[56px] ">
                    <div className="">
                        <p className="font-medium text-my-primary text-xl">Portfolio</p>
                        <h2 className="text-[40px] font-semibold  ">The Best <span className="text-my-primary"> Projects</span></h2>
                    </div>
                    <div className="flex gap-[10px] items-end  ">
                        <button ref={prevRef}
                            className=" w-[40px] h-[40px] border border-my-primary rounded-full text-[#A6A6A6] flex items-center justify-center cursor-pointer hover:text-white hover:bg-my-primary  hover:scale-110">
                            <FaChevronLeft size={15}  />
                        </button>
                        <button
                            ref={nextRef}
                            className=" w-[40px] h-[40px] border border-my-primary rounded-full text-[#A6A6A6] flex items-center justify-center cursor-pointer hover:text-white hover:bg-my-primary hover:scale-110  ">
                            <FaChevronRight size={15} />
                        </button>
                    </div>
                </div>
                <div className=" ">
                    <Slider   prevRef={prevRef} nextRef={nextRef}/>
                </div>
            </div>
        </div>
    )
}
export default ProjectPage
