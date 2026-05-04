import { useTranslation } from "react-i18next";
import Taps from "../../components/shared/Taps"

const Media = () => {
      const { t } = useTranslation();
  
  return (
    <>
      <main>
        <section className="max-w-350 m-auto w-[90%] py-10 pb-40">
          <h1 className="text-[30px] lg:text-[60px]">{t("news1")}</h1>
          <div >
            <Taps style={{ display: "none" }} />
          </div>
        </section>
      </main>
    </>
  )
}

export default Media