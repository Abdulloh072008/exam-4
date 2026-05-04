import axios from "axios";
import { useEffect, useState } from "react"
import { BASE_API } from "../../config";
import Nashacards from "../shared/Nashacards";
import Button from '@mui/material/Button';
import AddDialog from "../shared/AddDialog";
import EditDialog from "../shared/EditDialog";
import { FormControl, InputLabel, MenuItem, Select, TextField } from "@mui/material";



const Logics = () => {

    let [todos, setTodos] = useState([])

    let [search, setSearch] = useState("")
    let [debouncedSearch, setDebouncedSearch] = useState("");



    let [open, setOpen] = useState(false)
    let [name, setName] = useState("")
    let [image, setImage] = useState("")
    let [description, setDescription] = useState("")
    let [iscompleted, setisCompleted] = useState("")

    let [Editopen, setOpenEdit] = useState(false)
    let [Editname, setNameEdit] = useState("")
    let [Editimage, setImageEdit] = useState("")
    let [Editdescription, setDescriptionEdit] = useState("")
    let [Editiscompleted, setisCompletedEdit] = useState("")
    let [idx, setIdx] = useState(null)

    function Edit(user) {
        setOpenEdit(true),
            setNameEdit(user.name),
            setDescriptionEdit(user.description);
        setImageEdit(user.images);
        setIdx(user.id);
        setisCompletedEdit(user.isCompleted)
    }

    async function get() {
        try {
            let { data } = await axios.get(BASE_API)
            setTodos(data.data)
        } catch (error) {
            console.error(error);

        }
    }

    useEffect(() => {
        get()
    }, [])

    async function deleteuser(id) {
        try {
            await axios.delete(`${BASE_API}?id=${id}`)
            get()
        } catch (error) {
            console.error(error);

        }
    }

    async function Edituser() {
        try {
            await axios.put(BASE_API, {
                id: idx,
                name: Editname,
                description: Editdescription,
                isCompleted: Editiscompleted,
                images: Editimage,
            })
            get()
            setIdx(null)
            setOpenEdit(false)
        } catch (error) {
            console.error(error);

        }
    }

    async function Adduser() {
        let formdata = new FormData();

        if (image && image.length > 0) {

            image.forEach((file) => {
                formdata.append("images", file)
            })
            formdata.append("name", name)
            formdata.append("description", description)
            formdata.append("iscompleted", iscompleted)
        }

        try {
            await axios.post(BASE_API, formdata)
            get()
            setOpen(false)
            setName("")
            setDescription("")
            setisCompleted("")
            setImage([])
        } catch (error) {
            console.error(error);

        }
    }

    const filteredTodos = todos.filter((user) =>
        user.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 500);

        return () => clearTimeout(timer);
    }, [search]);

    return (
        <>

            <div className="flex lg:items-center items-start gap-4 justify-between flex-col lg:flex-row">
                <Button onClick={() => setOpen(true)} variant="contained">Add +</Button>
                <TextField
                    label="Search"
                    variant="outlined"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    sx={{ mb: 2 }}
                />
            </div>

            <AddDialog Adduser={Adduser} open={open} setOpen={setOpen} image={image} setImage={setImage} description={description} setDescription={setDescription} iscompleted={iscompleted} setisCompleted={setisCompleted} name={name} setName={setName} />

            <div className="flex items-center gap-5 mt-10 flex-wrap">
                {filteredTodos.map((user) => (
                        <div key={user.id}>
                            <Nashacards onEdit={() => Edit(user)} onDelete={() => deleteuser(user.id)} user={user} img={user.images} name={user.name} description={user.description} isCompleted={user.isCompleted} />
                        </div>
                    ))}
            </div>

            <EditDialog
                open={Editopen}
                setOpen={setOpenEdit}
                name={Editname}
                setName={setNameEdit}
                description={Editdescription}
                setDescription={setDescriptionEdit}
                iscompleted={Editiscompleted}
                setisCompleted={setisCompletedEdit}
                Adduser={Edituser}
            />
        </>
    )
}

export default Logics
