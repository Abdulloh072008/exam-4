import Button from '@mui/material/Button';



const Carduser1 = ({img}) => {
  return (
    <div>
      <div className={`flex flex-col md:flex-row bg-gray-100`}>

            <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
              <h1 className="font-bold uppercase text-[20px] md:text-[40px] text-black">
                ИПОТЕЧНЫЕ КРЕДИТЫ
              </h1>

              <p className="mt-4 text-gray-600 text-[14px] md:text-[28px] lg:leading-10">
                Выгодная ипотечная программа и специальные условия. Просто заполните анкету и получите одобрение. Всего один шаг, и дом — ваш. Ставка действует весь срок до 30 лет при сумме кредита до 100 млн рублей и первоначальном взносе от 13,7%.
              </p>

              <div className="mt-6">
                <Button
                  variant="outlined"
                  sx={{
                    borderColor: "#EFA359",
                    color: "#000",
                    borderRadius: "8px",
                    textTransform: "none",
                    padding: "6px 16px",
                    fontSize: "12px",
                  }}
                >
                  Рассчитать платёж
                </Button>
              </div>
            </div>

            <div className="w-full md:w-1/2 md:h-auto">
              <img
                src={img}
                alt="mortgage"
                className="w-full h-62.5 lg:h-120 object-cover"
              />
            </div>

          </div>
    </div>
  )
}

export default Carduser1
