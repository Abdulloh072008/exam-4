import  { memo } from 'react'
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import FileUploader from "../shared/FileUploader";
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import { FormControl, InputLabel } from "@mui/material";

export default memo(function AddDialog(props) {
    let {open,setOpen,name,setName,setImage,description,setDescription,setisCompleted,iscompleted,Adduser} = props
    return (
        <div>
            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                role="alertdialog"
                
            >
                <DialogTitle id="alert-dialog-title">
                    {"Use Google's location service?"}
                </DialogTitle>
                <DialogContent sx={{display:"flex", flexDirection:'column', gap:2}}>
                    <TextField value={name} onChange={(user) => setName(user.target.value)} id="outlined-basic" label="Outlined" variant="outlined" />
                    <TextField value={description} onChange={(user) => setDescription(user.target.value)} id="outlined-basic" label="Outlined" variant="outlined" />
                    <FormControl fullWidth>
                        <InputLabel id="demo-simple-select-label">Age</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            value={iscompleted}
                            label="Age"
                            onChange={(user) => setisCompleted(user.target.value)}
                        >
                            <MenuItem value={true}>Active</MenuItem>
                            <MenuItem value={false}>Inactive</MenuItem>
                        </Select>
                    </FormControl>
                    <FileUploader setImage={setImage} />

                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)} autoFocus>
                        Disagree
                    </Button>
                    <Button onClick={Adduser}>Agree</Button>
                </DialogActions>
            </Dialog>
        </div>
    )
})
