'use client';

import { ChevronUp, ChevronDown, ChevronsUpDown, Pencil, Trash2 } from 'lucide-react';
import { User } from '@/types';

interface UserTableProps {
  users: User[];
  loading: boolean;
  sortField: keyof User;
  sortDir: 'asc' | 'desc';
  onSort: (field: keyof User) => void;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

function SortIcon({ field, sortField, sortDir }: { field: keyof User; sortField: keyof User; sortDir: 'asc' | 'desc' }) {
  if (field !== sortField) return <ChevronsUpDown className="h-4 w-4 text-gray-400" />;
  return sortDir === 'asc' ? (
    <ChevronUp className="h-4 w-4 text-blue-600" />
  ) : (
    <ChevronDown className="h-4 w-4 text-blue-600" />
  );
}

export default function UserTable({ users, loading, sortField, sortDir, onSort, onEdit, onDelete }: UserTableProps) {
  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateStr;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
          <p className="text-sm text-gray-500">Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="px-6 py-3 text-left">
              <button
                onClick={() => onSort('id')}
                className="flex items-center gap-1 font-semibold text-gray-700 hover:text-blue-600 transition-colors"
              >
                ID <SortIcon field="id" sortField={sortField} sortDir={sortDir} />
              </button>
            </th>
            <th className="px-6 py-3 text-left">
              <button
                onClick={() => onSort('name')}
                className="flex items-center gap-1 font-semibold text-gray-700 hover:text-blue-600 transition-colors"
              >
                Name <SortIcon field="name" sortField={sortField} sortDir={sortDir} />
              </button>
            </th>
            <th className="px-6 py-3 text-left">
              <button
                onClick={() => onSort('email')}
                className="flex items-center gap-1 font-semibold text-gray-700 hover:text-blue-600 transition-colors"
              >
                Email <SortIcon field="email" sortField={sortField} sortDir={sortDir} />
              </button>
            </th>
            <th className="px-6 py-3 text-left">
              <button
                onClick={() => onSort('createdAt')}
                className="flex items-center gap-1 font-semibold text-gray-700 hover:text-blue-600 transition-colors"
              >
                Created At <SortIcon field="createdAt" sortField={sortField} sortDir={sortDir} />
              </button>
            </th>
            <th className="px-6 py-3 text-right">
              <span className="font-semibold text-gray-700">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-6 py-16 text-center text-gray-400">
                <div className="flex flex-col items-center gap-2">
                  <svg className="h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                    <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M23 21v-2a4 4 0 00-3-3.87" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 3.13a4 4 0 010 7.75" />
                  </svg>
                  <p className="font-medium">No users found</p>
                  <p className="text-sm">Add a new user to get started</p>
                </div>
              </td>
            </tr>
          ) : (
            users.map((user, index) => (
              <tr
                key={user.id}
                className={`border-b border-gray-100 hover:bg-blue-50 transition-colors ${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                }`}
              >
                <td className="px-6 py-4">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-semibold text-xs">
                    {user.id}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-medium text-gray-900">{user.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{user.email}</td>
                <td className="px-6 py-4 text-gray-500">{formatDate(user.createdAt)}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(user)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(user)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      {users.length > 0 && (
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 text-sm text-gray-500">
          Showing {users.length} user{users.length !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  );
}
