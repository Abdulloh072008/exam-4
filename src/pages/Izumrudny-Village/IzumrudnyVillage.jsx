
import bg from "../../assets/img/Rectangle 37-1.png"
import { Typography } from '@mui/material';
import { GraduationCap, Bus, Store, MapIcon } from 'lucide-react';
import group from "../../assets/img/Group 310.png"
import Swipers from "../../components/shared/Swipers";
import Map from "../../components/shared/Map";
import Location from "../../components/shared/Location";
import logo from "../../assets/img/Снимок экрана 2024-02-07 в 12.42 1.png"
import logo1 from "../../assets/img/Снимок экрана 2024-02-07 в 12.42 -1.png"
import Section from "../../components/shared/section";
import Section1 from "../../components/shared/Section1";
import { Card, CardContent } from "@mui/material";
import rectangle from "../../assets/img/Rectangle 92-7.png"
import img1 from "../../assets/img/Указатели.png"
import img2 from "../../assets/img/Указатели-1.png"
import rectanglec from "../../assets/img/Rectangle 92-8.png"
import rectangle3 from "../../assets/img/Rectangle 92-9.png"


let IzumrudnyVillage = () => {
  let features = [
    { icon: <GraduationCap size={24} className="text-gray-600" />, text: 'Рядом есть детские сады и школы' },
    { icon: <Bus size={24} className="text-gray-600" />, text: 'Доступность общественного транспорта' },
    { icon: <Store size={24} className="text-gray-600" />, text: 'Большое количество магазинов и ТЦ' },
    { icon: <MapIcon size={24} className="text-gray-600" />, text: 'Развитая внутренняя инфраструктура - есть всё на территории клуба' },
  ];

  let timeStats = [
    { time: '3', label: 'до автобусной остановки' },
    { time: '5', label: 'до детского сада и школы' },
    { time: '8', label: 'до лесопарка Дубрава' },
  ];

  const projects = [
    { title: "Таунхаус 130 кв.м.", subtitle: "Визуализация", image: rectangle },
    { title: "Проект WIN10", subtitle: "Визуализация", image: rectanglec },
    { title: "Проект WIN16", subtitle: "Визуализация", image: rectangle3 },
  ];
  return (
    <>
      <main>
        <section className="relative h-100 md:h-150 bg-cover bg-center"
          style={{ backgroundImage: `url(${bg})` }}
        >
          <div className=" max-w-350 mx-auto p-4">
            <div className="absolute bottom-6 left-8 right-6 text-white">
              <p variant="subtitle2" className="font-light text-sm md:text-base mb-1 opacity-90 uppercase tracking-wide">Коттеджный посёлок бизнес-класса</p>
              <div className="flex flex-wrap items-baseline gap-x-3">
                <p variant="h2" className="text-4xl md:text-6xl font-black uppercase text-[#E07B3F]" >ИЗУМРУДНЫЙ</p>
                <p variant="h2" className="text-4xl md:text-6xl font-black uppercase  text-white">VILLAGE</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 px-6 max-w-350 w-[90%] mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Typography sx={{ fontSize: { lg: 30, xs: 20 } }} className="font-bold text-xl uppercase  text-[#E07B3F]">
              О ПРОЕКТЕ
            </Typography>
          </div>

          <Typography sx={{ fontSize: { lg: 28 } }} className="text-lg lg:hidden leading-relaxed text-black lg:w-170">
            <span className="text-[#E07B3F] font-bold ">
              ИЗУМРУДНЫЙ VILLAGE
            </span>
            {' '}— это коттеджный посёлок категории Бизнес. Обособленная охраняемая территория на 40 частных домовладений и 25 таунхаусов в 25 минутах от центра Казани.
          </Typography>

          <div className="flex items-center justify-between flex-col lg:flex-row gap-5 mt-5">
            <div className=" lg:w-150 w-97">
              <img className="lg:w-187" src={group} alt="" />
            </div>

            <div className="lg:col-span-2 space-y-8">
              <Typography sx={{ fontSize: { lg: 28 } }} className="text-lg leading-relaxed hidden lg:block text-black lg:w-170">
                <span className="text-[#E07B3F] font-bold ">
                  ИЗУМРУДНЫЙ VILLAGE
                </span>
                {' '}— это коттеджный посёлок категории Бизнес. Обособленная охраняемая территория на 40 частных домовладений и 25 таунхаусов в 25 минутах от центра Казани.
              </Typography>

              <div className="space-y-0">
                {features.map((item, index) => (
                  <div key={index} className="lg:w-110">
                    <div className="flex items-center  gap-4 py-4">
                      <div className="p-2 bg-gray-50 rounded-full shrink-0">
                        {item.icon}
                      </div>
                      <Typography sx={{ fontSize: { lg: 20 } }} className="text-gray-700 text-sm md:text-base font-medium">
                        {item.text}
                      </Typography>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-350 m-auto w-[90%] py-15">
          <h1 className="text-[30px] lg:text-[40px] mb-8">План <span className="text-[#EFA359]">Посёлка</span></h1>
          <img className="hidden lg:block" src={img1} alt="" />
          <img className="lg:hidden" src={img2} alt="" />
        </section>

        <section className="max-w-350 m-auto w-[90%]">
          <div className="flex flex-wrap items-baseline gap-x-4 mb-8">
            <Typography variant="h3" sx={{ fontSize: { lg: 40, xs: 30 } }} className="font-bold text-black uppercase tracking-tight">
              ТРАНСПОРТНАЯ
            </Typography>
            <Typography variant="h4" sx={{ fontSize: { lg: 40, xs: 25 } }} className="italic font-light uppercase tracking-tight" sx={{ color: '#E07B3F' }}>
              ДОСТУПНОСТЬА
            </Typography>
          </div>
          <div className="flex items-center justify-between">
            <Typography sx={{ fontSize: { lg: 24 } }} className="text-gray-500 text-sm leading-relaxed">
              <span className="text-[#E07B3F] font-semibold uppercase">IZUMRUDNY VILLAGE</span> расположен в Приволжском районе Казани, по соседству с жилым комплексом Изумрудный. Рядом есть все для комфортной жизни.
            </Typography>
            <Typography sx={{ fontSize: { lg: 24 }, display: { lg: "block", xs: "none" } }} className="text-gray-500 text-sm leading-relaxed">
              Хорошая транспортная и пешеходная доступность, социальная и инженерная инфраструктура: детские сады, школы, административные учреждения.
            </Typography>
          </div>
          <div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {timeStats.map((stat, index) => (
                <div key={index} className="flex flex-col items-center md:items-center">
                  <div className="flex items-baseline gap-2">
                    <Typography sx={{ fontSize: { lg: "100px", xs: "60px" }, color: '#E07B3F', lineHeight: 0.5 }} className="text-6xl font-bold" >
                      {stat.time}
                    </Typography>
                    <Typography className="text-4xl font-bold" sx={{ color: '#E07B3F', fontSize: { lg: "100px", xs: "60px" }, textAlign: "center" }}>
                      мин
                    </Typography>
                  </div>
                  <div className="w-full h-px bg-gray-200 my-4" />
                  <Typography className="text-black text-sm font-medium uppercase tracking-wide text-center">
                    {stat.label}
                  </Typography>
                </div>
              ))}
            </div>
          </div>
          <div>
            <Location />
          </div>

          <div>
            <img className="mt-5 hidden lg:block" src={logo} alt="" />
            <img className="mt-5 lg:hidden" src={logo1} alt="" />
          </div>
        </section>

        <section className="pt-15">
          <div className="max-w-350 m-auto w-[90%]">
            <h1 className="lg:text-[40px] text-[30px]">Галерея<span className="text-[#EFA359]">построенных домов</span></h1>
          </div>
          <Swipers />
        </section>

        <section className="py-8 font-sans max-w-350 m-auto w-[90%]">
          <div className="flex gap-2 items-baseline mb-6">
            <Typography variant="h5" component="span" className="" sx={{ color: "#E07B3F" }}>Популярные</Typography>
            <Typography variant="h5" component="span" className="">Проекты</Typography>
          </div>
          <div className="flex items-center justify-between flex-wrap gap-5">
            {projects.map((project) => (
              <Card key={project.id} elevation={0} sx={{ borderRadius: 0 }} className="border lg:w-100 w-full border-gray-200 overflow-hidden">
                <img className="h-100 w-full" src={project.image} alt="" />
                <CardContent className="px-3 py-3">
                  <Typography variant="body2" className="font-semibold text-gray-900 mb-0.5">{project.title}</Typography>
                  <Typography variant="caption" className="text-gray-400 block">{project.subtitle}</Typography>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <Section />
        </section>

        <section>
          <Section1 />
        </section>

        <section>
          <Map />
        </section>
      </main>
    </>
  )
}

export default IzumrudnyVillage