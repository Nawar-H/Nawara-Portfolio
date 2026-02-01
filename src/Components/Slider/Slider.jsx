import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import { projects } from "../../Data/ProjectArray"
import Card from "../Card/Card";

const Slider = ({ prevRef, nextRef}) => {
    return (
        <Swiper
        modules={[Navigation]}
        navigation={{
            nextEl: "prevRef.current",
            prevEl: "nextRef.current",
        }}
        onBeforeInit={(swiper) => {
            console.log(prevRef.current)
            swiper.params.navigation.prevEl = prevRef.current
            swiper.params.navigation.nextEl = nextRef.current
        }}
        spaceBetween={50}
        slidesPerView={4}
        loop={true}
        className=""
        breakpoints={{
            0: {
            slidesPerView: 1,
            },
            640: {
            slidesPerView: 1.2,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
            slidesPerView: 3,
            },
        }}
        >
        { projects.map((project) => (
            <SwiperSlide key={project.id} className="">
            <Card {...project}/>
            </SwiperSlide>
        ))}
        </Swiper>
    )
}
export default Slider
