import { useState } from 'react';
import { Search, X, Pencil, Trash2, Eye, Users, ShieldCheck, UserCircle2 } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useUsers, useUpdateUser, useDeleteUser } from '@/hooks/useUsers';
import { useDashboardStats } from '@/hooks/useDashboard';
import { useDebounce } from '@/hooks/useDebounce';
import { useModal } from '@/hooks/useModal';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Pagination } from '@/components/ui/Pagination';
import { Modal, ConfirmModal } from '@/components/ui/Modal';
import { Input, Select } from '@/components/ui/Input';
import { formatDate, formatRelative } from '@/utils/format';
import { ROLE_LABELS } from '@/constants';
import { getErrorMessage } from '@/utils/error';
import { cn } from '@/utils/cn';
import type { User } from '@/types';
import toast from 'react-hot-toast';

// ── Edit User form ─────────────────────────────────────────
const editSchema = z.object({
  name:     z.string().min(2).max(100),
  email:    z.string().email(),
  role:     z.enum(['ADMIN', 'USER']),
  isActive: z.boolean(),
  phone:    z.string().optional(),
  address:  z.string().optional(),
});
type EditForm = z.infer<typeof editSchema>;

function EditUserModal({ user, onClose }: { user: User; onClose: () => void }) {
  const updateMutation = useUpdateUser();
  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm<EditForm>({
    resolver: zodResolver(editSchema),
    defaultValues: {
      name:     user.name,
      email:    user.email,
      role:     user.role,
      isActive: user.isActive,
      phone:    user.phone   ?? '',
      address:  user.address ?? '',
    },
  });

  const onSubmit = async (data: EditForm) => {
    try {
      await updateMutation.mutateAsync({ id: user.id, data });
      onClose();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
      {/* User avatar header */}
      <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
        <div className="w-12 h-12 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-lg shrink-0">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-semibold text-slate-800">{user.name}</p>
          <p className="text-xs text-slate-400">Terdaftar {formatDate(user.createdAt)}</p>
        </div>
      </div>

      <Input label="Nama Lengkap"  {...register('name')}    error={errors.name?.message}  required />
      <Input type="email" label="Email" {...register('email')} error={errors.email?.message} required />
      <div className="grid sm:grid-cols-2 gap-5">
        <Input label="Telepon"  {...register('phone')}   error={errors.phone?.message}   placeholder="+62..." />
        <Input label="Alamat"   {...register('address')} error={errors.address?.message} placeholder="Alamat..." />
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <Controller
          control={control}
          name="role"
          render={({ field }) => (
            <Select
              label="Role"
              options={[
                { value: 'USER',  label: 'Pelanggan'      },
                { value: 'ADMIN', label: 'Administrator'  },
              ]}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
        <div className="flex items-end pb-1">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" {...register('isActive')} className="w-4 h-4 text-primary-600 rounded border-slate-300" />
            <div>
              <span className="text-sm font-medium text-slate-700">Akun Aktif</span>
              <p className="text-xs text-slate-400">Pengguna dapat login</p>
            </div>
          </label>
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-2 border-t border-slate-100">
        <Button type="button" variant="ghost" onClick={onClose}>Batal</Button>
        <Button type="submit" variant="primary" loading={isSubmitting}>Simpan Perubahan</Button>
      </div>
    </form>
  );
}

// ── View User detail modal ─────────────────────────────────
function ViewUserModal({ user, onClose, onEdit }: { user: User; onClose: () => void; onEdit: () => void }) {
  const rows: { label: string; value: string | null | undefined }[] = [
    { label: 'Email',        value: user.email },
    { label: 'Telepon',      value: user.phone },
    { label: 'Alamat',       value: user.address },
    { label: 'Terdaftar',    value: formatDate(user.createdAt) },
    { label: 'Terakhir Edit',value: formatRelative(user.updatedAt) },
  ];

  return (
    <div className="p-6 space-y-5">
      {/* Avatar */}
      <div className="flex items-center gap-5 pb-5 border-b border-slate-100">
        <div className="w-16 h-16 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-2xl shrink-0">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">{user.name}</h3>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant={user.role === 'ADMIN' ? 'warning' : 'info'}>
              {ROLE_LABELS[user.role]}
            </Badge>
            <Badge variant={user.isActive ? 'success' : 'default'}>
              {user.isActive ? 'Aktif' : 'Non-aktif'}
            </Badge>
          </div>
        </div>
      </div>

      {/* Detail rows */}
      <div className="space-y-3">
        {rows.map((row) => (
          row.value ? (
            <div key={row.label} className="flex items-start gap-4">
              <span className="text-xs font-medium text-slate-500 w-28 shrink-0 pt-0.5">{row.label}</span>
              <span className="text-sm text-slate-800 break-all">{row.value}</span>
            </div>
          ) : null
        ))}
      </div>

      <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
        <Button variant="ghost" onClick={onClose}>Tutup</Button>
        <Button variant="primary" onClick={onEdit} iconLeft={<Pencil className="w-4 h-4" />}>
          Edit Pengguna
        </Button>
      </div>
    </div>
  );
}

// ── Main page ──────────────────────────────────────────────
export default function UsersAdminPage() {
  const [page, setPage]           = useState(1);
  const [search, setSearch]       = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const debouncedSearch           = useDebounce(search, 400);

  const viewModal   = useModal<User>();
  const editModal   = useModal<User>();
  const deleteModal = useModal<User>();
  const deleteMutation = useDeleteUser();

  const { data: statsData } = useDashboardStats();
  const stats = statsData?.data;

  const { data, isLoading } = useUsers({
    page, limit: 15,
    keyword:  debouncedSearch || undefined,
    role:     (roleFilter as 'ADMIN' | 'USER') || undefined,
  });
  const users = data?.data ?? [];
  const meta  = data?.meta;

  const handleDelete = async () => {
    if (!deleteModal.data) return;
    await deleteMutation.mutateAsync(deleteModal.data.id);
    deleteModal.close();
  };

  const openEdit = (user: User) => {
    viewModal.close();
    editModal.open(user);
  };

  const columns = [
    {
      key: 'user',
      header: 'Pengguna',
      render: (row: User) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-sm shrink-0">
            {row.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-slate-800 truncate">{row.name}</p>
            <p className="text-xs text-slate-400 truncate">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'phone',
      header: 'Telepon',
      render: (row: User) => (
        <span className="text-sm text-slate-600">{row.phone ?? <span className="text-slate-300">—</span>}</span>
      ),
    },
    {
      key: 'role',
      header: 'Role',
      render: (row: User) => (
        <Badge variant={row.role === 'ADMIN' ? 'warning' : 'info'}>
          {ROLE_LABELS[row.role]}
        </Badge>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row: User) => (
        <Badge variant={row.isActive ? 'success' : 'default'}>
          {row.isActive ? 'Aktif' : 'Non-aktif'}
        </Badge>
      ),
    },
    {
      key: 'date',
      header: 'Terdaftar',
      render: (row: User) => (
        <span className="text-xs text-slate-500">{formatDate(row.createdAt, 'dd/MM/yyyy')}</span>
      ),
    },
    {
      key: 'actions',
      header: 'Aksi',
      className: 'text-right',
      render: (row: User) => (
        <div className="flex items-center justify-end gap-1">
          <button
            onClick={() => viewModal.open(row)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
            aria-label="Lihat detail"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => editModal.open(row)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
            aria-label="Edit"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => deleteModal.open(row)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            aria-label="Hapus"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Manajemen Pengguna</h1>
            <p className="text-slate-500 text-sm">{meta?.total ?? 0} pengguna terdaftar</p>
          </div>
        </div>
      </div>

      {/* Stats mini cards */}
      {stats && (
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
              <Users className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <p className="text-lg font-bold text-slate-900">{stats.users.total}</p>
              <p className="text-xs text-slate-500">Total Pengguna</p>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
            <div className="w-9 h-9 bg-amber-100 rounded-lg flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
            </div>
            <div>
              <p className="text-lg font-bold text-slate-900">{stats.users.admins}</p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
            <div className="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
              <UserCircle2 className="w-4 h-4 text-green-600" />
            </div>
            <div>
              <p className="text-lg font-bold text-slate-900">{stats.users.customers}</p>
              <p className="text-xs text-slate-500">Pelanggan</p>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Cari nama atau email..."
            className="w-full pl-9 pr-9 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-primary-500"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <select
          value={roleFilter}
          onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
          className="px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 bg-white focus:outline-none focus:border-primary-500 min-w-[140px]"
        >
          <option value="">Semua Role</option>
          <option value="ADMIN">Administrator</option>
          <option value="USER">Pelanggan</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <Table
          columns={columns}
          data={users}
          loading={isLoading}
          keyExtractor={(r) => r.id}
          emptyMessage="Belum ada pengguna"
        />
      </div>

      {meta && meta.totalPages > 1 && (
        <Pagination meta={meta} onPageChange={setPage} />
      )}

      {/* View detail modal */}
      <Modal
        isOpen={viewModal.isOpen}
        onClose={viewModal.close}
        title="Detail Pengguna"
        size="md"
      >
        {viewModal.data && (
          <ViewUserModal
            user={viewModal.data}
            onClose={viewModal.close}
            onEdit={() => openEdit(viewModal.data!)}
          />
        )}
      </Modal>

      {/* Edit modal */}
      <Modal isOpen={editModal.isOpen} onClose={editModal.close} title="Edit Pengguna" size="md">
        {editModal.data && (
          <EditUserModal user={editModal.data} onClose={editModal.close} />
        )}
      </Modal>

      {/* Confirm delete */}
      <ConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.close}
        onConfirm={handleDelete}
        title="Hapus Pengguna"
        message={`Hapus pengguna "${deleteModal.data?.name}" (${deleteModal.data?.email})? Tindakan ini tidak dapat dibatalkan.`}
        confirmLabel="Hapus"
        loading={deleteMutation.isPending}
      />
    </div>
  );
}
