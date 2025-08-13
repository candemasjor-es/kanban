import { useState } from "react";
import {
    Card,
    CardContent,
    Chip,
    Stack,
    Typography,
    Avatar,
    Box,
    IconButton,
    Menu,
    MenuItem,
    Tooltip,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

export default function TaskCard({ task, shadow, onEdit }) {
    // 👉 el nodo draggable es la tarjeta, pero SOLO el handle tiene listeners
    const { attributes, listeners, setNodeRef, transform, isDragging } =
        useDraggable({ id: task.id });

    const style = transform
        ? { transform: CSS.Translate.toString(transform) }
        : undefined;
    const priorityColor =
        { alta: "error", media: "warning", baja: "success" }[task.priority] ||
        "default";

    const [anchorEl, setAnchorEl] = useState(null);
    const openMenu = Boolean(anchorEl);

    return (
        <Card
            ref={setNodeRef}
            // ❌ ya NO ponemos {...listeners} ni {...attributes} en toda la tarjeta
            variant="outlined"
            onDoubleClick={() => {
                document.activeElement?.blur?.();
                onEdit?.(task.id);
            }}
            sx={{
                cursor: isDragging ? "grabbing" : "default",
                boxShadow: shadow ? 6 : 0,
                opacity: isDragging ? 0.6 : 1,
            }}
            style={style}
        >
            <CardContent sx={{ pb: "12px !important" }}>
                <Stack direction="row" alignItems="start" spacing={1}>
                    {/* ✅ Drag handle: solo aquí van los listeners */}
                    <Tooltip title="Arrastrar">
                        <IconButton
                            size="small"
                            {...listeners}
                            {...attributes}
                            // evitar que el handle active otros clicks
                            onClick={(e) => e.preventDefault()}
                            aria-label="Arrastrar tarea"
                            sx={{ cursor: "grab", mt: "-2px" }}
                        >
                            <DragIndicatorIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography
                            variant="subtitle2"
                            sx={{ fontWeight: 700, mb: 0.5 }}
                            noWrap
                        >
                            {task.title}
                        </Typography>
                    </Box>

                    {/* ✅ Botón de menú: parar propagación y blur para evitar aria-hidden warning */}
                    <IconButton
                        size="small"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                            e.stopPropagation();
                            e.currentTarget.blur();
                            setAnchorEl(e.currentTarget);
                        }}
                        aria-label="Abrir menú"
                    >
                        <MoreVertIcon fontSize="small" />
                    </IconButton>

                    <Menu
                        anchorEl={anchorEl}
                        open={openMenu}
                        onClose={() => setAnchorEl(null)}
                        // evita que el menú “caiga” al dnd
                        onClick={(e) => e.stopPropagation()}
                    >
                        <MenuItem
                            onClick={() => {
                                document.activeElement?.blur?.();
                                setAnchorEl(null);
                                onEdit?.(task.id);
                            }}
                        >
                            Editar
                        </MenuItem>
                    </Menu>
                </Stack>

                {task.desc ? (
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 1 }}
                    >
                        {task.desc}
                    </Typography>
                ) : null}

                <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "center" }}
                >
                    <Chip
                        size="small"
                        label={task.priority}
                        color={priorityColor}
                        variant="outlined"
                    />
                    <Stack
                        direction="row"
                        spacing={0.5}
                        sx={{ overflow: "hidden" }}
                    >
                        {task.tags?.slice(0, 3).map((tag) => (
                            <Chip key={tag} size="small" label={tag} />
                        ))}
                    </Stack>
                    <Box sx={{ flexGrow: 1 }} />
                    {task.assignee ? (
                        <Avatar sx={{ width: 24, height: 24 }}>
                            {task.assignee[0]}
                        </Avatar>
                    ) : null}
                </Stack>
            </CardContent>
        </Card>
    );
}
