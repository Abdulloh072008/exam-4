import { useTranslation } from "react-i18next";
import img from "../../assets/img/ночь.png"
import rectangle from "../../assets/img/Rectangle 64.png"
import rectangle1 from "../../assets/img/Rectangle 67.png"
import Swipers from "../../components/shared/Swipers";
import { Box, Typography, Button, TextField, Stack } from '@mui/material';
import Tagess from "../../components/shared/Tagess";
import rectangele79 from "../../assets/img/Rectangle 79.png"
import Cardss from "../../components/shared/Cards";
import { ChevronRight, MoveRight, Play } from "lucide-react";
import Logics from "../../components/Logics/Logics";
import Card from "../../components/shared/Card";
import Cardcompany from "../../components/shared/Cardcompany";
import Map from "../../components/shared/Map";
import bg from "../../assets/img/Rectangle 37.png"


const Home = () => {
  const { t } = useTranslation();


  const stats = [
    { number: "10", text: t("experienceYears"), width: "w-[220px]" },
    { number: "1051", text: t("landArea"), width: "w-[250px]" },
    { number: "5063", text: t("happyOwners"), width: "w-[220px]" },
  ]

  const textFieldStyles = {
    flex: 1,
    '& .MuiOutlinedInput-root': {
      color: 'white',
      backgroundColor: 'rgba(30, 30, 30, 0.6)',
      borderRadius: 0,
      '& fieldset': { borderColor: '#EFA359', borderWidth: '1px', borderRadius: 0 },
      '&:hover fieldset': { borderColor: '#EFA359' },
      '&.Mui-focused fieldset': { borderColor: '#EFA359' },
    },
    '& .MuiInputLabel-root': { color: 'rgba(255, 255, 255, 0.7)' },
    '& .MuiInputLabel-root.Mui-focused': { color: '#EFA359' },
  };

  return (
    <>
      <main>
        <section  className="bg-center bg-cover" style={{ backgroundImage: `url(${bg})` }}>
          <div className="text-white max-w-350 m-auto w-[90%] py-10 lg:pt-30">
            <div className="flex items-end justify-between">
              <div >
                <div className="flex flex-col gap-0">
                  <h1 className="lg:text-[40px]">{t("company")}</h1>
                  <h1 className="text-[60px] lg:text-[200px] text-[#EFA359] font-bold">{t("brand")}</h1>
                </div>
                <h1 className="lg:text-[32px] lg:w-142.25">{t("description")}</h1>
                <div className="flex items-center gap-5 mt-10">
                  <Button variant="contained" sx={{ color: 'white', borderRadius: 0, textTransform: 'none', padding: '10px 30px', background: "#EFA359" }}>
                    {t("more")}
                  </Button>
                  <Button variant="outlined" sx={{ color: 'white', borderColor: '#f7a861', borderRadius: 0, textTransform: 'none', padding: '10px 30px', display: { lg: "block", xs: "none" }, '&:hover': { backgroundColor: 'rgba(247, 168, 97, 0.04)' } }}>
                    {t("question")}
                  </Button>
                </div>
              </div>
              <div className="hidden lg:block">
                <Stack direction="row" alignItems="center" spacing={2} sx={{ cursor: 'pointer', position: "relative", width: { lg: 329 } }}>
                  <Box className="play-circle" sx={{ width: 130, height: 130, borderRadius: '50%', backgroundColor: '#D8AA7E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Play fill="white" color="white" size={32} style={{ marginLeft: '4px' }} />
                  </Box>
                  <Typography sx={{ color: 'white', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, position: "absolute", right: 70, top: 53 }}>
                    {t('watchVideo')}
                  </Typography>
                </Stack>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-350 m-auto lg:w-[90%] w-[60%] py-10">
          <div className=" mx-auto flex flex-wrap justify-between gap-5">
            {stats.map((item, index) => (
              <div key={index} className="flex flex-col items-center ">
                <h2 className="text-[60px] lg:text-[80px] font-bold text-[#EFA359] leading-none">
                  {item.number}
                </h2>
                <hr className="w-full boder-2 border-[#EFA359] my-4" />
                <p className={`text-gray-600 text-[20px] lg:text-[25px] leading-tight lg:w-100`}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className=" py-10 px-6">
          <div className="max-w-350 mx-auto w-[90%] relative flex flex-col md:flex-row items-center gap-10">

            <div>
              <h2 className="text-orange-500 mb-5 text-[30px] lg:text-[46px] font-semibold">
                {t("aboutTitle")}
              </h2>

              <p className="mb-4 lg:text-[30px]">
                {t("aboutDescription1")}
              </p>

              <p className="mb-4 lg:text-[30px]">
                {t("aboutDescription2")}
              </p>

              <p className="mb-4 lg:text-[30px]">
                {t("aboutDescription3")}
              </p>
            </div>

            <div className=" p-3 flex justify-center items-center w-full md:w-auto">
              <img
                src={rectangle}
                alt="House"
                className="lg:max-w-150 max-w-97 h-auto"
              />
            </div>

            <div>
              <img className="absolute lg:w-140 w-80 h-70 right-0 lg:h-100 top-96 lg:right-18 lg:top-18 -z-1" src={rectangle1} alt="" />
            </div>

          </div>
        </section>

        <section className="py-10 px-4 max-w-350 mx-auto overflow-hidden">
          <div className="flex flex-col gap-8">
            <h2 className="text-[32px] lg:text-[48px] uppercase font-bold flex flex-wrap gap-3">
              <span className="text-[#000000]">{t("architectureTitle")}</span>
              <span className="text-[#EFA359] ml-auto lg:ml-0">{t("Architecture")}</span>
            </h2>
            <div className="relative w-full">
              <img src={img} alt="Architecture" className="w-full h-full object-cover" />
              <div className="absolute top-0 -right-5 -bottom-5 left-[50%] border-t border-r border-[#EFA359]  hidden lg:block" />
              <div className="absolute -top-5 -left-5 bottom-[50%] right-full border-l border-b border-[#EFA359]  hidden lg:block" />
            </div>
            <div className="lg:w-[60%] ml-auto">
              <p className="text-[16px] lg:text-[30px] leading-relaxed text-[#333333]">
                {t("architectureDescription")}
              </p>
            </div>
          </div>
        </section>

        <section>
          <Swipers />
        </section>

        <section className="max-w-350 m-auto w-[90%] py-10">
          <Typography variant="h4" sx={{ fontWeight: 500, mb: 4, display: 'flex', gap: 1 }}>{t('projectsTitle1')} <Box component="span" sx={{ color: '#f2a96d' }}>{t('projectsTitle2')}</Box></Typography>

          <Tagess />

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
            <Button variant="outlined" sx={{ px: 8, py: 1.5, borderColor: '#f2a96d', color: '#333', textTransform: 'none', '&:hover': { borderColor: '#e1985c', bgcolor: '#fffaf5' } }}>{t('projectsButton')}</Button>
          </Box>
        </section>

        <section className="bg-center bg-cover" style={{ backgroundImage: `url(${rectangele79})` }}>
          <div>
            <Box className="relative w-full min-h-100 flex items-center justify-center bg-cover bg-center py-16 px-4" sx={{ backgroundImage: ` url("")` }}>
              <Box className="w-full max-w-5xl flex flex-col items-center text-center">
                <Typography variant="h3" sx={{ color: 'white', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: { xs: '1.75rem', md: '2.5rem' }, mb: 6, fontFamily: '"Montserrat", sans-serif' }}>
                  {t('title')}
                  <Box component="span" sx={{ color: '#E8961E', fontStyle: 'italic' }}>{t('Catalog')}</Box>
                  {t("OurProject")}
                </Typography>
                <Stack direction={{ xs: 'column', md: 'row' }} className="w-full" sx={{ gap: { xs: 2, md: 2 }, justifyContent: 'center', alignItems: 'stretch' }}>
                  <TextField label={t('formLabelName')} variant="outlined" placeholder={t('name')} sx={textFieldStyles} />
                  <TextField label={t('formLabelEmail')} variant="outlined" placeholder={t('email')} sx={textFieldStyles} />
                  <Button variant="contained" disableElevation sx={{ backgroundColor: '#E8961E', color: 'white', borderRadius: 0, px: 15, py: { xs: 2, md: 0 }, fontSize: '1rem', fontWeight: 600, textTransform: 'none', '&:hover': { backgroundColor: '#d18516' } }}>
                    {t('download')}
                  </Button>
                </Stack>
              </Box>
            </Box>
          </div>
        </section>

        <section className="max-w-350 m-auto">
          <Box component="section" className="py-12 px-4  " >
            <Box className="">
              <Typography variant="h3" sx={{ fontWeight: 800, color: 'black', textTransform: 'uppercase', textAlign: { xs: "center", lg: "start" }, fontSize: { xs: '1.75rem', md: '2.5rem' }, lineHeight: 1.2 }}>
                {t('title1')} <Box component="span" sx={{ color: '#E8961E', fontStyle: 'italic' }}>{t('title2')}</Box> <br className="lg:hidden block " /> <span className="lg:ml-0 ml-30">{t('title3')}</span>
              </Typography>
              <Typography variant="body1" sx={{ color: '#6b7280', mt: 2, maxWidth: '800px' }}>{t('subtitle')}</Typography>
            </Box>
          </Box>
          <Cardss />
        </section>

        <section className="max-w-350 m-auto w-[90%] py-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center  gap-3">
              <h1 className="text-[30px] lg:text-[46px]">{t("title4")}</h1>
              <h1 className="text-[#EFA359] text-[30px] lg:text-[46px]">{t("title5")}</h1>
            </div>
            <MoveRight color="#EFA359" size={50} />
          </div>
          <div className="flex items-center flex-col lg:flex-row gap-5 justify-between mt-12">
            <p className="lg:text-[26px] lg:w-151.5 font">{t("subtitle1")}</p>
            <p className="lg:text-[26px] lg:w-216.75">{t("description1")}</p>
          </div>

          <div className="mt-5">
            <Logics />
          </div>
        </section>

        <section>
          <Card />
        </section>

        <section className="max-w-350 m-auto w-[90%] py-10">
          <div className="flex items-center justify-between">
            <div className="flex flex-col lg:flex-row lg:items-center gap-3">
              <h1 className="text-[30px] lg:text-[48px] font-bold">{t("title10")}</h1>
              <h1 className="text-[30px] lg:text-[48px] text-[gray] ml-40 lg:text-start lg:ml-0 font-bold">{t("titl11")}</h1>
            </div>
            <div className="lg:flex items-center gap-3 hidden">
              <Button endIcon={<ChevronRight size={20} />} variant="outlined" sx={{ borderColor: '#F7D1AC', color: "black", py: 2, px: 5 }}>{t("allNews")}</Button>
            </div>
          </div>
          <Cardcompany />
        </section>

        <section>
          <Map />
        </section>
      </main >
    </>
  )
}

export default Home
