import React, { useState, useMemo } from 'react';
import {
  Box,
  Button,
  Container,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useApp } from '../../context/AppContext';
import { useSnackbar } from '../../context/SnackbarContext';
import type { Client } from '../../types';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { ClientCard } from '../../components/ClientCard/ClientCard';
import { ClientForm } from './ClientForm';

export const Clients: React.FC = () => {
  const { clients, addClient, updateClient, deleteClient } = useApp();
  const { showSnackbar } = useSnackbar();
  const [searchTerm, setSearchTerm] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [clientToDelete, setClientToDelete] = useState<string | null>(null);

  const filteredClients = useMemo(() => {
    if (!searchTerm) return clients;
    const term = searchTerm.toLowerCase();
    return clients.filter(
      (client) =>
        client.name.toLowerCase().includes(term) ||
        client.email.toLowerCase().includes(term) ||
        client.tags.some((tag) => tag.toLowerCase().includes(term))
    );
  }, [clients, searchTerm]);

  const handleOpenForm = (client?: Client) => {
    if (client) {
      setEditingClient(client);
    } else {
      setEditingClient(null);
    }
    setFormOpen(true);
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingClient(null);
  };

  const handleSubmit = (data: Omit<Client, 'id' | 'createdAt'>) => {
    if (editingClient) {
      updateClient(editingClient.id, data);
      showSnackbar('Client updated successfully', 'success');
    } else {
      addClient(data);
      showSnackbar('Client created successfully', 'success');
    }
  };

  const handleDeleteClick = (id: string) => {
    setClientToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (clientToDelete) {
      const success = deleteClient(clientToDelete);
      if (success) {
        showSnackbar('Client deleted successfully', 'success');
      } else {
        showSnackbar('Error deleting client', 'error');
      }
      setDeleteDialogOpen(false);
      setClientToDelete(null);
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4">Clients</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenForm()}
        >
          New Client
        </Button>
      </Box>

      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search by name, email or tag..."
      />

      {filteredClients.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="h6" color="text.secondary">
            {searchTerm
              ? 'No clients found'
              : 'No clients registered'}
          </Typography>
        </Box>
      ) : (
        <Box>
          {filteredClients.map((client) => (
            <ClientCard
              key={client.id}
              client={client}
              onEdit={handleOpenForm}
              onDelete={handleDeleteClick}
            />
          ))}
        </Box>
      )}

      <ClientForm
        open={formOpen}
        onClose={handleCloseForm}
        onSubmit={handleSubmit}
        client={editingClient}
      />

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this client? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

