import { Box, Typography, Button, Grid, useMediaQuery, useTheme } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import { useTranslation } from 'react-i18next';
import rectangle91 from "../../assets/img/Rectangle 91.png"

import 'swiper/css';
import 'swiper/css/pagination';
import Cardss from './Cards';

const Cards = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const cardsData = [
    { title: t('mortgageLoans'), desc: t('desc1'), rate: "13,7%", down: "10%", img: rectangle91 },
    { title: t('familyMortgage'), desc: t('desc2'), rate: "4%", down: "15%", img: rectangle91 },
    { title: t('itSpecialists'), desc: t('desc3'), rate: "4%", down: "15%", img: rectangle91 },
    { title: t('governmentSupport'), desc: t('governmentSupport'), rate: "6%", down: "15%", img: rectangle91 },
  ];

  return (
    <Box component="section" className="py-12 px-4 md:py-20" sx={{ maxWidth: '1280px', margin: '0 auto' }}>
      <Box className="mb-10 text-center md:text-left">
        <Typography variant="h3" sx={{ fontWeight: 800, color: 'black', textTransform: 'uppercase', fontSize: { xs: '1.75rem', md: '2.5rem' }, lineHeight: 1.2 }}>
          {t('title1')} <Box component="span" sx={{ color: '#E8961E', fontStyle: 'italic' }}>{t('title2')}</Box> {t('title3')}
        </Typography>
        <Typography variant="body1" sx={{ color: '#6b7280', mt: 2, maxWidth: '800px' }}>{t('subtitle')}</Typography>
      </Box>

      {isMobile ? (
        <Box sx={{ display:{lg:"none"}}}>
          <Swiper modules={[Pagination]} spaceBetween={16} slidesPerView={1} loop={true} pagination={{ clickable: true }} style={{ paddingBottom: '50px' }}>
            {cardsData.map((card, index) => (
              <SwiperSlide key={index}>
                <Box sx={{ display: 'flex', flexDirection: 'column', backgroundColor: 'white', border: '1px solid #E8961E', overflow: 'hidden', borderRadius: 0 }}>
                  <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, color: 'black', textTransform: 'uppercase', fontSize: '1.1rem' }}>{card.title}</Typography>
                    <Typography variant="body2" sx={{ color: '#4b5563', mb: 3, minHeight: '40px', lineHeight: 1.4 }}>{card.desc}</Typography>
                    <Box sx={{ display: 'flex', gap: 4, mb: 3 }}>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: 'black' }}>{t('from')} {card.rate}</Typography>
                        <Typography variant="caption" sx={{ color: '#6b7280', display: 'block' }}>{t('rate')}</Typography>
                      </Box>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: 'black' }}>{t('from')} {card.down}</Typography>
                        <Typography variant="caption" sx={{ color: '#6b7280', display: 'block' }}>{t('initialPayment')}</Typography>
                      </Box>
                    </Box>
                    <Button variant="outlined" sx={{ borderColor: '#E8961E', color: '#E8961E', borderRadius: 0, textTransform: 'none', fontWeight: 600, width: 'fit-content', px: 4, '&:hover': { borderColor: '#d18516', backgroundColor: 'rgba(232, 150, 30, 0.04)' } }}>
                      {t('getCalculation')}
                    </Button>
                  </Box>
                  <Box sx={{ width: '100%', height: '200px' }}>
                    <img src={card.img} alt={card.title} className="w-full h-full object-cover" />
                  </Box>
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      ) : (
        <Grid container spacing={3}>
          <Cardss />
        </Grid>
      )}
    </Box>
  );
};

export default Cards;