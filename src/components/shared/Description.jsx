import { Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next';
import rectangle121 from "../../assets/img/Rectangle 121.jpg"
import frame from "../../assets/img/Frame 101-3.png"
import logo from "../../assets/img/лого 1.png"

const Description = () => {
    const { t } = useTranslation();

    return (
        <>
            <div className='lg:w-240 border border-[#EFA35A] p-5'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-3'>
                        <Clock color='#EFA35A' size={20} />
                        <p>{t("newsDate")}</p>
                    </div>
                    <img src={logo} alt="" />
                </div>
                <div className='flex flex-col gap-5'>
                    <h1 className='lg:w-212.25 text-[20px] lg:text-[40px] font-bold'>{t("newsTitle")}</h1>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("newsIntro")}</h1>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("newsParagraph1")}</h1>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("newsParagraph2")}</h1>
                    c                    <img src={rectangle121} alt="" />
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("newsParagraph4")}</h1>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("introText")}</h1>
                    <div>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] font-bold'>{t("reason1")}</h1>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] mt-2'>{t("reason11")}</h1>
                    </div>
                    <div>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] font-bold'>{t("reason2")}</h1>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] mt-2'>{t("reason12")}</h1>
                    </div>
                    <div>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] font-bold'>{t("reason3")}</h1>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] mt-2'>{t("reason13")}</h1>
                    </div>
                    <div>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] font-bold'>{t("reason4")}</h1>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] mt-2'>{t("reason14")}</h1>
                    </div>
                    <div>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] font-bold'>{t("reason5")}</h1>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] mt-2'>{t("reason15")}</h1>
                    </div>
                    <div>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] font-bold'>{t("reason6")}</h1>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] mt-2'>{t("reason16")}</h1>
                    </div>
                    <div>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] font-bold'>{t("reason7")}</h1>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] mt-2'>{t("reason17")}</h1>
                    </div>
                    <div>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] font-bold'>{t("reason8")}</h1>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] mt-2'>{t("reason18")}</h1>
                    </div>
                    <div>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] font-bold'>{t("reason9")}</h1>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] mt-2'>{t("reason19")}</h1>
                    </div>
                    <div>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] font-bold'>{t("reason10")}</h1>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[24px] mt-2'>{t("reason20")}</h1>
                    </div>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("offerText1")}</h1>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("offerText2")}</h1>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("offerList1")}</h1>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("offerList2")}</h1>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("offerList3")}</h1>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("offerList4")}</h1>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("offerList5")}</h1>
                    <h1 className='leading-7 lg:w-209.5 lg:text-[24px]'>{t("offerFree")}</h1>
                    <div className='flex mt-10 flex-col lg:flex-row gap-5'>
                        <h1 className='leading-7 lg:w-209.5 lg:text-[35px] text-[20px] font-bold'>{t("share")}</h1>
                        <img className='w-53.75' src={frame} alt="" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Description
