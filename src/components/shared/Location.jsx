import { Typography, Avatar } from '@mui/material';
import { CarFront } from 'lucide-react';
const Location = () => {
    const locations = [
        {  name: 'ТЦ Южный', time: '26 минут' },
        {  name: 'ТЦ Мега', time: '28 минут' },
        {  name: 'ТЦ Кольцо', time: '32 минуты' },
        {  name: 'ТЦ Парк Хаус', time: '45 минут' },
    ];
    return (
        <div className='hidden lg:block'>
            <div className="flex justify-center mt-5 gap-5 ">
                {locations.map((loc, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 lg:w-62.5 border border-[#EFA359] rounded-sm">
                        <Avatar
                            sx={{
                                bgcolor: '#E07B3F',
                                width: 24,
                                height: 24,
                                fontSize: '0.75rem',
                                fontWeight: 'bold'
                            }}
                        >
                            {loc.id}
                        </Avatar>
                        <div className="flex flex-col gap-1">
                            <Typography className="font-bold text-black text-sm uppercase tracking-tight">
                                {loc.name}
                            </Typography>
                            <div className="flex items-center gap-2">
                                <CarFront size={14} className="text-[#E07B3F]" />
                                <Typography className="text-gray-400 text-xs">
                                    {loc.time}
                                </Typography>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Location
