import { Link } from "react-router-dom"
import { FaExternalLinkAlt, FaExpand} from "react-icons/fa"
import { LuCircleArrowOutUpRight } from "react-icons/lu"

const Card = ({ id, title, tech, image, demoLink }) => {
    return (
        <div className=" relative overflow-hidden group   hover:shadow-lg   ">
            <div className="relative  flex items-center justify-center">
                <img
                src={image}
                alt={title}
                className="w-full h-[220px] object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-[#00000080]  opacity-0 group-hover:opacity-100 flex items-center justify-center gap-4 transition-opacity duration-300 z-10">
                <button
                    onClick={() => window.open(image, "_blank")}
                    className="text-white text-[20px] p-3 rounded-full hover:bg-hovercolor transition-all duration-200 transform hover:scale-110">
                    <FaExpand />
                </button>
                <a
                    href={demoLink}
                    target="_blank"
                    className="text-white text-[20px] p-3 rounded-full hover:bg-hovercolor transition-all duration-200 transform hover:scale-110">
                    <FaExternalLinkAlt />
                </a>
                </div>
            </div>
            <div className=" mt-[30px] ">
                <h3 className=" text-[22px] font-semibold   mb-2 ">{title}</h3>
                <div className="flex items-center justify-between">
                    <span className="text-base  ">
                        {tech}
                    </span>
                    <Link to={`/projectpage/${id}`} className="text-my-primary  "><LuCircleArrowOutUpRight size={30}  /></Link>
                </div>
            </div>
        </div>
    )
}

export default Card

