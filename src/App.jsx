import { useEffect, useMemo, useState } from "react";
import {
    AppBar,
    Toolbar,
    Typography,
    IconButton,
    Box,
    Container,
    Button,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import Board from "./components/Board.jsx";
import { useBoard } from "./state/store.js";
import NewTaskDialog from "./components/NewTaskDialog.jsx";
import EditTaskDialog from "./components/EditTaskDialog.jsx";
import FiltersBar from "./components/FiltersBar.jsx";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import "@fontsource-variable/roboto";

export default function App() {
    const addTask = useBoard((s) => s.addTask);
    const updateTask = useBoard((s) => s.updateTask);
    const moveTaskToColumn = useBoard((s) => s.moveTaskToColumn);
    const deleteTask = useBoard((s) => s.deleteTask);
    const tasks = useBoard((s) => s.tasks);
    const columns = useBoard((s) => s.columns);

    const [mode, setMode] = useState(
        () => localStorage.getItem("themeMode") || "light"
    );
    useEffect(() => {
        localStorage.setItem("themeMode", mode);
    }, [mode]);
    const theme = useMemo(
        () =>
            createTheme({
                palette: {
                    mode,
                    ...(mode === "light"
                        ? { background: { default: "#f7f8fa" } }
                        : {}),
                },
                shape: { borderRadius: 16 },
                typography: { fontFamily: "RobotoVariable, system-ui, Arial" },
            }),
        [mode]
    );

    useEffect(() => {
        addTask("todo", {
            title: "Diseñar wireframes",
            tags: ["UX"],
            priority: "alta",
        });
        addTask("todo", {
            title: "Setup CI",
            tags: ["DevOps"],
            priority: "media",
        });
        addTask("doing", {
            title: "API /tasks",
            tags: ["Back"],
            priority: "alta",
        });
        addTask("done", {
            title: "Crear proyecto Vite",
            tags: ["Build"],
            priority: "baja",
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const [newDialogOpen, setNewDialogOpen] = useState(false);
    const [editingTaskId, setEditingTaskId] = useState(null);
    const editingTask = editingTaskId ? tasks[editingTaskId] : null;

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Box
                sx={{
                    height: "100vh",
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <AppBar
                    position="static"
                    elevation={0}
                    color="transparent"
                    sx={{
                        borderBottom: (t) => `1px solid ${t.palette.divider}`,
                        backdropFilter: "saturate(180%) blur(8px)",
                    }}
                >
                    <Toolbar>
                        <Typography
                            variant="h6"
                            sx={{ fontWeight: 700, mr: 2 }}
                        >
                            Kanban • Proyecto
                        </Typography>
                        <Box
                            sx={{
                                ml: "auto",
                                display: "flex",
                                gap: 1,
                                alignItems: "center",
                            }}
                        >
                            <IconButton
                                onClick={() =>
                                    setMode(mode === "light" ? "dark" : "light")
                                }
                            >
                                {mode === "light" ? (
                                    <DarkModeIcon />
                                ) : (
                                    <LightModeIcon />
                                )}
                            </IconButton>
                            <Button
                                variant="contained"
                                startIcon={<AddIcon />}
                                onClick={(e) => {
                                    e.currentTarget.blur();
                                    setNewDialogOpen(true);
                                }}
                            >
                                Nueva tarea
                            </Button>
                        </Box>
                    </Toolbar>
                </AppBar>

                <Container maxWidth={false} sx={{ py: 2 }}>
                    <FiltersBar />
                </Container>

                <Container maxWidth={false} sx={{ py: 1, flex: 1 }}>
                    <Board onEditTask={(id) => setEditingTaskId(id)} />
                </Container>
            </Box>

            <NewTaskDialog
                open={newDialogOpen}
                onClose={() => setNewDialogOpen(false)}
                onCreate={(data) => addTask("todo", data)}
            />

            <EditTaskDialog
                open={Boolean(editingTask)}
                task={editingTask}
                columns={columns}
                onClose={() => setEditingTaskId(null)}
                onSave={(data) => {
                    if (!editingTask) return;
                    updateTask(editingTask.id, {
                        title: data.title,
                        desc: data.desc,
                        priority: data.priority,
                        tags: data.tags,
                    });
                    const currentCol = columns.find((c) =>
                        c.taskIds.includes(editingTask.id)
                    )?.id;
                    if (data.columnId && data.columnId !== currentCol) {
                        moveTaskToColumn(editingTask.id, data.columnId);
                    }
                    setEditingTaskId(null);
                }}
                onDelete={() => {
                    if (!editingTask) return;
                    deleteTask(editingTask.id);
                    setEditingTaskId(null);
                }}
            />
        </ThemeProvider>
    );
}
