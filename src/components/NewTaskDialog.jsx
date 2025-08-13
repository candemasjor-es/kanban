import { useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Stack,
    MenuItem,
    Chip,
} from "@mui/material";

const PRIORITIES = ["alta", "media", "baja"];

export default function NewTaskDialog({ open, onClose, onCreate }) {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [priority, setPriority] = useState("media");
    const [tagInput, setTagInput] = useState("");
    const [tags, setTags] = useState([]);

    const addTag = () => {
        const t = tagInput.trim();
        if (t && !tags.includes(t)) setTags([...tags, t]);
        setTagInput("");
    };

    const handleSubmit = () => {
        onCreate({
            title: title.trim() || "Nueva tarea",
            desc,
            priority,
            tags,
        });
        setTitle("");
        setDesc("");
        setPriority("media");
        setTags([]);
        setTagInput("");
        onClose();
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Nueva tarea</DialogTitle>
            <DialogContent dividers>
                <Stack spacing={2} sx={{ mt: 1 }}>
                    <TextField
                        autoFocus
                        label="Título"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <TextField
                        label="Descripción"
                        multiline
                        minRows={3}
                        value={desc}
                        onChange={(e) => setDesc(e.target.value)}
                    />
                    <TextField
                        select
                        label="Prioridad"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        {PRIORITIES.map((p) => (
                            <MenuItem key={p} value={p}>
                                {p}
                            </MenuItem>
                        ))}
                    </TextField>

                    <Stack direction="row" spacing={1} alignItems="center">
                        <TextField
                            label="Añadir etiqueta"
                            value={tagInput}
                            onChange={(e) => setTagInput(e.target.value)}
                            onKeyDown={(e) =>
                                e.key === "Enter"
                                    ? (e.preventDefault(), addTag())
                                    : null
                            }
                        />
                        <Button onClick={addTag}>Añadir</Button>
                    </Stack>

                    <Stack direction="row" spacing={1} flexWrap="wrap">
                        {tags.map((t) => (
                            <Chip
                                key={t}
                                label={t}
                                onDelete={() =>
                                    setTags(tags.filter((x) => x !== t))
                                }
                            />
                        ))}
                    </Stack>
                </Stack>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancelar</Button>
                <Button variant="contained" onClick={handleSubmit}>
                    Crear
                </Button>
            </DialogActions>
        </Dialog>
    );
}
