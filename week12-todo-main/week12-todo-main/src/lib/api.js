const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const todoApi = {
  async getAll() {
    const response = await fetch(`${API_URL}/todo`, {
      cache: 'no-store'
    });
    if (!response.ok) throw new Error('Failed to fetch todos');
    return response.json();
  },

  async getById(id) {
    const response = await fetch(`${API_URL}/todo/${id}`);
    if (!response.ok) throw new Error('Failed to fetch todo');
    return response.json();
  },

  async create(todo) {
    const response = await fetch(`${API_URL}/todo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(todo),
    });
    if (!response.ok) throw new Error('Failed to create todo');
    return response.json();
  },

  async update(id, todo) {
    const response = await fetch(`${API_URL}/todo/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(todo),
    });
    if (!response.ok) throw new Error('Failed to update todo');
    return response.json();
  },

  async delete(id) {
    const response = await fetch(`${API_URL}/todo/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete todo');
    return response.json();
  },
};
