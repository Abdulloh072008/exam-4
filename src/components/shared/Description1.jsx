import { Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next';
import frame from "../../assets/img/Frame 101-3.png"
import logo from "../../assets/img/лого 1.png"
import rectangel121 from "../../assets/img/Rectangle 121.png"
import rectangel122 from "../../assets/img/Rectangle 122-4.png"

const Description1 = () => {
    const { t } = useTranslation();

    return (
        <>
            <div className='lg:w-240 border border-[#EFA35A] p-5'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-3'>
                        <Clock color='#EFA35A' size={20} />
                        <p>{t("date2")}</p>
                    </div>
                    <img src={logo} alt="" />
                </div>
                <div className='flex flex-col gap-5'>
                    <h1 className='lg:w-212.25 text-[20px] lg:text-[40px] font-bold'>{t("title17")}</h1>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("intro")}</h1>
                    <img src={rectangel121} alt="" />
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px] font-medium'>{t("sectionTitle")}</h1>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("sectionText1")}</h1>
                
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("sectionText2")}</h1>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("location")}</h1>
                    <img src={rectangel122} alt="" />
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("developer")}</h1>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("features")}</h1>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("benefits")}</h1>
                    <div className='flex mt-10 flex-col lg:flex-row gap-5'>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[35px] text-[20px] font-bold'>{t("share")}</h1>
                        <img className='w-53.75' src={frame} alt="" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Description1
