import { Paper, Stack, Typography, Box } from "@mui/material";
import TaskCard from "./TaskCard.jsx";
import { useDroppable } from "@dnd-kit/core";

export default function Column({ column, tasks, onEditTask }) {
    const Slots = ({ count, colId }) => (
        <>
            {Array.from({ length: count + 1 }).map((_, idx) => (
                <DropSlot key={idx} id={`${colId}:${idx}`} />
            ))}
        </>
    );

    return (
        <Paper
            sx={{ width: 340, minWidth: 320, p: 1.5, backgroundImage: "none" }}
            elevation={1}
        >
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
                {column.title} · {tasks.length}
            </Typography>

            <Stack spacing={1}>
                <Slots count={tasks.length} colId={column.id} />
                {tasks.map((t) => (
                    <TaskCard
                        key={t.id}
                        task={t}
                        onEdit={(id) => onEditTask?.(id)}
                    />
                ))}
            </Stack>
        </Paper>
    );
}

function DropSlot({ id }) {
    const { setNodeRef, isOver } = useDroppable({ id });
    return (
        <Box
            ref={setNodeRef}
            sx={{
                height: 8,
                borderRadius: 1,
                transition: "background .15s",
                backgroundColor: isOver ? "primary.main" : "transparent",
                opacity: isOver ? 0.2 : 1,
                mb: 1,
            }}
        />
    );
}
