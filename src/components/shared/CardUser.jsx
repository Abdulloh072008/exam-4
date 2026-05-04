import Button from "@mui/material/Button";
import rectangle from "../../assets/img/Rectangle 147-2.png"

const CardUser = ({name,about,style}) => {
  return (
    <section className={`${style} border bg-gray-100 w-170 border-gray-200`}>
      <div className="flex flex-col md:flex-row">

        <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
          <h1 className="font-bold uppercase text-[20px] md:text-[40px] text-black">
            {name}
          </h1>

          <p className="mt-4 text-gray-600 text-[14px] md:text-[23px] leading-8">
            {about}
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

        <div className="w-full md:w-1/2 h-75 md:h-auto">
          <img
            src={rectangle}
            alt="mortgage"
            className="w-full h-140 object-cover"
          />
        </div>

      </div>
    </section>
  );
};

export default CardUser;
