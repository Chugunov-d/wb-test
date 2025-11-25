import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import type { User } from "../types/types";
import {
    Box,
    Paper,
    Typography,
    Avatar,
    CircularProgress,
    Alert,
    Container,
    Divider,
} from "@mui/material";

const API_URL = import.meta.env.VITE_API_URL;

const UserDetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            setError("ID пользователя не указан");
            setLoading(false);
            return;
        }

        const fetchUser = async () => {
            try {
                setLoading(true);
                setError(null);
                const res = await axios.get<User>(`${API_URL}/${id}`);
                setUser(res.data);
            } catch (e: any) {
                setError(e.response?.data?.message || e.message || "Не удалось загрузить данные");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [id]);

    if (loading) {
        return (
            <Container sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "60vh" }}>
                <CircularProgress size={60} />
            </Container>
        );
    }

    if (error) {
        return (
            <Container sx={{ py: 4 }}>
                <Alert severity="error">{error}</Alert>
            </Container>
        );
    }

    if (!user) {
        return (
            <Container sx={{ py: 4 }}>
                <Alert severity="warning">Пользователь не найден</Alert>
            </Container>
        );
    }

    return (
        <Container maxWidth="sm" sx={{ py: 4 }}>
            <Paper
                elevation={3}
                sx={{
                    p: 4,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    borderRadius: 3,
                    backgroundColor: "background.default",
                }}
            >
                <Avatar
                    src={user.avatar || ""}
                    alt={user.name}
                    sx={{
                        width: 100,
                        height: 100,
                        mb: 2,
                        border: "3px solid",
                        borderColor: "divider",
                        bgcolor: "grey.200",
                    }}
                />
                <Typography variant="h4" component="h1" gutterBottom align="center">
                    {user.name}
                </Typography>

                <Divider sx={{ width: "100%", my: 2 }} />

                <Box sx={{ width: "100%", textAlign: "left" }}>
                    <Typography variant="body1" color="text.secondary" gutterBottom>
                        <strong>Email:</strong> {user.email}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        <strong>Телефон:</strong> {user.phone || "—"}
                    </Typography>
                </Box>
            </Paper>
        </Container>
    );
};

export default UserDetailPage;