import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import { Menu, Phone, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import NavList from "../shared/NavList"
import logo from "../../assets/img/windom logo 4-2.png"
import frame from "../../assets/img/Frame 101.png"



export default function AnchorTemporaryDrawer() {
    const [state, setState] = React.useState({
        right: false,
    });

    const toggleDrawer = (anchor, open) => (event) => {
        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }

        setState({ ...state, [anchor]: open });
    };

    const list = (anchor) => (
        <Box
            sx={{ width: anchor === 'top' || anchor === 'bottom' ? 'auto' : 400, px: 4 }}
            role="presentation"
            onClick={toggleDrawer(anchor, false)}
            onKeyDown={toggleDrawer(anchor, false)}
        >
            <List className='flex flex-col gap-5'>
                <div className='flex items-center justify-between'>
                    <div>
                        <Link to="/">
                            <img src={logo} alt="logo" />
                        </Link>
                    </div>
                    <X  />
                </div>

                <div className="mt-4">
                    <NavList  />
                </div>

                <div className="flex items-start gap-4 lg:items-center flex-col lg:flex-row lg:gap-15 mt-20">
                    <div className="flex items-center gap-3">
                        <Phone className=" lg:block" color="#EFA35A" size={27} />
                        <Phone className="hidden lg:hidden" size={27} />
                        <p className="text-[18px]  lg:block">+7 (962) 555-25-25</p>
                    </div>
                        <img src={frame} alt="" />
                    <Button variant="outlined" sx={{ color: 'black', borderColor: '#f7a861', borderRadius: 0, textTransform: 'none', padding: '10px 30px', display: { lg: "block" }, '&:hover': { borderColor: '#f7a861', backgroundColor: 'rgba(247, 168, 97, 0.04)' } }}>
                        Заказать звонок
                    </Button>
                </div>
            </List>
        </Box>
    );

    return (
        <div>
            {['right'].map((anchor) => (
                <React.Fragment key={anchor}>
                    <Menu onClick={toggleDrawer(anchor, true)} size={27} />
                    <Drawer
                        anchor={anchor}
                        open={state[anchor]}
                        onClose={toggleDrawer(anchor, false)}
                    >
                        {list(anchor)}
                    </Drawer>
                </React.Fragment>
            ))}
        </div>
    );
}
