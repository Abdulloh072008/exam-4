import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { useTranslation } from 'react-i18next';
import { Stack, Typography } from '@mui/material';
import rectangle2 from "../../assets/img/Rectangle 86.png"
import rectangle1 from "../../assets/img/Rectangle 88.png"
import rectangle3 from "../../assets/img/Rectangle 86-1.png"
import rectangle4 from "../../assets/img/Rectangle 88-1.png"
import { useMediaQuery, useTheme } from '@mui/material';
import rectangle from "../../assets/img/Rectangle 95.png"
import Rectangle5 from '../../assets/img/Rectangle 117.png';
import Rectangle6 from '../../assets/img/Rectangle 117-1.png';
import { Link } from 'react-router-dom';



function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    );
}

CustomTabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
};

function a11yProps(index) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    };
}

export default function Taps({ style }) {
    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);



    };
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const { t } = useTranslation();

    let newsData = [
        {
            title: t('title15'),
            date: t('date'),
            description: t('description4'),
            image: Rectangle5,
        },
        {
            title: t('title15'),
            date: t('date'),
            description: t('description4'),
            image: rectangle1,
        },
        {
            title: t('title15'),
            date: t('date'),
            description: t('description4'),
            image: rectangle2,
        },
        {
            title: t('title15'),
            date: t('date'),
            description: t('description4'),
            image: rectangle3,
        },
        {
            title: t('title15'),
            date: t('date'),
            description: t('description4'),
            image: rectangle4,
        },
        {
            title: t('title15'),
            date: t('date'),
            description: t('description4'),
            image: Rectangle6,
        },
        {
            title: t('title15'),
            date: t('date'),
            description: t('description4'),
            image: rectangle,
        },
    ];

    let newsData1 = [
        {
            title: t('title15'),
            date: t('date'),
            description: t('description4'),
            image: Rectangle6,
        },
        {
            title: t('title15'),
            date: t('date'),
            description: t('description4'),
            image: rectangle2,
        },
    ]
    let newsData2 = [
        {
            title: t('title15'),
            date: t('date'),
            description: t('description4'),
            image: rectangle,
        },
    ]
    return (
        <>

            <Box sx={{ Width: '1400px' }}>
                <Box className="">
                    <div className='flex  overflow-auto'>
                        <Tabs className='' value={value} onChange={handleChange}>
                            <Tab label={2017} {...a11yProps(0)} />
                            <Tab label={2018} {...a11yProps(1)} />
                            <Tab label={2019} {...a11yProps(2)} />
                            <Tab label={2020} {...a11yProps(3)} />
                            <Tab label={2021} {...a11yProps(4)} />
                            <Tab label={2022} {...a11yProps(5)} />
                            <Tab label={2023} {...a11yProps(6)} />
                        </Tabs>
                    </div>
                </Box>

                <Box style={style} sx={{ borderTop: '1px solid #f2a96d', pt: 2, style }}>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                        {t('projectsMainTitle')} ⌵
                    </Typography>
                </Box>

                <CustomTabPanel value={value} index={6}>
                    <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        <Box component="section" sx={{ py: 8, px: { xs: 2, md: 6 } }}>

                            <Stack spacing={4}>
                                {newsData.map((item) => (
                                    <Box key={item.id} sx={{ display: 'flex', flexDirection: isMobile ? 'column-reverse' : 'row', border: '1px solid #e0e0e0', bgcolor: 'white', overflow: 'hidden' }}>
                                        <Box sx={{ width: isMobile ? '100%' : '35%', height: isMobile ? '200px' : 'auto' }}>
                                            <Box component="img" src={item.image} alt={item.title} sx={{ width: { lg: '585px', xs: "100%" }, height: { lg: '471px', xs: "200px" }, objectFit: 'cover' }} />
                                        </Box>

                                        <Box sx={{ width: isMobile ? '100%' : '65%', p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                            <Typography variant="h6" sx={{ fontSize: { lg: "40px", xs: "14px" }, color: '#1C1C2E', fontWeight: 600, mb: 2, lineHeight: 1.3 }}>{item.title}</Typography>

                                            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                                                <Typography variant="body2" sx={{ color: '#888', fontSize: { lg: "24px", xs: "12px" } }}>{item.date}</Typography>
                                            </Stack>

                                            <Typography variant="body2" sx={{ color: '#666', mb: 3, lineHeight: 1.6, width: "700px", fontSize: "27px", display: { lg: 'block', xs: "none" } }}>{item.description}</Typography>

                                            <Typography sx={{ color: '#E8961E', textDecoration: 'none', fontWeight: 600, width: 'fit-content', display: { lg: 'block', xs: "none" } }}>
                                        <Link to={"/news2"} >
                                            {t('button1')}
                                        </Link>
                                    </Typography>
                                        </Box>
                                    </Box>
                                ))}
                            </Stack>
                        </Box>
                    </Box>
                </CustomTabPanel>

                <CustomTabPanel value={value} index={0}>
                    <Stack spacing={4}>
                        {newsData1.map((item) => (
                            <Box key={item.id} sx={{ display: 'flex', flexDirection: isMobile ? 'column-reverse' : 'row', border: '1px solid #e0e0e0', bgcolor: 'white', overflow: 'hidden' }}>
                                <Box sx={{ width: isMobile ? '100%' : '35%', height: isMobile ? '200px' : 'auto' }}>
                                    <Box component="img" src={item.image} alt={item.title} sx={{ width: { lg: '585px', xs: "100%" }, height: { lg: '471px', xs: "200px" }, objectFit: 'cover' }} />
                                </Box>

                                <Box sx={{ width: isMobile ? '100%' : '65%', p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    <Typography variant="h6" sx={{ fontSize: { lg: "40px", xs: "14px" }, color: '#1C1C2E', fontWeight: 600, mb: 2, lineHeight: 1.3 }}>{item.title}</Typography>

                                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                                        <Typography variant="body2" sx={{ color: '#888', fontSize: { lg: "24px", xs: "12px" } }}>{item.date}</Typography>
                                    </Stack>

                                    <Typography variant="body2" sx={{ color: '#666', mb: 3, lineHeight: 1.6, width: "700px", fontSize: "27px", display: { lg: 'block', xs: "none" } }}>{item.description}</Typography>

                                    <Typography sx={{ color: '#E8961E', textDecoration: 'none', fontWeight: 600, width: 'fit-content', display: { lg: 'block', xs: "none" } }}>
                                        <Link to={"/news2"} >
                                            {t('button1')}
                                        </Link>
                                    </Typography>
                                </Box>
                            </Box>
                        ))}
                    </Stack>
                </CustomTabPanel>

                <CustomTabPanel value={value} index={1}>
                    <Stack spacing={4}>
                        {newsData2.map((item) => (
                            <Box key={item.id} sx={{ display: 'flex', flexDirection: isMobile ? 'column-reverse' : 'row', border: '1px solid #e0e0e0', bgcolor: 'white', overflow: 'hidden' }}>
                                <Box sx={{ width: isMobile ? '100%' : '35%', height: isMobile ? '200px' : 'auto' }}>
                                    <Box component="img" src={item.image} alt={item.title} sx={{ width: { lg: '585px', xs: "100%" }, height: { lg: '471px', xs: "200px" }, objectFit: 'cover' }} />
                                </Box>

                                <Box sx={{ width: isMobile ? '100%' : '65%', p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    <Typography variant="h6" sx={{ fontSize: { lg: "40px", xs: "14px" }, color: '#1C1C2E', fontWeight: 600, mb: 2, lineHeight: 1.3 }}>{item.title}</Typography>

                                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                                        <Typography variant="body2" sx={{ color: '#888', fontSize: { lg: "24px", xs: "12px" } }}>{item.date}</Typography>
                                    </Stack>

                                    <Typography variant="body2" sx={{ color: '#666', mb: 3, lineHeight: 1.6, width: "700px", fontSize: "27px", display: { lg: 'block', xs: "none" } }}>{item.description}</Typography>

                                    <Typography sx={{ color: '#E8961E', textDecoration: 'none', fontWeight: 600, width: 'fit-content', display: { lg: 'block', xs: "none" } }}>
                                        <Link to={"/news2"} >
                                            {t('button1')}
                                        </Link>
                                    </Typography>
                                </Box>
                            </Box>
                        ))}
                    </Stack>
                </CustomTabPanel>

                <CustomTabPanel value={value} index={2}>
                    <Stack spacing={4}>
                        {newsData2.map((item) => (
                            <Box key={item.id} sx={{ display: 'flex', flexDirection: isMobile ? 'column-reverse' : 'row', border: '1px solid #e0e0e0', bgcolor: 'white', overflow: 'hidden' }}>
                                <Box sx={{ width: isMobile ? '100%' : '35%', height: isMobile ? '200px' : 'auto' }}>
                                    <Box component="img" src={item.image} alt={item.title} sx={{ width: { lg: '585px', xs: "100%" }, height: { lg: '471px', xs: "200px" }, objectFit: 'cover' }} />
                                </Box>

                                <Box sx={{ width: isMobile ? '100%' : '65%', p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    <Typography variant="h6" sx={{ fontSize: { lg: "40px", xs: "14px" }, color: '#1C1C2E', fontWeight: 600, mb: 2, lineHeight: 1.3 }}>{item.title}</Typography>

                                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                                        <Typography variant="body2" sx={{ color: '#888', fontSize: { lg: "24px", xs: "12px" } }}>{item.date}</Typography>
                                    </Stack>

                                    <Typography variant="body2" sx={{ color: '#666', mb: 3, lineHeight: 1.6, width: "700px", fontSize: "27px", display: { lg: 'block', xs: "none" } }}>{item.description}</Typography>

                                    <Typography sx={{ color: '#E8961E', textDecoration: 'none', fontWeight: 600, width: 'fit-content', display: { lg: 'block', xs: "none" } }}>
                                        <Link to={"/news2"} >
                                            {t('button1')}
                                        </Link>
                                    </Typography>
                                </Box>
                            </Box>
                        ))}
                    </Stack>
                </CustomTabPanel>

                <CustomTabPanel value={value} index={3}>
                    <Stack spacing={4}>
                        {newsData1.map((item) => (
                            <Box key={item.id} sx={{ display: 'flex', flexDirection: isMobile ? 'column-reverse' : 'row', border: '1px solid #e0e0e0', bgcolor: 'white', overflow: 'hidden' }}>
                                <Box sx={{ width: isMobile ? '100%' : '35%', height: isMobile ? '200px' : 'auto' }}>
                                    <Box component="img" src={item.image} alt={item.title} sx={{ width: { lg: '585px', xs: "100%" }, height: { lg: '471px', xs: "200px" }, objectFit: 'cover' }} />
                                </Box>

                                <Box sx={{ width: isMobile ? '100%' : '65%', p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    <Typography variant="h6" sx={{ fontSize: { lg: "40px", xs: "14px" }, color: '#1C1C2E', fontWeight: 600, mb: 2, lineHeight: 1.3 }}>{item.title}</Typography>

                                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                                        <Typography variant="body2" sx={{ color: '#888', fontSize: { lg: "24px", xs: "12px" } }}>{item.date}</Typography>
                                    </Stack>

                                    <Typography variant="body2" sx={{ color: '#666', mb: 3, lineHeight: 1.6, width: "700px", fontSize: "27px", display: { lg: 'block', xs: "none" } }}>{item.description}</Typography>

                                    <Typography sx={{ color: '#E8961E', textDecoration: 'none', fontWeight: 600, width: 'fit-content', display: { lg: 'block', xs: "none" } }}>
                                        <Link to={"/news2"} >
                                            {t('button1')}
                                        </Link>
                                    </Typography>
                                </Box>
                            </Box>
                        ))}
                    </Stack>
                </CustomTabPanel>

                <CustomTabPanel value={value} index={4}>
                    <Stack spacing={4}>
                        {newsData1.map((item) => (
                            <Box key={item.id} sx={{ display: 'flex', flexDirection: isMobile ? 'column-reverse' : 'row', border: '1px solid #e0e0e0', bgcolor: 'white', overflow: 'hidden' }}>
                                <Box sx={{ width: isMobile ? '100%' : '35%', height: isMobile ? '200px' : 'auto' }}>
                                    <Box component="img" src={item.image} alt={item.title} sx={{ width: { lg: '585px', xs: "100%" }, height: { lg: '471px', xs: "200px" }, objectFit: 'cover' }} />
                                </Box>

                                <Box sx={{ width: isMobile ? '100%' : '65%', p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    <Typography variant="h6" sx={{ fontSize: { lg: "40px", xs: "14px" }, color: '#1C1C2E', fontWeight: 600, mb: 2, lineHeight: 1.3 }}>{item.title}</Typography>

                                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                                        <Typography variant="body2" sx={{ color: '#888', fontSize: { lg: "24px", xs: "12px" } }}>{item.date}</Typography>
                                    </Stack>

                                    <Typography variant="body2" sx={{ color: '#666', mb: 3, lineHeight: 1.6, width: "700px", fontSize: "27px", display: { lg: 'block', xs: "none" } }}>{item.description}</Typography>

                                    <Typography sx={{ color: '#E8961E', textDecoration: 'none', fontWeight: 600, width: 'fit-content', display: { lg: 'block', xs: "none" } }}>
                                        <Link to={"/news2"} >
                                            {t('button1')}
                                        </Link>
                                    </Typography>
                                </Box>
                            </Box>
                        ))}
                    </Stack>
                </CustomTabPanel>

                <CustomTabPanel value={value} index={5}>
                    <Stack spacing={4}>
                        {newsData2.map((item) => (
                            <Box key={item.id} sx={{ display: 'flex', flexDirection: isMobile ? 'column-reverse' : 'row', border: '1px solid #e0e0e0', bgcolor: 'white', overflow: 'hidden' }}>
                                <Box sx={{ width: isMobile ? '100%' : '35%', height: isMobile ? '200px' : 'auto' }}>
                                    <Box component="img" src={item.image} alt={item.title} sx={{ width: { lg: '585px', xs: "100%" }, height: { lg: '471px', xs: "200px" }, objectFit: 'cover' }} />
                                </Box>

                                <Box sx={{ width: isMobile ? '100%' : '65%', p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    <Typography variant="h6" sx={{ fontSize: { lg: "40px", xs: "14px" }, color: '#1C1C2E', fontWeight: 600, mb: 2, lineHeight: 1.3 }}>{item.title}</Typography>

                                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                                        <Typography variant="body2" sx={{ color: '#888', fontSize: { lg: "24px", xs: "12px" } }}>{item.date}</Typography>
                                    </Stack>

                                    <Typography variant="body2" sx={{ color: '#666', mb: 3, lineHeight: 1.6, width: "700px", fontSize: "27px", display: { lg: 'block', xs: "none" } }}>{item.description}</Typography>

                                    <Typography sx={{ color: '#E8961E', textDecoration: 'none', fontWeight: 600, width: 'fit-content', display: { lg: 'block', xs: "none" } }}>
                                        <Link to={"/news2"} >
                                            {t('button1')}
                                        </Link>
                                    </Typography>
                                </Box>
                            </Box>
                        ))}
                    </Stack>
                </CustomTabPanel>
            </Box>
        </>
    );
}