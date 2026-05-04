import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Plus } from 'lucide-react';

export default function Accardions() {
    return (
        <div className='flex flex-col gap-5'>
            <Accordion>
                <AccordionSummary
                    expandIcon={<Plus />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                    sx={{bgcolor:'#F2F2F2'}}
                >
                    <Typography component="span">Можно ли использовать материнский капитал для первоначального взноса?</Typography>
                </AccordionSummary>
                    <AccordionDetails sx={{bgcolor:'#F2F2F2'}}>
                        <Typography   component="span">Да, возможно. Если средств материнского капитала не хватает для первоначального взноса, то вы можете добавить собственные средства.</Typography>
                    </AccordionDetails>
                    <AccordionDetails  sx={{bgcolor:'#F2F2F2'}}>
                        <Typography    component component="span">После рассмотрения пакета документов банк рассчитывает сумму кредита, который он может выдать на данных условиях. После этого возможны два варианта:</Typography>
                    </AccordionDetails>
                    <AccordionDetails  sx={{bgcolor:'#F2F2F2'}}>
                        <Typography    component component="span">— увеличение максимальной суммы кредита на величину материнского капитала с автоматическим уменьшением первоначального взноса;</Typography>
                    </AccordionDetails>
                    <AccordionDetails    component  sx={{bgcolor:'#F2F2F2'}}>
                        <Typography  component="span">— использование материнского капитала для первоначального взноса без увеличения суммы кредита.</Typography>
                    </AccordionDetails>
            </Accordion>

            <Accordion>
                <AccordionSummary
                    expandIcon={<Plus />}
                    aria-controls="panel2-content"
                    id="panel2-header"
                    sx={{bgcolor:'#F2F2F2'}}
                >
                    <Typography component="span">Нужно ли привозить бумажные документы или все можно отправить электронно?</Typography>
                </AccordionSummary>
                <AccordionDetails  sx={{bgcolor:'#F2F2F2'}}>
                    Для подачи заявки на ипотеку достаточно сканов или фото всех документов. Анкету на кредит также можно подписать дистанционно.
                </AccordionDetails>
            </Accordion>

            <Accordion defaultExpanded>
                <AccordionSummary
                    expandIcon={<Plus />}
                    aria-controls="panel3-content"
                    id="panel3-header"
                    sx={{bgcolor:'#F2F2F2'}}
                >
                    <Typography component="span">Есть ли требование к гражданству?</Typography>
                </AccordionSummary>
                <AccordionDetails  sx={{bgcolor:'#F2F2F2'}}>
                    По стандартным программам требования к гражданству нет. Ипотека с Господдержкой и Семейная ипотека распространяется только на граждан РФ.
                </AccordionDetails>

            </Accordion>

            <Accordion defaultExpanded>
                <AccordionSummary
                    expandIcon={<Plus />}
                    aria-controls="panel3-content"
                    id="panel3-header"
                    sx={{bgcolor:'#F2F2F2'}}
                >
                    <Typography component="span">Я работаю неофициально. У меня есть шанс получить ипотеку?</Typography>
                </AccordionSummary>
                <AccordionDetails  sx={{bgcolor:'#F2F2F2'}}>
                    Да, ипотеку получить возможно. Практические все наши банки-партнеры могут рассмотреть заявку на ипотечный кредит по двум документам, без предоставления документов о трудоустройстве. Для этого необходимо заполнить анкету, паспорт и СНИЛС.
                </AccordionDetails>
            </Accordion>
        </div>
    );
}
