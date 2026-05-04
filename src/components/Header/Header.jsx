import { Link } from "react-router-dom"
import NavList from "../shared/NavList"
import logo from "../../assets/img/windom logo 4-2.png"
import { Phone } from "lucide-react"
import Button from '@mui/material/Button';
import bg from "../../assets/img/Rectangle 37.png"
import Drawers from "../shared/Drawers"



const Header = () => {


  return (
    <>
      <header>
        <nav className="bg-[#ffffff94]  sticky top-0">
          <div className="max-w-350 m-auto w-[90%]  py-3 flex items-center justify-between">

            <div>
              <Link to="/">
                <img src={logo} alt="logo" />
              </Link>
            </div>

            <div className="hidden lg:block">
              <NavList text={"Наши проекты"} />
            </div>

            <div className="flex items-center gap-15">
              <div className="flex items-center gap-3">
                <Phone className="hidden lg:block" color="#EFA35A" size={27} />
                <Phone className="lg:hidden" size={27} />
                <p className="text-[18px] hidden lg:block">+7 (962) 555-25-25</p>
                <div className=" lg:hidden">
                  <Drawers />
                </div>
              </div>
              <Button variant="outlined" sx={{ color: 'black', borderColor: '#f7a861', borderRadius: 0, textTransform: 'none', padding: '10px 30px', display: { lg: "block", xs: "none" }, '&:hover': { borderColor: '#f7a861', backgroundColor: 'rgba(247, 168, 97, 0.04)' } }}>
                Заказать звонок
              </Button>
            </div>
          </div>
        </nav>

        {/* <section className="text-white max-w-350 m-auto w-[90%] py-10 lg:pt-30">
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
        </section> */}


      </header>
    </>
  )
}

export default Header