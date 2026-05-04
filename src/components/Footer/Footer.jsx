import { useTranslation } from "react-i18next";
import logo from "../../assets/img/windom logo 3-2.png"
import social from "../../assets/img/иконки2.png"
import Button from '@mui/material/Button';
import { Mail } from "lucide-react";


const Footer = () => {
  const { t } = useTranslation();

  return (
    <>
      <footer className="text-white bg-[#323232] py-10">
        <div className="max-w-350 m-auto w-[90%]">
          <div className=" flex justify-between">

            <div>
              <div className="w-50 hidden lg:block">
                <p className="text-[25px] font-bold">{t("aboutCompany")}</p>
                <hr className="w-full border-2 text-[#EFA35A] mb-8" />
                <div className="flex flex-col gap-2">
                  <p className="text-[18px]">{t("home")}</p>
                  <p className="text-[18px]">{t("ourTeam")}</p>
                  <p className="text-[18px]">{t("media")}</p>
                  <p className="text-[18px]">{t("reviews")}</p>
                  <p className="text-[18px]">{t("news")}</p>
                  <p className="text-[18px]">{t("contacts")}</p>
                </div>
              </div>
            </div>
            <div>
              <div className="w-50  hidden lg:block">
                <p className="text-[25px] font-bold">{t("projects")}</p>
                <hr className="w-full border-2 text-[#EFA35A] mb-8" />
                <div className="flex flex-col gap-2">
                  <p className="text-[18px]">{t("izumrudnyVillage")}</p>
                  <p className="text-[18px]">{t("iqClub")}</p>
                  <p className="text-[18px]">{t("allProjects")}</p>
                </div>
              </div>
            </div>
            <div>
              <div className="w-50  hidden lg:block">
                <p className="text-[25px] font-bold">{t("mortgage")}</p>
                <hr className="w-full border-2 text-[#EFA35A] mb-8" />
                <div className="flex flex-col gap-2">
                  <p className="text-[18px]">{t("mortgageLoans1")}</p>
                  <p className="text-[18px]">{t("forFamilies")}</p>
                  <p className="text-[18px]">{t("militaryMortgage")}</p>
                  <p className="text-[18px]">{t("stateSupport2023")}</p>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center lg:flex-col lg:gap-0 gap-15 mb-5 lg:mb-0">
                <img className="w-15 lg:w-58" src={logo} alt="" />
                <img className="lg:mt-5" src={social} alt="" />
              </div>
            </div>
          </div>
          <div className="flex items-center flex-wrap justify-between mt-5">
            <p className="lg:block hidden">{t("privacyPolicy")}</p>
            <Button variant="outlined" sx={{ color: "white", borderColor: "white", py: 2, px: 3 }} startIcon={<Mail />} >{t("email1")}</Button>
            <p className="lg:hidden mt-5">{t("privacyPolicy")}</p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer