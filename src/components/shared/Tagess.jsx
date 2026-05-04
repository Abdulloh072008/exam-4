import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { useTranslation } from 'react-i18next';
import { Stack, Typography } from '@mui/material';
import { MapPin } from 'lucide-react';
import rectangle2 from "../../assets/img/Rectangle 86.png"
import rectangle1 from "../../assets/img/Rectangle 88.png"
import rectangle3 from "../../assets/img/Rectangle 86-1.png"
import rectangle4 from "../../assets/img/Rectangle 88-1.png"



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

export default function Tagess() {
    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);




    };
    const { t } = useTranslation();
    const projects = [{ title: t('project1Title'), desc: t('project1Desc'), status: t('project1Status'), img: rectangle2 }, { title: t('project2Title'), desc: t('project2Desc'), status: t('project2Status'), img: rectangle1 }, { title: t('project3Title'), desc: t('project3Desc'), status: t('project3Status'), img: rectangle3 }, { title: t('project4Title'), desc: t('project3Desc'), status: t('project3Status'), img: rectangle4 }];

    return (
        <>

            <Box sx={{ Width: '1400px' }}>
                <Box className="mb-12">
                    <Tabs value={value} onChange={handleChange}>
                        <Tab label={t('projectsCategories1')} {...a11yProps(0)} />
                        <Tab label={t('projectsCategories2')} {...a11yProps(1)} />
                        <Tab label={t('projectsCategories3')} {...a11yProps(2)} />
                        <Tab label={t('projectsCategories5')} {...a11yProps(3)} />
                    </Tabs>
                </Box>

                <Box sx={{ borderTop: '1px solid #f2a96d', pt: 2 }}>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                        {t('projectsMainTitle')} ⌵
                    </Typography>
                </Box>

                <CustomTabPanel value={value} index={0}>
                    <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        <Box sx={{ flex: 1, minWidth: '300px', display: "flex", flexDirection: "column", gap: 2 }}>
                            <Typography variant="h6">{t('project1Title')}</Typography>
                            <Stack direction="row" spacing={1} alignItems="center">
                                <MapPin size={20} color="#EFA35A" />
                                <Typography variant="body2">
                                    {t('project1Desc')}
                                    <Box component="span" sx={{ color: '#f2a96d', ml: 1 }}>
                                        {t('project1Status')}
                                    </Box>
                                </Typography>
                            </Stack>
                            <img
                                src={rectangle2}
                                alt="project"
                                style={{ width: '630px', height: '417px', borderRadius: '10px', objectFit: 'cover' }}
                            />
                        </Box>

                        <Box sx={{ flex: 1, minWidth: '300px', display: "flex", flexDirection: "column", gap: 2 }}>
                            <Typography variant="h6">{t('project2Title')}</Typography>
                            <Stack direction="row" spacing={1} alignItems="center">
                                <MapPin size={20} color="#EFA35A" />
                                <Typography variant="body2">
                                    {t('project2Desc')}
                                    <Box component="span" sx={{ color: '#f2a96d', ml: 1 }}>
                                        {t('project2Status')}
                                    </Box>
                                </Typography>
                            </Stack>
                            <img
                                src={rectangle1}
                                alt="project"
                                style={{ width: '630px', height: '417px', borderRadius: '10px', objectFit: 'cover' }}
                            />
                        </Box>
                    </Box>
                </CustomTabPanel>

                <CustomTabPanel value={value} index={1}>
                    <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        <Box sx={{ flex: 1, minWidth: '300px', display: "flex", flexDirection: "column", gap: 2 }}>
                            <Typography variant="h6">{t('project3Title')}</Typography>
                            <Stack direction="row" spacing={1} alignItems="center">
                                <MapPin size={20} color="#EFA35A" />
                                <Typography variant="body2">
                                    {t('project3Desc')}
                                    <Box component="span" sx={{ color: '#f2a96d', ml: 1 }}>
                                        {t('project3Status')}
                                    </Box>
                                </Typography>
                            </Stack>
                            <img
                                src={rectangle3}
                                alt="project"
                                style={{ width: '630px', height: '417px', borderRadius: '10px', objectFit: 'cover' }}
                            />
                        </Box>
                    </Box>
                </CustomTabPanel>

                <CustomTabPanel value={value} index={2}>
                    <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        <Box sx={{ flex: 1, minWidth: '300px', display: "flex", flexDirection: "column", gap: 2 }}>
                            <Stack direction="row" spacing={1} alignItems="center">
                                <MapPin size={20} color="#EFA35A" />
                                <Typography variant="body2">
                                    {t('project3Desc')}
                                    <Box component="span" sx={{ color: '#f2a96d', ml: 1 }}>
                                        {t('project3Status')}
                                    </Box>
                                </Typography>
                            </Stack>
                            <img
                                src={rectangle4}
                                alt="project"
                                style={{ width: '630px', height: '417px', borderRadius: '10px', objectFit: 'cover' }}
                            />
                        </Box>
                    </Box>
                </CustomTabPanel>

                <CustomTabPanel value={value} index={3}>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4 }}>
                        {projects.map((proj, i) => (
                            <Box key={i} sx={{ flex: 1, minWidth: '300px' }}>
                                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                                    {proj.title}
                                </Typography>

                                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2, color: '#666' }}>
                                    <MapPin size={20} color="#EFA35A" />
                                    <Typography variant="body2">
                                        {proj.desc}
                                        <Box component="span" sx={{ color: '#f2a96d', ml: 1 }}>
                                            {proj.status}
                                        </Box>
                                    </Typography>
                                </Stack>

                                <img
                                    src={proj.img}
                                    alt="project"
                                    style={{ width: '630px', height: '417px', borderRadius: '10px', objectFit: 'cover' }}
                                />
                            </Box>
                        ))}
                    </Box>
                </CustomTabPanel>
            </Box>
        </>
    );
}