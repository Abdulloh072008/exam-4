import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Swipers1 from './Swipers1';
import { Button, CardActions } from '@mui/material';

export default function Nashacards(props) {
    let { img, name, description, isCompleted,onDelete,onEdit } = props
    return (
        <Card sx={{ maxWidth: { lg: 325, xs: 160 } }}>
            <Swipers1 img={img} />
            <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                    {name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {description}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {isCompleted != "false" ? "ACcive" : "Inactive"}
                </Typography>
                <CardActions>
                    <Button variant='contained' color='error' onClick={onDelete} size="small">Delete</Button>
                    <Button onClick={onEdit} variant='contained' size="small">Edit</Button>
                </CardActions>
            </CardContent>
        </Card>
    );
}
