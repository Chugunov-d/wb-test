import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";
import type { User } from '../types/types';
import { fetchUsers, deleteUser, createUser, updateUser } from "../api/api";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Button,
    Box,
    Paper,
    TableContainer,
    TablePagination,
    TableSortLabel,
} from "@mui/material";
import UserModal from "../components/UserModal";
import { useNavigate } from "react-router-dom";

type Order = "asc" | "desc";

const UsersPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const { users, loading, error } = useSelector((state: RootState) => state.users);

    const [open, setOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [order, setOrder] = useState<Order>("asc");
    const [orderBy, setOrderBy] = useState<keyof User>("name");

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    const handleOpen = (user?: User) => {
        setEditingUser(user || null);
        setOpen(true);
    };

    const handleClose = () => setOpen(false);

    const handleSubmit = (data: Partial<User>) => {
        if (editingUser?.id) {
            dispatch(updateUser({ ...editingUser, ...data } as User));
        } else {
            dispatch(createUser(data as User));
        }
    };

    const handleSort = (property: keyof User) => {
        const isAsc = orderBy === property && order === "asc";
        setOrder(isAsc ? "desc" : "asc");
        setOrderBy(property);
    };

    const sortedUsers = [...users].sort((a, b) => {
        const valueA = a[orderBy] ?? "";
        const valueB = b[orderBy] ?? "";
        return order === "asc"
            ? String(valueA).localeCompare(String(valueB))
            : String(valueB).localeCompare(String(valueA));
    });

    const paginatedUsers = sortedUsers.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    );

    return (
        <Box p={4}>
            <h1>Список пользователей</h1>
            {error && <p style={{ color: "red" }}>{error}</p>}

            <Button variant="contained" onClick={() => handleOpen()} sx={{ mb: 2 }}>
                Добавить пользователя
            </Button>

            {loading ? (
                <p>Загрузка...</p>
            ) : (
                <Paper>
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>
                                        <TableSortLabel
                                            active={orderBy === "name"}
                                            direction={order}
                                            onClick={() => handleSort("name")}
                                        >
                                            Имя
                                        </TableSortLabel>
                                    </TableCell>
                                    <TableCell>
                                        <TableSortLabel
                                            active={orderBy === "email"}
                                            direction={order}
                                            onClick={() => handleSort("email")}
                                        >
                                            Email
                                        </TableSortLabel>
                                    </TableCell>
                                    <TableCell>
                                        <TableSortLabel
                                            active={orderBy === "phone"}
                                            direction={order}
                                            onClick={() => handleSort("phone")}
                                        >
                                            Телефон
                                        </TableSortLabel>
                                    </TableCell>
                                    <TableCell>Действия</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {paginatedUsers.map((user) => (
                                    <TableRow key={user.id}>
                                        <TableCell>{user.name}</TableCell>
                                        <TableCell>{user.email}</TableCell>
                                        <TableCell>{user.phone}</TableCell>
                                        <TableCell>
                                            <Button
                                                variant="outlined"
                                                onClick={() => handleOpen(user)}
                                                sx={{ mr: 1 }}
                                            >
                                                Редактировать
                                            </Button>
                                            <Button
                                                variant="outlined"
                                                color="error"
                                                onClick={() =>
                                                    user.id && dispatch(deleteUser(user.id))
                                                }
                                                sx={{ mr: 1 }}
                                            >
                                                Удалить
                                            </Button>
                                            <Button
                                                variant="text"
                                                onClick={() => navigate(`/user/${user.id}`)}
                                            >
                                                Подробнее
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    <TablePagination
                        component="div"
                        count={users.length}
                        page={page}
                        onPageChange={(_, newPage) => setPage(newPage)}
                        rowsPerPage={rowsPerPage}
                        onRowsPerPageChange={(e) => {
                            setRowsPerPage(parseInt(e.target.value, 10));
                            setPage(0);
                        }}
                        rowsPerPageOptions={[5, 10, 20]}
                    />
                </Paper>
            )}

            <UserModal
                open={open}
                onClose={handleClose}
                onSubmit={handleSubmit}
                editingUser={editingUser}
            />
        </Box>
    );
};

export default UsersPage;