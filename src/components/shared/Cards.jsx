import { Box, Typography, Button, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import rectangle91 from "../../assets/img/Rectangle 91.png";
import rectangle92 from "../../assets/img/Rectangle 91-1.png";
import rectangle93 from "../../assets/img/Rectangle 91-2.png";
import rectangle94 from "../../assets/img/Rectangle 91-3.png";

const Cardss = () => {
    const { t } = useTranslation();

    const cards = [
        { img:rectangle91, title: t('mortgageLoans'), desc: t('desc1'), rate: "13,7%", payment: "10%" },
        { img:rectangle92, title: t('familyMortgage'), desc: t('desc2'), rate: "4%", payment: "15%" },
        { img:rectangle93, title: t('itSpecialists'), desc: t('desc3'), rate: "4%", payment: "15%" },
        { img:rectangle94, title: t('governmentSupport'), desc: t('desc2'), rate: "6%", payment: "15%" }
    ];

    return (
        <Box sx={{ p: 2 }}>
            <Grid container  spacing={3}>
                {cards.map((card, i) => (
                    <Grid item xs={12} lg={6} key={i}>
                        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, backgroundColor: 'white', border: '1px solid #E8961E', minHeight: { xs: 'auto', lg: '320px' }, overflow: 'hidden', borderRadius: 0, }}>
                            <Box sx={{ p: { xs: 3, sm: 4 }, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                <Box>
                                    <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: 'black', textTransform: 'uppercase', fontSize: { xs: '1.1rem', sm: '1.25rem' } }}>{card.title}</Typography>
                                    <Typography variant="body2" sx={{ color: 'black', mb: 3, maxWidth: '280px', lineHeight: 1.4 }}>{card.desc}</Typography>
                                    <Box sx={{ display: 'flex', gap: { xs: 2, sm: 4 }, mb: 3 }}>
                                        <Box>
                                            <Typography variant="h6" sx={{ fontWeight: 800, display: 'flex', alignItems: 'baseline', gap: 0.5 }}>{t('from')} <span style={{ fontSize: '1.4rem' }}>{card.rate}</span></Typography>
                                            <Typography variant="caption" sx={{ display: 'block', mt: -0.5 }}>{t('rate')}</Typography>
                                        </Box>
                                        <Box>
                                            <Typography variant="h6" sx={{ fontWeight: 800, display: 'flex', alignItems: 'baseline', gap: 0.5 }}>{t('from')} <span style={{ fontSize: '1.4rem' }}>{card.payment}</span></Typography>
                                            <Typography variant="caption" sx={{ display: 'block', mt: -0.5 }}>{t('initialPayment')}</Typography>
                                        </Box>
                                    </Box>
                                </Box>
                                <Button variant="contained" disableElevation sx={{ backgroundColor: '#EFA359', borderRadius: 0, textTransform: 'none', fontWeight: 600, width: { xs: '100%', sm: 'fit-content' }, px: 3, py: 1, '&:hover': { backgroundColor: '#E8961E' } }}>{t('getCalculation')}</Button>
                            </Box>
                            <Box sx={{ width: { xs: '100%', lg: '45%' }, height: { xs: '200px', lg: 'auto' } }}>
                                <img src={card.img} alt="Mortgage" className="w-full h-full object-cover" />
                            </Box>
                        </Box>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default Cardss;