import { Stack } from "@mui/material";
import Column from "./Column.jsx";
import { DndContext, DragOverlay, rectIntersection } from "@dnd-kit/core";
import { useState } from "react";
import TaskCard from "./TaskCard.jsx";
import { useBoard } from "../state/store.js";

export default function Board({ onEditTask }) {
    const { columns, tasks, moveTask, reorderInColumn, filters } = useBoard();
    const [active, setActive] = useState(null);

    const matches = (task) => {
        const q = filters.query.trim().toLowerCase();
        const okText =
            !q || `${task.title} ${task.desc}`.toLowerCase().includes(q);
        const okPrio =
            !filters.priorities.length ||
            filters.priorities.includes(task.priority);
        const okTags =
            !filters.tags.length ||
            (task.tags || []).some((t) => filters.tags.includes(t));
        return okText && okPrio && okTags;
    };

    const tasksByCol = (col) =>
        col.taskIds
            .map((id) => tasks[id])
            .filter(Boolean)
            .filter(matches);

    const findTask = (id) => {
        for (const c of columns) if (c.taskIds.includes(id)) return c.id;
        return null;
    };

    return (
        <DndContext
            collisionDetection={rectIntersection}
            onDragStart={({ active }) => setActive(active.id)}
            onDragEnd={({ active, over }) => {
                setActive(null);
                if (!over) return;
                const taskId = active.id;
                const fromCol = findTask(taskId);
                const [toCol, toIndex] = over.id.split(":");
                if (!fromCol) return;
                if (fromCol === toCol) {
                    const fromIdx = useBoard
                        .getState()
                        .columns.find((c) => c.id === fromCol)
                        .taskIds.indexOf(taskId);
                    reorderInColumn(fromCol, fromIdx, Number(toIndex));
                } else {
                    moveTask(taskId, fromCol, toCol, Number(toIndex));
                }
            }}
        >
            <Stack
                direction="row"
                spacing={2}
                sx={{ height: "100%", overflow: "auto", pb: 2 }}
            >
                {columns.map((col) => (
                    <Column
                        key={col.id}
                        column={col}
                        tasks={tasksByCol(col)}
                        onEditTask={onEditTask}
                    />
                ))}
            </Stack>

            <DragOverlay>
                {active ? (
                    <TaskCard task={useBoard.getState().tasks[active]} shadow />
                ) : null}
            </DragOverlay>
        </DndContext>
    );
}
