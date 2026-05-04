
import rectangle3 from "../../assets/img/Rectangle 92-1.png"
import rectangle4 from "../../assets/img/Rectangle 92-2.png"
import rectangle5 from "../../assets/img/Rectangle 92-3.png"
import rectangle6 from "../../assets/img/Rectangle 92-4.png"
import rectangle7 from "../../assets/img/Rectangle 92-5.png"
import rectangle8 from "../../assets/img/Rectangle 92-6.png"


const data = [
  {
    name: "Анфиса Давыдова",
    role: "Руководитель отдела маркетинга",
    image: rectangle3,
  },
  {
    name: "Евгений Кабаков",
    role: "Руководитель отдела маркетинга",
    image: rectangle4,
  },
  {
    name: "Эльвира Сергеева",
    role: "Руководитель отдела маркетинга",
    image: rectangle5,
  },
  {
    name: "Игорь Смирнов",
    role: "Руководитель отдела маркетинга",
    image: rectangle6,
  },
  {
    name: "Иван Иванов",
    role: "Руководитель отдела маркетинга",
    image: rectangle7,
  },
  {
    name: "Лариса Федотова",
    role: "Руководитель отдела маркетинга",
    image: rectangle8,
  },
  {
    name: "Алексей Кузин",
    role: "Руководитель отдела маркетинга",
    image: rectangle3,
  },
  {
    name: "Николай Елистратов",
    role: "Руководитель отдела маркетинга",
    image: rectangle3,
  },
];

export default function ProfileCard() {
  return (
    <div className="flex justify-around flex-wrap ">
      {data.map((item, index) => (
        <div
          key={index}
          className="w-70  bg-white  font-sans relative"
        >
          <div className="">
            <img
              src={item.image}
              alt="profile"
              className=" h-105"
            />
          </div>

          <div className="p-4 text-center">
            <div className="bg-[white] flex flex-col items-center absolute left-10 bottom-14 mb-4" >
              <h2 className="font-semibold text-lg">{item.name}</h2>
              <p className="text-sm text-gray-500 mt-1 w-48">{item.role}</p>
            </div>

            <div className="flex gap-2 mt-4">
              <button className="flex-1 bg-orange-400 text-white py-2 rounded-lg hover:bg-orange-500 transition">
                Написать
              </button>
              <button className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition">
                Оставить отзыв
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

