import { useEffect, useMemo, useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Stack,
    MenuItem,
} from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import { useBoard } from "../state/store";

const PRIORITIES = ["alta", "media", "baja"];

export default function EditTaskDialog({
    open,
    task,
    columns,
    onClose,
    onSave,
    onDelete,
}) {
    const tasks = useBoard((s) => s.tasks);

    const allTags = useMemo(
        () =>
            Array.from(
                new Set(Object.values(tasks).flatMap((t) => t.tags || []))
            ),
        [tasks]
    );

    const currentColId = useMemo(() => {
        if (!task) return "";
        return columns.find((c) => c.taskIds.includes(task.id))?.id || "";
    }, [columns, task]);

    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [priority, setPriority] = useState("media");
    const [tags, setTags] = useState([]);
    const [colId, setColId] = useState("");

    useEffect(() => {
        if (!task) return;
        setTitle(task.title || "");
        setDesc(task.desc || "");
        setPriority(task.priority || "media");
        setTags(task.tags || []);
        setColId(currentColId);
    }, [task, currentColId]);

    const handleSave = () => {
        onSave({
            title: title.trim() || "Tarea",
            desc,
            priority,
            tags,
            columnId: colId,
        });
    };

    if (!task) return null;

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Editar tarea</DialogTitle>
            <DialogContent dividers>
                <Stack spacing={2} sx={{ mt: 1 }}>
                    <TextField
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

                    <Autocomplete
                        multiple
                        freeSolo
                        options={allTags}
                        value={tags}
                        onChange={(_, newValue) => {
                            const next = Array.from(
                                new Set(
                                    (newValue || [])
                                        .map((v) => String(v).trim())
                                        .filter(Boolean)
                                )
                            );
                            setTags(next);
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Etiquetas (escribe y Enter)"
                                placeholder="Añade o selecciona"
                            />
                        )}
                    />

                    <TextField
                        select
                        label="Columna"
                        value={colId}
                        onChange={(e) => setColId(e.target.value)}
                    >
                        {columns.map((c) => (
                            <MenuItem key={c.id} value={c.id}>
                                {c.title}
                            </MenuItem>
                        ))}
                    </TextField>
                </Stack>
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>Cancelar</Button>
                <Button color="error" onClick={onDelete}>
                    Eliminar
                </Button>
                <Button variant="contained" onClick={handleSave}>
                    Guardar
                </Button>
            </DialogActions>
        </Dialog>
    );
}
