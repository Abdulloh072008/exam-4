import { Box, Typography, Button, Stack, useMediaQuery, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Clock, MapPin, Phone } from 'lucide-react';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const Map = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const { t } = useTranslation();
    const position = [55.8411, 49.1830];

    const handleRouteClick = () => {
        window.open('https://yandex.ru/maps/?rtext=~55.841,49.183', '_blank');
    };

    return (
        <Box component="section" sx={{ width: '100%', py: 6, px: { xs: 2, md: 4 }, maxWidth: '1440px', mx: 'auto' }}>
            
            <Box sx={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'stretch', gap: 0, boxShadow: '0px 10px 30px rgba(0,0,0,0.05)' }}>
                <Box component="section" sx={{ width: '100%', py: 6, px: { xs: 2, md: 4 }, maxWidth: '1440px', mx: 'auto', position: 'relative' }}>
                    <Box sx={{ mb: 4 }}>
                        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, textTransform: 'uppercase' }}>
                            <Box component="span" sx={{ color: '#E8961E', mr: 1.5 }}>{t('title12').split(' ')[0]}</Box>
                            <Box component="span" sx={{ color: 'black' }}>{t('title12').split(' ')[1]}</Box>
                        </Typography>
                        <Box sx={{ width: '100%', height: '1px', bgcolor: '#E8961E', opacity: 0.3 }} />
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', position: 'relative', boxShadow: '0px 10px 30px rgba(0,0,0,0.05)' }}>
                        <Box sx={{ width: '100%', height: isMobile ? '300px' : '450px', zIndex: 1 }}>
                            <MapContainer center={position} zoom={15} style={{ height: '100%', width: '100%' }} scrollWheelZoom={false}>
                                <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                <Marker position={position}><Popup><Box sx={{ textAlign: 'center' }}><Typography sx={{ fontWeight: 700, fontSize: '14px' }}>Win Dom</Typography><Typography variant="caption">Строительная компания</Typography></Box></Popup></Marker>
                            </MapContainer>
                        </Box>
                        <Box sx={{ position: { md: 'absolute' }, top: { md: '50%' }, left: { md: '5%' }, transform: { md: 'translateY(-50%)' }, width: { xs: '100%', md: '400px' }, bgcolor: 'white', p: { xs: 4, md: 5 }, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', zIndex: 10, boxShadow: '0px 10px 30px rgba(0,0,0,0.1)', border: '1px solid #f0f0f0' }}>
                            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: 'black' }}>{t('subtitle2')}</Typography>
                            <Typography variant="body2" sx={{ color: 'gray', mb: 4, maxWidth: '280px' }}>{t('description2')}</Typography>
                            <Stack spacing={3} sx={{ mb: 5, width: '100%', alignItems: 'flex-start', pl: { md: 2 } }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}><MapPin sx={{ color: '#E8961E', fontSize: '28px' }} /><Typography sx={{ fontWeight: 500, fontSize: '1.1rem' }}>{t('address')}</Typography></Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}><Clock sx={{ color: '#E8961E', fontSize: '28px' }} /><Typography sx={{ fontWeight: 500, fontSize: '1.1rem' }}>{t('schedule')}</Typography></Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}><Phone sx={{ color: '#E8961E', fontSize: '28px' }} /><Typography sx={{ fontWeight: 500, fontSize: '1.1rem' }}>{t('phone')}</Typography></Box>
                            </Stack>
                            <Button variant="contained" onClick={handleRouteClick} sx={{ bgcolor: '#E8961E', color: 'white', borderRadius: 0, py: 1.5, px: 6, fontWeight: 700, textTransform: 'none', boxShadow: 'none', '&:hover': { bgcolor: '#d18519', boxShadow: 'none' } }}>{t('routeButton')}</Button>
                        </Box>
                    </Box>
                </Box>
                
            </Box>
        </Box>
    );
};

export default Map;