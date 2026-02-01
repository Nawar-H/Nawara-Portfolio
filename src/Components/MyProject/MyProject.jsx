import {Element} from "react-scroll"
import { projects } from "../../Data/ProjectArray";
import Card from "../Card/Card";

const MyProject = ({subTitle , title , btn , icon ,span }) => {


    return (
        <>
            <Element name="projects" className=' lg:mx-[70px] mx-[20px] lg:mt-[94px] mt-[50px]  '>
                <div className="flex  lg:flex-row flex-col gap-5 justify-between lg:items-end items-start mb-[56px]">
                        <div className='flex flex-col gap-[8px] max-w-[380px] '>
                        <h3 className='text-my-primary  font-medium text-xl'>{subTitle}</h3>
                        <h1 className='font-semibold  lg:text-[39px] text-4xl'>{title}<span className="text-my-primary"> {span}</span></h1>
                    </div>
                    <a href="https://github.com/Nawar-H "><button className='  w-[163px] h-[50px] rounded-lg bg-my-primary flex justify-center items-center text-sm font-medium text-[#FFFFFF]
                    cursor-pointer'>{btn}{icon}</button></a>
                </div>
                
                <div className= " flex  flex-wrap justify-between item-center gap-12  ">
                    {projects.map((project) => (
                        <div className=" max-w-[370px] min-h-[320px] ">
                            <Card
                        key={project.id}
                        id={project.id}
                        title={project.title}
                        tech={project.tech}
                        image={project.image}
                        demoLink={project.demoLink}
                        />
                </div>
            ))}
        </div>
            
            
            
        
        </Element>
        </>
        
    )

}
export default MyProject
