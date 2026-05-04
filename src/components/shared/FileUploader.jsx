import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';
import { CloudDownload } from 'lucide-react';

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
});

export default function FileUploader({setImage}) {
    return (
        <Button
            component="label"
            role={undefined}
            variant="contained"
            tabIndex={-1}
            startIcon={<CloudDownload  />}
        >
            Upload files
            <VisuallyHiddenInput
                type="file"
                onChange={(event) => setImage(Array.from(event.target.files))}
                multiple
            />
        </Button>
    );
}
