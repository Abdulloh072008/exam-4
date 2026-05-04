import React from 'react'
import { useTranslation } from 'react-i18next';
import { ChevronLeft } from "lucide-react";
import Cardsnews from "../../components/shared/Cardsnews";
import Description from "../../components/shared/Description";
import Description1 from '../../components/shared/Description1';


const MediaStatus = () => {
    const { t } = useTranslation();

    return (
        <main>
            <section className="max-w-350 m-auto w-[90%]">
                <div className='flex items-center gap-3'>
                    <h1 className="text-[30px] lg:text-[60px] mt-10 text-[#EFA359]">{t("media1")}</h1>
                    <h1 className="text-[30px] lg:text-[60px] mt-10">{t("aboutUs")}</h1>
                </div>
                <div className="flex items-center justify-between ">
                    <div className="lg:flex items-center gap-3 text-[#EFA359] hidden">
                        <ChevronLeft size={15} />
                        <p>{t("backToMedia")}</p>
                    </div>
                    <div className="flex items-center lg:ml-0 ml-40 gap-3 text-[25px] lg:text-[35px]">
                        <p>{t("other")}</p>
                        <p className="text-[#EFA359]">{t("news2")}</p>
                    </div>
                </div>
            </section>

            <section className="max-w-350 m-auto w-[90%] flex flex-col lg:flex-row py-10 pb-50">
                <div>
                    <Description1 />
                </div>
                <div>
                    <Cardsnews />
                </div>
            </section>
        </main>
    )
}

export default MediaStatus
