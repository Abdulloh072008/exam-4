import { useTranslation } from "react-i18next";
import reactangle from "../../assets/img/Rectangle 95.png"
import reactangle1 from "../../assets/img/Rectangle 100.png"
import reactangle2 from "../../assets/img/Rectangle 97.png"
import reactangle3 from "../../assets/img/Rectangle 98.png"

const Cardcompany = () => {
    const { t } = useTranslation();

    return (
        <div className="flex items-center justify-between flex-wrap gap-5 mt-10">
            <div className="bg-cover bg-center w-226 lg:h-101 " style={{ backgroundImage: `url(${reactangle})` }}>
                <div className="lg:bg-linear-to-r from-[#00000072] t0-transparent bg-linear-to-t from-[#00000085] t0-transparent">
                    <div className="w-74 px-5 pb-5 p-74">
                        <p className="lg:text-[20px] text-white">{t("news1Title")}</p>
                        <p className="lg:text-[18px] text-[gray]">{t("news1Date")}</p>
                    </div>
                </div>
            </div>
            <div className="bg-cover bg-center lg:w-110 w-220 lg:h-101 " style={{ backgroundImage: `url(${reactangle1})` }}>
                <div className="lg:bg-linear-to-r from-[#00000072] t0-transparent bg-linear-to-t from-[#00000085] t0-transparent">
                    <div className="w-74 px-5 pb-5 pt-74">
                        <p className="lg:text-[20px] text-white">{t("news1Title")}</p>
                        <p className="lg:text-[18px] text-[gray]">{t("news1Date")}</p>
                    </div>
                </div>
            </div>
            <div className="bg-cover bg-center lg:w-110 w-220 lg:h-101 " style={{ backgroundImage: `url(${reactangle2})` }}>
                <div className="lg:bg-linear-to-r from-[#00000072] t0-transparent bg-linear-to-t from-[#00000085] t0-transparent">
                    <div className="w-74 px-5 pb-5 pt-74">
                        <p className="lg:text-[20px] text-white">{t("news1Title")}</p>
                        <p className="lg:text-[18px] text-[gray]">{t("news1Date")}</p>
                    </div>
                </div>
            </div>
            <div className="bg-cover bg-center lg:w-110 w-220 lg:h-101 " style={{ backgroundImage: `url(${reactangle3})` }}>
                <div className="lg:bg-linear-to-r from-[#00000072] t0-transparent bg-linear-to-t from-[#00000085] t0-transparent">
                    <div className="w-74 px-5 pb-5 pt-74">
                        <p className="lg:text-[20px] text-white">{t("news1Title")}</p>
                        <p className="lg:text-[18px] text-[gray]">{t("news1Date")}</p>
                    </div>
                </div>
            </div>
            <div className="bg-cover bg-center lg:w-110 w-220 lg:h-101 " style={{ backgroundImage: `url(${reactangle})` }}>
                <div className="lg:bg-linear-to-r from-[#00000072] t0-transparent bg-linear-to-t from-[#00000085] t0-transparent">
                    <div className="w-74 px-5 pb-5 pt-74">
                        <p className="lg:text-[20px] text-white">{t("news1Title")}</p>
                        <p className="lg:text-[18px] text-[gray]">{t("news1Date")}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cardcompany
