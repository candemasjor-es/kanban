import { create } from "zustand";
import { nanoid } from "nanoid/non-secure";

export const useBoard = create((set) => ({
    columns: [
        { id: "todo", title: "Por hacer", taskIds: [] },
        { id: "doing", title: "En progreso", taskIds: [] },
        { id: "done", title: "Hecho", taskIds: [] },
    ],
    tasks: {},

    filters: { query: "", priorities: [], tags: [] },
    setFilters: (next) => set((s) => ({ filters: { ...s.filters, ...next } })),
    clearFilters: () =>
        set({ filters: { query: "", priorities: [], tags: [] } }),

    addTask: (colId, data = {}) =>
        set((state) => {
            const id = data.id ?? nanoid(8);
            const newTask = {
                id,
                title: data.title || "Nueva tarea",
                desc: data.desc || "",
                priority: data.priority || "media",
                tags: data.tags || [],
                assignee: data.assignee || null,
            };
            const tasks = { ...state.tasks, [id]: newTask };
            const columns = state.columns.map((c) =>
                c.id === colId ? { ...c, taskIds: [...c.taskIds, id] } : c
            );
            return { tasks, columns };
        }),

    moveTask: (taskId, fromCol, toCol, toIndex) =>
        set((state) => {
            const columns = state.columns.map((c) => {
                if (c.id === fromCol)
                    return {
                        ...c,
                        taskIds: c.taskIds.filter((id) => id !== taskId),
                    };
                if (c.id === toCol) {
                    const next = [...c.taskIds];
                    const existing = next.indexOf(taskId);
                    if (existing !== -1) next.splice(existing, 1);
                    next.splice(toIndex, 0, taskId);
                    return { ...c, taskIds: next };
                }
                return c;
            });
            return { columns };
        }),

    reorderInColumn: (colId, fromIndex, toIndex) =>
        set((state) => {
            const columns = state.columns.map((c) => {
                if (c.id !== colId) return c;
                const next = [...c.taskIds];
                const [m] = next.splice(fromIndex, 1);
                next.splice(toIndex, 0, m);
                return { ...c, taskIds: next };
            });
            return { columns };
        }),

    updateTask: (taskId, patch = {}) =>
        set((state) => {
            if (!state.tasks[taskId]) return {};
            const tasks = {
                ...state.tasks,
                [taskId]: { ...state.tasks[taskId], ...patch },
            };
            return { tasks };
        }),

    deleteTask: (taskId) =>
        set((state) => {
            if (!state.tasks[taskId]) return {};
            const { [taskId]: _removed, ...rest } = state.tasks;
            const columns = state.columns.map((c) => ({
                ...c,
                taskIds: c.taskIds.filter((id) => id !== taskId),
            }));
            return { tasks: rest, columns };
        }),

    moveTaskToColumn: (taskId, toColId, toIndex) =>
        set((state) => {
            const fromCol = state.columns.find((c) =>
                c.taskIds.includes(taskId)
            );
            const toCol = state.columns.find((c) => c.id === toColId);
            if (!fromCol || !toCol) return {};
            const columns = state.columns.map((c) => {
                if (c.id === fromCol.id) {
                    return {
                        ...c,
                        taskIds: c.taskIds.filter((id) => id !== taskId),
                    };
                }
                if (c.id === toCol.id) {
                    const next = [...c.taskIds];
                    const existing = next.indexOf(taskId);
                    if (existing !== -1) next.splice(existing, 1);
                    const idx = Number.isInteger(toIndex)
                        ? toIndex
                        : next.length;
                    next.splice(idx, 0, taskId);
                    return { ...c, taskIds: next };
                }
                return c;
            });
            return { columns };
        }),
}));
