import { Button, Typography } from '@mui/material';
import { Check } from 'lucide-react';
import rectangle from "../../assets/img/Rectangle 195.png"
import rectangle1 from "../../assets/img/Rectangle 196.png"

const Section = () => {

    const checklist = [
        'Гостиная',
        '2 спальных комнаты',
        '3 ванные комнаты',
        '1 комната свободной планировки',
        'Детская комната',
    ];

    return (
        <section className="bg-white py-12 px-6 max-w-350 w-[90%] mx-auto font-sans">
            <div className="flex flex-wrap items-baseline gap-x-4 mb-12">
                <Typography variant="h3" className="font-bold text-black uppercase tracking-tight">
                    ПЛАНИРОВКИ
                </Typography>
                <Typography variant="h3" className="italic font-bold uppercase tracking-tight" sx={{ color: '#E07B3F' }}>
                    ТАУНХАУСОВ
                </Typography>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ">
                <div className="space-y-8">
                    <div className="space-y-4">
                        <Typography sx={{ fontSize: { lg: "27px" }, width: { lg: 511 } }} className=" text-base leading-relaxed">
                            Таунхаусы в коттеджном поселке Изумрудный Village представлены в двух вариантах планировки.
                        </Typography>
                        <Typography sx={{ fontSize: { lg: "27px" }, mt: 5 }} className="mt-5 text-base leading-relaxed">
                            В настоящий момент для продажи доступны площадью в 150 м²
                        </Typography>
                    </div>

                    <img
                        src={rectangle}
                        className="w-full h-full object-contain p-4 transition-opacity duration-300 lg:hidden"
                    />

                    <div className="space-y-4">
                        <Typography sx={{ fontSize: { lg: "23px" }.mb - 5 }} className=" font-bold text-black uppercase tracking-wider text-sm">
                            КАЖДЫЙ ТАУНХАУС ВКЛЮЧАЕТ В СЕБЯ:
                        </Typography>
                        <ul className="space-y-3">
                            {checklist.map((item, index) => (
                                <li key={index} className="flex items-center gap-3">
                                    <Check size={18} className="text-amber-500" />
                                    <Typography sx={{ fontSize: { lg: "20px" } }} className="text-black text-base">{item}</Typography>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <Button variant='outlined' sx={{ borderColor: "#EFA35A", px: 6, py: 1, color: "black" }}>Первый этаж
                            <br /> 75 м2</Button>
                        <Button variant='contained' sx={{ bgcolor: "#EFA35A", px: 6, py: 1, color: "white" }}>Второй этаж
                            <br /> 75 м2</Button>
                    </div>
                </div>

                <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-xl overflow-hidden transition-all duration-500">
                    <img
                        src={rectangle}
                        className="w-full h-full object-contain p-4 transition-opacity duration-300 hidden lg:block"
                    />
                    <img
                        src={rectangle1}
                        className="w-full h-full object-contain p-4 transition-opacity duration-300 hidden lg:block"
                    />
                </div>
            </div>
        </section>
    );
};

export default Section;