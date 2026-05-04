import * as React from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Selectlangaug from './Selectlanguag';
import { Typography } from '@mui/material';

let projects = [
    { path: "/izumrudnyvillage", title: "Изумрудный Village" },
    { path: "/iqclub", title: "IQ CLUB" },
    { path: "/usady", title: "Усады" },
    { path: "/winterhill", title: "Зимняя горка" },
    { path: "/konstantinovka", title: "Константиновка" }
];

let houses = [
    { path: "/singlestory", title: "Одноэтажные" },
    { path: "/twostory", title: "Двухэтажные" },
    { path: "/townhouses", title: "Таунхаусы" },
    { path: "/allhouses", title: "Все дома" }
];

let company = [
    { path: "/team", title: "Команда" },
    { path: "/media", title: "СМИ о нас" },
    { path: "/news", title: "Новости" },
];

export default function HeaderNav() {
    const [anchorProjects, setAnchorProjects] = React.useState(null);
    const openProjects = Boolean(anchorProjects);

    const [anchorHouses, setAnchorHouses] = React.useState(null);
    const openHouses = Boolean(anchorHouses);

    const [anchorCompany, setAnchorCompany] = React.useState(null);
    const openCompany = Boolean(anchorCompany);

    return (
        <div className='flex-col flex lg:flex-row lg:items-center lg:gap-10 gap-2' >

            <Typography
                onClick={(e) => setAnchorProjects(e.currentTarget)}
                sx={{ color: "black", display:'flex ', alignItems:"center", gap:1,cursor:"pointer",fontWeight:{xs:700}}}
            >
                Наши проекты
                <ChevronDown size={14} />
            </Typography>

            <Menu
                anchorEl={anchorProjects}
                open={openProjects}
                onClose={() => setAnchorProjects(null)}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left"
                }}
                transformOrigin={{
                    vertical: "top",
                    horizontal: "left"
                }}
            >
                {projects.map((item, i) => (
                    <MenuItem
                        key={i}
                        onClick={() => setAnchorProjects(null)}
                        component={Link}
                        to={item.path}
                    >
                        {item.title}
                    </MenuItem>
                ))}
            </Menu>

            <Typography
                onClick={(e) => setAnchorHouses(e.currentTarget)}
                sx={{ color: "black", display:'flex ', alignItems:"center", gap:1,cursor:"pointer",fontWeight:{xs:700}}}
            >
                Дома
                <ChevronDown size={14} />
            </Typography>

            <Menu
                anchorEl={anchorHouses}
                open={openHouses}
                onClose={() => setAnchorHouses(null)}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left"
                }}
                transformOrigin={{
                    vertical: "top",
                    horizontal: "left"
                }}
            >
                {houses.map((item, i) => (
                    <MenuItem
                        key={i}
                        onClick={() => setAnchorHouses(null)}
                        component={Link}
                        to={item.path}
                    >
                        {item.title}
                    </MenuItem>
                ))}
            </Menu>

            <Link className='font-bold' to={"/mortgage"}>
                Ипотека
            </Link>

            <Typography
                onClick={(e) => setAnchorCompany(e.currentTarget)}
                 sx={{ color: "black", display:'flex ', alignItems:"center", gap:1,cursor:"pointer",fontWeight:{xs:700}}}
            >
                Компания
                <ChevronDown size={14} />
            </Typography>

            <Menu
                anchorEl={anchorCompany}
                open={openCompany}
                onClose={() => setAnchorCompany(null)}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left"
                }}
                transformOrigin={{
                    vertical: "top",
                    horizontal: "left"
                }}
            >
                {company.map((item, i) => (
                    <MenuItem
                        key={i}
                        onClick={() => setAnchorCompany(null)}
                        component={Link}
                        to={item.path}
                    >
                        {item.title}
                    </MenuItem>
                ))}
            </Menu>

            <Link className='font-bold' to={"/contacts"}>
                Контакты
            </Link>

            
            <div className='hidden lg:block'>
              <Selectlangaug />
            </div>

        </div>
    );
}