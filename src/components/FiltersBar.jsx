import { useMemo } from "react";
import { Stack, TextField, Button } from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import { useBoard } from "../state/store";

const PRIORITIES = ["alta", "media", "baja"];

export default function FiltersBar() {
    const filters = useBoard((s) => s.filters);
    const setFilters = useBoard((s) => s.setFilters);
    const clearFilters = useBoard((s) => s.clearFilters);
    const tasks = useBoard((s) => s.tasks);

    const allTags = useMemo(
        () =>
            Array.from(
                new Set(Object.values(tasks).flatMap((t) => t.tags || []))
            ),
        [tasks]
    );

    return (
        <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            alignItems="center"
        >
            <TextField
                size="small"
                label="Buscar"
                placeholder="Texto en título o descripción"
                value={filters.query}
                onChange={(e) => setFilters({ query: e.target.value })}
                sx={{ minWidth: 220 }}
            />

            <Autocomplete
                multiple
                options={PRIORITIES}
                value={filters.priorities}
                onChange={(_, newVal) => setFilters({ priorities: newVal })}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        size="small"
                        label="Prioridades"
                        placeholder="Selecciona..."
                        sx={{ minWidth: 220 }}
                    />
                )}
            />

            <Autocomplete
                multiple
                freeSolo
                options={allTags}
                value={filters.tags}
                onChange={(_, newValue) => {
                    const next = Array.from(
                        new Set(
                            (newValue || [])
                                .map((v) => String(v).trim())
                                .filter(Boolean)
                        )
                    );
                    setFilters({ tags: next });
                }}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        size="small"
                        label="Etiquetas (escribe + Enter)"
                        placeholder="Añade o selecciona"
                        sx={{ minWidth: 260 }}
                    />
                )}
            />

            <Button onClick={clearFilters}>Limpiar</Button>
        </Stack>
    );
}
