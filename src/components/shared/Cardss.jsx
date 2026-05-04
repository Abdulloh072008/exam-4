import { Box, Button, Stack, Typography, useMediaQuery, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import images from "../../assets/img/image 3.png"
import images1 from "../../assets/img/image 3-1.png"
import images2 from "../../assets/img/image 3-2.png"
import images3 from "../../assets/img/image 3-3.png"



const Cardss = () => {
    const { t } = useTranslation();

    let newsData = [
        {
            title: t('articleTitle'),
            date: t('date'),
            description: t('articleText'),
            image: images,
        },
        {
            title: t('article3Title'),
            date: t('date'),
            description: t('articleText'),
            image: images1,
        },
        {
            title: t('article1Title'),
            date: t('date'),
            description: t('article1Text'),
            image: images2,
        },
        {
            title: t('article2Title'),
            date: t('date'),
            description: t('article2Text'),
            image: images3,
        },
    ]

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    return (
        <div>
            <Stack spacing={4}>
                {newsData.map((item) => (
                    <Box key={item.id} sx={{ display: 'flex', flexDirection: isMobile ? 'column-reverse' : 'row', border: '1px solid #e0e0e0', bgcolor: 'white', overflow: 'hidden' }}>
                        <Box sx={{ width: isMobile ? '100%' : '35%', height: isMobile ? '200px' : 'auto' }}>
                            <Box component="img" src={item.image} alt={item.title} sx={{ width: { lg: '585px', xs: "100%" }, height: { lg: '471px', xs: "200px" }, objectFit: 'cover' }} />
                        </Box>



                        <Box sx={{ width: isMobile ? '100%' : '65%', p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2,display:{lg:"none"} }}>
                                <Typography variant="body2" sx={{ color: '#888', fontSize: { lg: "24px", xs: "12px" } }}>{item.date}</Typography>
                            </Stack>
                            <Typography variant="h6" sx={{ fontSize: { lg: "40px", xs: "14px" }, color: '#1C1C2E', fontWeight: 600, mb: 2, lineHeight: 1.3 }}>{item.title}</Typography>


                            <Typography variant="body2" sx={{ color: '#666', mb: 3, lineHeight: 1.2, width: "700px", fontSize: "27px", display: { lg: 'block', xs: "none" } }}>{item.description}</Typography>

                            <Button variant='outlined' sx={{ borderColor: "#EFA359", color: "black", width: { lg: 185 }, py: 1.5, display:{lg:"block",xs:"none"} }}>
                                <Link to={"/mediastatus"}>
                                    {t("readMore")}
                                </Link>
                            </Button>
                        </Box>
                    </Box>
                ))}
            </Stack>
        </div>
    )
}

export default Cardss
