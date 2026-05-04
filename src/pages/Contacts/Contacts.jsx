import Map from "../../components/shared/Map"
import { Box, Typography, TextField, Button, Stack, Link, useMediaQuery, useTheme } from '@mui/material';
import {  Mail, Phone} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import icon from "../../assets/img/Frame 101-1.png"

const Contacts = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  return (
    <>
      <main>
        <section className="bg-[#F7F8F8]">
          <Box component="section" sx={{ py: 8, px: { xs: 2, md: 6 }, maxWidth: '1440px', mx: 'auto' }}>
            <Stack direction={isMobile ? 'column' : 'row'} spacing={6}>
              <Box sx={{ flex: 1.2 }}>
                <Typography variant="h3" sx={{ fontWeight: 800, textTransform: 'uppercase', lineHeight: 1.1, mb: 1 }}>ЦЕНТРАЛЬНЫЙ ОФИС</Typography>
                <Typography variant="h3" sx={{ fontWeight: 800, textTransform: 'uppercase', lineHeight: 1.1, mb: 2 }}>ПРОДАЖ <Box component="span" sx={{ color: '#E8961E' }}>WIN DOM</Box></Typography>
                <Box sx={{ width: '100%', height: '1px', bgcolor: '#ddd', mb: 3 }} />
                <Typography sx={{ color: '#666', mb: 4, fontSize: '1.1rem' }}>{t('address1')}</Typography>
                <Stack direction={isMobile ? 'column' : 'row'} spacing={isMobile ? 2 : 4} sx={{ mb: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Phone size={20} color="#E8961E" /><Typography sx={{ fontWeight: 600 }}>{t('phone1')}</Typography></Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Phone size={20} color="#E8961E" /><Typography sx={{ fontWeight: 600 }}>{t('phone2')}</Typography></Box>
                </Stack>
                <img className="mb-5" src={icon} alt="" />
                <Link  href={`mailto:${t('email2')}`} sx={{ display: 'inline-flex', alignItems: 'center', gap: 2, p: '10px 20px', border: '1px solid #ddd', textDecoration: 'none', color: 'black', transition: '0.3s', '&:hover': { borderColor: '#E8961E' } }}><Mail size={20} color="#E8961E" /><Typography variant="body2" sx={{ fontWeight: 500 }}>{t('email2')}</Typography></Link>
              </Box>
              <Box sx={{ flex: 1, bgcolor: '#f5f5f5', p: { xs: 3, md: 5 }, textAlign: 'center' }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>{t('subtitle14')}</Typography>
                <Typography variant="body2" sx={{ color: '#666', mb: 4 }}>{t('description3')}</Typography>
                <TextField fullWidth placeholder={t('namePlaceholder')} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 }, bgcolor: 'white', mb: 2 }} />
                <TextField fullWidth placeholder={t('phoneLabel')} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 }, bgcolor: 'white', mb: 2 }} />
                <Button fullWidth variant="contained"  sx={{width:{lg:268}, bgcolor: '#E8961E', color: 'white', borderRadius: 0, py: 2, fontWeight: 700, boxShadow: 'none', mb: 2, '&:hover': { bgcolor: '#d18519', boxShadow: 'none' } }}>{t('button')}</Button>
                <Typography sx={{ fontSize: '11px', color: '#888', lineHeight: 1.4 }}>Нажимая кнопку «Получить консультацию», вы подтверждаете свое <Link href="#" sx={{ color: '#E8961E', textDecoration: 'underline' }}>согласие</Link> на обработку персональных данных</Typography>
              </Box>
            </Stack>
          </Box>
        </section>
        <section>
          <Map />
        </section>
      </main>
    </>
  )
}

export default Contacts