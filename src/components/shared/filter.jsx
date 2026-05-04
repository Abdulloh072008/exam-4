import { Button, Slider, Select, MenuItem, FormControl } from '@mui/material';

const Filter = () => {
  return (
    <div className="w-full max-w-155.5 p-6 bg-white font-sans text-[#1C1C2E]">
      <h2 className="text-2xl font-bold uppercase mb-8 tracking-wide">ИПОТЕКА</h2>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-semibold mb-2">Вид недвижимости</label>
          <FormControl fullWidth size="small">
            <Select defaultValue="Все" sx={{ borderRadius: 0, bgcolor: '#F7F7F7', '& fieldset': { border: 'none' } }}>
              <MenuItem value="Все">Все</MenuItem>
            </Select>
          </FormControl>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-2">Проект</label>
          <FormControl fullWidth size="small">
            <Select defaultValue="Все" sx={{ borderRadius: 0, bgcolor: '#F7F7F7', '& fieldset': { border: 'none' } }}>
              <MenuItem value="Все">Все</MenuItem>
            </Select>
          </FormControl>
        </div>
      </div>
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2">Вид ипотеки</label>
        <FormControl fullWidth size="small">
          <Select defaultValue="Все" sx={{ borderRadius: 0, bgcolor: '#F7F7F7', '& fieldset': { border: 'none' } }}>
            <MenuItem value="Все">Все</MenuItem>
          </Select>
        </FormControl>
      </div>
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2">Стоимость</label>
        <div className="relative">
          <input type="text" defaultValue="3 000 000 ₽" className="w-full bg-[#F7F7F7] p-3 pt-4 font-bold outline-none" />
          <Slider defaultValue={3000000} max={10000000} sx={{ position: 'absolute', bottom: -10, left: 0, color: '#E8961E', padding: 0, '& .MuiSlider-thumb': { bgcolor: 'white', border: '1px solid #E8961E' }, '& .MuiSlider-track': { border: 'none' }, '& .MuiSlider-rail': { bgcolor: '#ddd' } }} />
        </div>
      </div>
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2">Первоначальный взнос</label>
        <div className="relative">
          <input type="text" defaultValue="2 000 000 ₽" className="w-full bg-[#F7F7F7] p-3 pt-4 font-bold outline-none" />
          <Slider defaultValue={2000000} max={5000000} sx={{ position: 'absolute', bottom: -10, left: 0, color: '#E8961E', padding: 0, '& .MuiSlider-thumb': { bgcolor: 'white', border: '1px solid #E8961E' } }} />
        </div>
      </div>
      <div className="mb-8">
        <label className="block text-sm font-semibold mb-2">Ежемесячный платёж</label>
        <div className="relative">
          <input type="text" defaultValue="60 000 ₽" className="w-full bg-[#F7F7F7] p-3 pt-4 font-bold outline-none" />
          <Slider defaultValue={60000} max={200000} sx={{ position: 'absolute', bottom: -10, left: 0, color: '#E8961E', padding: 0, '& .MuiSlider-thumb': { bgcolor: 'white', border: '1px solid #E8961E' } }} />
        </div>
      </div>
      <Button variant="contained" fullWidth disableElevation sx={{ bgcolor: '#E8961E', color: 'white', borderRadius: 0, py: 1.5, textTransform: 'none', fontSize: '1rem', '&:hover': { bgcolor: '#d48517' } }}>Рассчитать платёж</Button>
    </div>
  );
};

export default Filter;