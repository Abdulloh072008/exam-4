import Button from '@mui/material/Button';
import rectangle39 from "../../assets/img/Rectangle 139-1.png"
import Filter from '../../components/shared/filter';
import { Card, CardContent, Typography } from '@mui/material';
import { Cpu, Landmark, LandmarkIcon, ShieldCheck } from 'lucide-react';
import CardUser from '../../components/shared/CardUser';
import Carduser1 from '../../components/shared/Carduser1';
import rectangle144 from "../../assets/img/Rectangle 144-2.png"
import rectangle143 from "../../assets/img/Rectangle 144-3.png"
import Accardions from '../../components/shared/Accardions';


const Mortgage = () => {
  const offers = [
    { bank: 'АО "Альфа банк"', rate: '4,1', payment: '4 000', program: 'Семейная', icon: <Landmark size={24} />, isGray: false },
    { bank: 'Банк ВТБ (ПАО)', rate: '6', payment: '4 000', program: 'Господдержка', icon: <LandmarkIcon size={24} className="text-blue-700" />, isGray: false },
    { bank: 'ПАО Сбербанк', rate: '4', payment: '4 000', program: 'IT специалистам', icon: <Cpu />, isGray: true },
    { bank: 'ПАО "Совкомбанк"', rate: '4', payment: '4 000', program: 'Семейная', icon: <ShieldCheck size={24} className="text-red-600" />, isGray: false },
  ]; return (
    <>
      <main>
        <section>
          <div>
            <div
              className="relative h-screen bg-cover bg-center flex items-center justify-center "
              style={{ backgroundImage: `url(${rectangle39})` }}
            >
              <div className="absolute "></div>

              <div className="relative z-10 text-center text-white px-4 max-w-5xl">
                <h1 className="text-5xl md:text-8xl font-black tracking-tight mb-6 flex flex-wrap justify-center items-center gap-4">
                  <span className="uppercase">ИПОТЕКА ОТ </span>
                  <span className="bg-white text-[#E07B3F] px-4 py-2 leading-none">4%</span>
                </h1>

                <div className="space-y-1 lg:mb-4">
                  <p className="text-lg md:text-2xl text-white font-medium">
                    Уникальные ипотечные программы на специальных условиях
                  </p>
                  <p className="text-lg md:text-2xl text-white font-medium hidden lg:block">
                    Просто заполните анкету и получите одобрение.
                  </p>
                </div>

                <p className=" font-bold mb-10">
                  Всего шаг — до дома вашей мечты!
                </p>

                <div className="flex justify-center">
                  <Button
                    variant="contained"
                    className="bg-[#E07B3F] hover:bg-[#c66a35] text-white rounded-md font-bold px-12 py-4"
                    sx={{
                      backgroundColor: '#E07B3F',
                      '&:hover': {
                        backgroundColor: '#c66a35',
                      },
                      borderRadius: '4px',
                      paddingX: '48px',
                      paddingY: '16px',
                      fontSize: '1.25rem',
                      textTransform: 'none',
                    }}
                  >
                    Calculate payment
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className='max-w-350 m-auto w-[90%]'>
          <div className='flex items-end justify-between'>
            <Filter />
            <div className="p-4 w-180  mx-auto hidden lg:block">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {offers.map((offer, i) => (
                  <Card key={i} variant="outlined" className='h-65' sx={{ borderRadius: 0, boxShadow: 'none', border: '1px solid #e5e7eb', bgcolor: offer.isGray ? '#f3f4f6' : '#fff' }}>
                    <CardContent className="p-8">
                      <div className="flex items-center gap-3 mb-8">
                        {offer.icon}

                        <Typography sx={{ fontSize: "20px" }} className="font-bold text-[30px] text-black uppercase tracking-tight">{offer.bank}</Typography>
                      </div>
                      <div className="space-y-6">
                        <div>
                          <Typography className="text-gray-500 text-sm mb-1">Ставка</Typography>
                          <Typography sx={{ fontSize: "35px" }} className="text-[46px] font-bold text-black leading-none">{offer.rate} %</Typography>
                        </div>
                        <Typography className="text-xl text-black font-medium">от {offer.payment} ₽ / мес</Typography>
                        <div>
                          <Typography className="text-gray-500 text-sm mb-1">Программа</Typography>
                          <Typography className="text-2xl font-semibold text-black leading-tight">{offer.program}</Typography>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-350 m-auto w-[90%] py-20 flex flex-col gap-5">
          <div>
            <Carduser1 img={rectangle144} />
          </div>

          <div className='flex items-center justify-between'>
            <CardUser style={`hidden lg:block`} name={"Семейная ипотека"} about={"Воспользоваться программой «Семейная ипотека» возможно до 1 июля 2024 года при рождении первого ребенка или последующих детей."} />
            <CardUser style={`hidden lg:block`} name={"Господдержка 2023"} about={"Ипотеку с господдержкой могут получить граждане России, у которых есть постоянная регистрация, официальная работа и стабильный доход."} />
          </div>

          <div>
            <Carduser1 img={rectangle143} />
          </div>
        </section>

        <section className='max-w-350 m-auto w-[90%] py-10 pb-30'>
          <div className='flex items-center justify-between'>
            <h1 className='text-[40px] lg:text-[40px]'>Ответы на <br className='lg:hidden '/> <span className='text-[#EFA359] lg:text-[40px] text-[40px] lg:ml-0 ml-40'>Вопросы </span>
              </h1>
              <Button variant='contained' sx={{color:"black" , py:2 ,px:5 ,bgcolor:"#EFA359" ,display:{lg:'block',xs:"none"}}}>Перезвоните мне</Button>
          </div>

          <div className='mt-10'>
            <Accardions/>
          </div>
        </section>
      </main>
    </>
  )
}

export default Mortgage