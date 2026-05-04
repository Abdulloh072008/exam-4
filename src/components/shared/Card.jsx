import { Box, Typography, IconButton, Avatar, useMediaQuery, useTheme } from '@mui/material';
// import { West, East } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import {  MoveLeft, MoveRight } from 'lucide-react';
import Ellips from "../../assets/img/Ellipse 8.png"
import Ellips1 from "../../assets/img/Ellipse 8-1.png"
import Ellips2 from "../../assets/img/Ellipse 8-2.png"

const Card = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const { t } = useTranslation();

    const reviews = [
        { name: t('review1name'), title: t('review1title'), text: t('review1text'), img: Ellips },
        { name: t('review2name'), title: t('review2title'), text: t('review2text'), img: Ellips1 },
        { name: t('review1name'), title: t('review1title'), text: t('review1text'), img: Ellips2 },
        { name: t('review3name'), title: t('review3title'), text: t('review3text'), img: Ellips },

    ];

    return (
        <Box component="section" sx={{ py: 8, px: { xs: 2, md: 6 }, maxWidth: '1440px', mx: 'auto', position: 'relative' }}>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 6, textAlign: 'left', textTransform: 'uppercase' }}>
                <Box component="span" sx={{ color: '#E8961E', fontStyle: 'italic', mr: 1.5 }}>{t('title8')}</Box>
                <Box component="span" sx={{ color: 'black' }}>{t('title9')}</Box>
            </Typography>

            <Box sx={{ position: 'relative', px: { md: 8 } }}>
                {!isMobile && (
                    <>
                        <IconButton className="prev-btn" sx={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', color: '#333', zIndex: 10 }}>
                            <MoveLeft size={30} />
                        </IconButton>
                        <IconButton className="next-btn" sx={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', color: '#333', zIndex: 10 }}>
                            <MoveRight size={30}  />
                        </IconButton>
                    </>
                )}

                <Swiper
                    modules={[Pagination, Navigation]}
                    spaceBetween={30}
                    slidesPerView={isMobile ? 1 : 3}
                    navigation={{ prevEl: '.prev-btn', nextEl: '.next-btn' }}
                    pagination={{ clickable: true, el: '.custom-pagination' }}
                    style={{ paddingBottom: '50px' }}
                    loop={true}
                >
                    {reviews.map((rev, i) => (
                        <SwiperSlide key={i} style={{ height: 'auto' }}>
                            <Box sx={{ p: 4, border: '1px solid #EFA35A', backgroundColor: 'white', height: { lg: '390px', xs: "411px" }, display: 'flex', flexDirection: 'column', minHeight: { md: '380px' } }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
                                    <Avatar src={rev.img} sx={{ width: 60, height: 60 }} />
                                    <Box>
                                        <Typography sx={{ fontWeight: 700, color: 'black' }}>{rev.name}</Typography>
                                        <Typography variant="caption" sx={{ color: 'gray' }}>{rev.title}</Typography>
                                    </Box>
                                </Box>
                                <Typography variant="body2" sx={{ color: '#444', lineHeight: 1.3, fontSize: { xs: "17px" } }}>{rev.text}</Typography>
                            </Box>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <Box className="custom-pagination" sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 1,
                    mt: 2,
                    '& .swiper-pagination-bullet': { bgcolor: '#ddd', opacity: 1, borderRadius: '50%', width: 8, height: 8 },
                    '& .swiper-pagination-bullet-active': { bgcolor: '#E8961E' }
                }} />
            </Box>
        </Box>
    );
};

export default Card;