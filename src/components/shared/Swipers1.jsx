// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
// import 'swiper/css/navigation';

// import './styles.css';

// import required modules
import { Autoplay, Pagination } from 'swiper/modules';
import { BASE_URL } from '../../config';
import { CardMedia } from '@mui/material';

export default function Swipers1({ img }) {
    return (
        <>
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                // navigation={true}
                modules={[Autoplay, Pagination]}
                className="mySwiper"
            >
                {img.map((image) => (
                    <SwiperSlide key={image.id}>
                        <CardMedia
                            sx={{ height: {lg:500,xs:229}  }}
                            image={`${BASE_URL}${image.imageName}`}
                            title="green iguana"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </>
    );
}
