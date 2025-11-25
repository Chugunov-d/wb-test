import React, { useEffect, useState } from "react";
import { Box, Button, Modal, TextField } from "@mui/material";
import type { User } from "../types/types";
import '../index.css'

interface UserModalProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: Partial<Omit<User, "id">>) => void;
    editingUser?: User | null;
}

const UserModal = ({ open, onClose, onSubmit, editingUser }: UserModalProps) => {
    const [form, setForm] = useState({ name: "", email: "", phone: "" });

    useEffect(() => {
        if (editingUser) {
            setForm({
                name: editingUser.name,
                email: editingUser.email,
                phone: editingUser.phone,
            });
        } else {
            setForm({ name: "", email: "", phone: "" });
        }
    }, [editingUser]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        onSubmit(form);
        onClose();
    };

    const fields = [
        { name: "name", label: "Имя" },
        { name: "email", label: "Email" },
        { name: "phone", label: "Телефон" },
    ] as const;

    return (
        <Modal open={open} onClose={onClose}>
            <Box className='user-modal-content'>
                <h2>{editingUser ? "Редактировать пользователя" : "Создать пользователя"}</h2>
                {fields.map((field) => (
                    <TextField
                        key={field.name}
                        label={field.label}
                        name={field.name}
                        value={form[field.name]}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                    />
                ))}
                <Button variant="contained" onClick={handleSubmit} sx={{ mt: 2 }}>
                    Сохранить
                </Button>
            </Box>
        </Modal>
    );
};

export default UserModal;