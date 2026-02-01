
import Hero from "../Components/Hero/Hero"
import { MdOutlineFileDownload } from "react-icons/md";
import AboutMe from "../Components/AboutMe/AboutMe";
import Education from "../Components/Education/Education";
import RiskFree from "../Components/RiskFree/RiskFree";
import Contact from "../Components/Contact/Contact";
import { IoCallOutline, IoClose } from "react-icons/io5";
import { MdOutlineMail } from "react-icons/md";
import { GrLocation } from "react-icons/gr"
import MyProject from "../Components/MyProject/MyProject";
import { GoArrowUpRight } from "react-icons/go";
import { useEffect } from "react";
import { scroller } from "react-scroll";


const MainPage = ( ) => {
    

    useEffect(() => {
    scroller.scrollTo("home", {
        duration: 0,
        delay: 0,
        smooth: false,
        offset: -80,
        });
    }, []);
    const skills =[
        {
            label :"HTML5",
            persentage :90
        },
        {
            label :"CSS3",
            persentage :85
        },
        {
            label :"Javascript",
            persentage :95
        },
        {
            label :"React",
            persentage :90
        },
    ]
    const myInfo =[
        {
            icon :<IoCallOutline size={30} /> ,
            lable : "Call me",
            value :"+963954392952"
        },
        {
            icon :<MdOutlineMail size={30} /> ,
            lable : "Email me",
            value :"nawara76@gmail.com"
        },
        {
            icon :<GrLocation size={30}/> ,
            lable : "Address",
            value :"Darra,Syria"
        }
    ]

    
    

    
    return (
        <div className="dark:bg-gray-800 dark:text-[#FFFFFF]">
            
             
            
                 
                    <Hero  title1 ="HEY!"
                title2 ="I’m Nawara, Frontend Developer"
                description = "Agency-quality Webflow websites with the personal touch of a freelancer."
                btn = "Download Cv"
                downloadbtn ={<MdOutlineFileDownload size={30} />}
                />
                 
           
             
              
                <AboutMe  title="About Me "  skills={skills} content="Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa nibh lectus netus in. Aliquet donec morbi convallis pretium. Turpis tempus pharetra"   />
              
             
                <Education description ="Education and Experience" title="Education & Experience" />
            
            <RiskFree title="Try me out, risk free!"  content="If you’re not happy with the design after the first draft,
I’ll refund your deposit," span="no questions asked"/>
            
                 
                    <MyProject subTitle="Portfolio" title="My Creative Works
Latest "span =" Projects" btn ="view Github" icon={<GoArrowUpRight size={25} />}/>  
             
                
                    <Contact subTitle="Contact" title="Let’s Discuss Your" span="Project" myInfo={myInfo} btn="Send Message"/>
             
             
        </div>
    )
}

export default MainPage
