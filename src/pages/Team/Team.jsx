import rectangle from "../../assets/img/Rectangle 125.png"
import rectangle1 from "../../assets/img/Rectangle 135.png"
import rectangle2 from "../../assets/img/Rectangle 126.png"
import rectangle3 from "../../assets/img/Rectangle 92-1.png"
import TeamCard from "../../components/shared/TeamCard"

const Team = () => {
  return (
    <>
      <main>
        <section className=" mb-12" >
          <div className="px-4 md:px-12 mb-6">
            <div className="max-w-350 m-auto mt-10 w-[90%] lg:w-full">
              <h3 className="font-bold uppercase text-2xl md:text-4xl flex gap-3">
                <span className="text-black">НАША</span>
                <span className="text-[#EFA359]">КОМАНДА</span>
              </h3>
            </div>
          </div>
          <div className="w-full lg:bg-[#EFA359] py-4 px-4 md:px-12">
            <div className="max-w-350 m-auto w-[90%] lg:w-full">
              <p className="lg:text-white text-sm md:text-lg leading-relaxed lg:text-[30px] text-[22px]">
                <span className="font-extrabold text-[23]">WIN DOM</span> — это люди, разделяющие красоту и комфорт загородной жизни.
              </p>
            </div>
          </div>
        </section>

        <section className="max-w-350 m-auto w-[90%] lg:py-10">
          <div>
            <p className="lg:w-250 lg:text-[30px] text-[15px] leading-8">Наши менеджеры помогут разобраться, какой дом подойдет именно вам. Подберут технологию строительства и готовый типовой проект. Или разработают индивидуальное решение по вашему запросу.</p>
            <div className="flex items-center  justify-between lg:-mt-21">
              <div className="flex items-center flex-wrap gap-5 py-5">
                <div className="flex items-center">
                  <img className="w-38.25 lg:w-65.75" src={rectangle} alt="" />
                  <div className="mt-30">
                    <p className="lg:w-54 lg:text-[40px] font-bold leding-5 lg:leading-10 pl-3">Игорь <br /> захаров</p>,
                    <div className="bg-[#EFA359] py-2 pl-3 pr-10 w-fit">
                      <p className="text-white lg:text-[27px] leading-5 lg:leading-8">Руководитель <br /> проекта</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <img className="w-38.25 lg:w-65.75" src={rectangle2} alt="" />
                  <div className="mt-30">
                    <p className="lg:w-54 lg:text-[40px] font-bold leading-5 lg:leading-10 pl-3">луиза <br /> назипова</p>,
                    <div className="bg-[#EFA359] py-2 pl-3 pr-10 w-fit">
                      <p className="text-white lg:text-[27px] leading-5 lg:leading-8">Главный <br /> архитектор</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <img className="hidden lg:block" src={rectangle1} alt="" />
              </div>
            </div>
          </div>
        </section>

        <section className="lg:bg-[#EFA359] mt-10 my-15 lg:relative lg:my-40 lg:h-220">
          <div className="bg-white max-w-315 m-auto w-[90%] lg:absolute lg:left-35  lg:-top-13">
            <TeamCard />
          </div>
        </section>

        <section className="max-w-350 m-auto w-[90%] lg:py-10">
          <div>
            <p className="lg:w-250 lg:text-[30px] text-[15px] leading-8 lg:ml-97">Наши менеджеры помогут разобраться, какой дом подойдет именно вам. Подберут технологию строительства и готовый типовой проект. Или разработают индивидуальное решение по вашему запросу.</p>
            <div className="flex items-center  justify-between lg:-mt-21">
              <div>
                <img className="hidden lg:block" src={rectangle1} alt="" />
              </div>
              <div className="flex items-center flex-wrap gap-5 py-5">
                <div className="flex items-center">
                  <img className="w-38.25 lg:w-65.75" src={rectangle} alt="" />
                  <div className="mt-30">
                    <p className="lg:w-54 lg:text-[40px] font-bold leding-5 lg:leading-10 pl-3">Расул <br /> мухарямов</p>,
                    <div className="bg-[#EFA359] py-2 pl-3 pr-10 w-fit">
                      <p className="text-white lg:text-[27px] leading-5 lg:leading-8">Заместитель <br /> руководителя <br /> проекта</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <img className="w-38.25 lg:w-65.75" src={rectangle2} alt="" />
                  <div className="mt-30">
                    <p className="lg:w-54 lg:text-[40px] font-bold leading-5 lg:leading-10 pl-3">дмитрий <br /> ваганов</p>,
                    <div className="bg-[#EFA359] py-2 pl-3 pr-10 w-fit">
                      <p className="text-white lg:text-[27px] leading-5 lg:leading-8">Заместитель <br /> руководителя <br /> проекта</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default Team