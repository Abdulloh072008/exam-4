import { Button, Typography, Box } from '@mui/material';
import rectangle from "../../assets/img/Rectangle 189.png"

const Section1 = () => {
  return (
    <section className="relative w-full py-16 px-8 bg-cover bg-center" style={{ backgroundImage: `url(${rectangle})` }}>
      <Box className="relative z-10 max-w-4xl mx-auto w-[90%] text-center flex flex-col items-center gap-5 justify-center">
        <Typography variant="h4" sx={{fontSize:{xs:"23px"}}} className="font-bold text-white uppercase  mb-2 leading-tight">СПЕШИТЕ ЗАБРОНИРОВАТЬ ДОМ</Typography>
        <Typography variant="h4" sx={{fontSize:{xs:"23px"}}} className="font-bold text-white uppercase  mb-4 leading-tight">В КОТТЕДЖНОМ ПОСЕЛКЕ <span style={{ color: '#E07B3F' }}>ИЗУМРУДНЫЙ VILLAGE</span></Typography>
        <Typography className="text-gray-300 text-lg mb-8">Количество свободных участков: <span className="font-bold">12</span></Typography>
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <Button variant="outlined" sx={{ bgcolor: '#EFA359', border:"none" ,color: 'black', px: 4, py: 1.5, borderRadius: '4px', fontWeight: 'bold' }}>СВЯЗАТЬСЯ С МЕНЕДЖЕРОМ</Button>
          <Button variant="outlined" sx={{ bgcolor: '#C7C7C7', border:"none" ,color: 'white', px: 4, py: 1.5, borderRadius: '4px', fontWeight: 'bold' }}>ОСТАВИТЬ ЗАЯВКУ</Button>
        </div>
      </Box>
    </section>
  );
};

export default Section1;