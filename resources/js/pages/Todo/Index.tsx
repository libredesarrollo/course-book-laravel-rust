import { Head, router, useForm } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

import { Input, buttonStyles } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';
import type { Todo } from '../../types';

interface Props {
    todos: Todo[];
}

export default function Index({ todos }: Props) {
    const [items, setItems] = useState<Todo[]>(todos);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editingName, setEditingName] = useState('');
    const [dragId, setDragId] = useState<number | null>(null);
    const editInputRef = useRef<HTMLInputElement | null>(null);

    const createForm = useForm({ name: '' });

    useEffect(() => {
        setItems(todos);
    }, [todos]);

    useEffect(() => {
        if (editingId !== null) {
            editInputRef.current?.focus();
            editInputRef.current?.select();
        }
    }, [editingId]);

    const pending = items.filter((todo) => !toBool(todo.status)).length;

    function toBool(status: boolean | number): boolean {
        return status === true || status === 1;
    }

    function submitCreate(e: React.FormEvent) {
        e.preventDefault();
        if (!createForm.data.name.trim()) return;

        createForm.post('/todo', {
            preserveScroll: true,
            onSuccess: () => createForm.reset('name'),
        });
    }

    function startEdit(todo: Todo) {
        setEditingId(todo.id);
        setEditingName(todo.name);
    }

    function cancelEdit() {
        setEditingId(null);
        setEditingName('');
    }

    function saveEdit(todo: Todo) {
        const name = editingName.trim();
        if (!name || name === todo.name) {
            cancelEdit();
            return;
        }

        router.put(
            `/todo/${todo.id}`,
            { name },
            {
                preserveScroll: true,
                onSuccess: () => cancelEdit(),
            },
        );
    }

    function deleteTodo(todo: Todo) {
        if (!confirm('Are you sure you want to delete this todo?')) return;
        router.delete(`/todo/${todo.id}`, { preserveScroll: true });
    }

    function deleteAll() {
        if (!confirm('Are you sure you want to delete ALL todos? This cannot be undone.')) return;
        router.delete('/todo/destroy-all', { preserveScroll: true });
    }

    function toggleStatus(todo: Todo) {
        const previous = toBool(todo.status);
        const next = !previous;

        setItems((current) =>
            current.map((item) => (item.id === todo.id ? { ...item, status: next } : item)),
        );

        router.put(
            `/todo/status/${todo.id}`,
            { status: next ? '1' : '0' },
            {
                preserveScroll: true,
                preserveState: true,
                onError: () => {
                    setItems((current) =>
                        current.map((item) => (item.id === todo.id ? { ...item, status: previous } : item)),
                    );
                },
            },
        );
    }

    function onDragStart(id: number) {
        setDragId(id);
    }

    function onDragOver(e: React.DragEvent<HTMLLIElement>) {
        e.preventDefault();
    }

    function onDrop(targetId: number) {
        if (dragId === null || dragId === targetId) return;

        const current = [...items];
        const from = current.findIndex((t) => t.id === dragId);
        const to = current.findIndex((t) => t.id === targetId);
        if (from === -1 || to === -1) return;

        const [moved] = current.splice(from, 1);
        current.splice(to, 0, moved);

        const reordered = current.map((todo, index) => ({ ...todo, count: index }));
        setItems(reordered);
        setDragId(null);

        router.post(
            '/todo/order',
            { ids: reordered.map((todo) => todo.id) },
            { preserveScroll: true, preserveState: true },
        );
    }

    return (
        <AppLayout title="Todos">
            <Head title="Todo" />

            <div className="mx-auto max-w-2xl space-y-6">
                <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
                    <div className="mb-4 flex items-center justify-between gap-4">
                        <div>
                            <p className="text-sm text-zinc-500">
                                {pending} pending / {items.length} total
                            </p>
                        </div>
                        {items.length > 0 && (
                            <button
                                type="button"
                                onClick={deleteAll}
                                className={buttonStyles({ variant: 'danger', size: 'sm' })}
                            >
                                Delete all
                            </button>
                        )}
                    </div>

                    <form onSubmit={submitCreate} className="flex gap-2">
                        <div className="flex-1">
                            <Input
                                value={createForm.data.name}
                                onChange={(e) => createForm.setData('name', e.target.value)}
                                placeholder="Add a new todo..."
                                aria-label="New todo"
                            />
                            {createForm.errors.name && (
                                <p className="mt-1 text-sm text-red-600">{createForm.errors.name}</p>
                            )}
                        </div>
                        <button
                            type="submit"
                            disabled={createForm.processing}
                            className={buttonStyles()}
                        >
                            Add
                        </button>
                    </form>
                </div>

                <div className="rounded-lg border border-zinc-200 bg-white shadow-sm">
                    {items.length === 0 ? (
                        <p className="px-6 py-10 text-center text-sm text-zinc-500">
                            No todos yet. Add one above.
                        </p>
                    ) : (
                        <ul className="divide-y divide-zinc-200">
                            {items.map((todo) => {
                                const done = toBool(todo.status);
                                const isEditing = editingId === todo.id;

                                return (
                                    <li
                                        key={todo.id}
                                        draggable={!isEditing}
                                        onDragStart={() => onDragStart(todo.id)}
                                        onDragOver={onDragOver}
                                        onDrop={() => onDrop(todo.id)}
                                        className="flex items-center gap-3 px-4 py-3"
                                    >
                                        <button
                                            type="button"
                                            className="cursor-grab text-zinc-400 hover:text-zinc-600"
                                            title="Drag to reorder"
                                            aria-label="Drag to reorder"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                                                <path fillRule="evenodd" d="M2 4.75A.75.75 0 0 1 2.75 4h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 4.75Zm0 5A.75.75 0 0 1 2.75 9h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 9.75Zm0 5a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
                                            </svg>
                                        </button>

                                        <input
                                            type="checkbox"
                                            checked={done}
                                            onChange={() => toggleStatus(todo)}
                                            className="h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900"
                                            aria-label={`Mark ${todo.name} as ${done ? 'pending' : 'done'}`}
                                        />

                                        <div className="min-w-0 flex-1">
                                            {isEditing ? (
                                                <form
                                                    onSubmit={(e) => {
                                                        e.preventDefault();
                                                        saveEdit(todo);
                                                    }}
                                                    className="flex items-center gap-2"
                                                >
                                                    <Input
                                                        ref={editInputRef}
                                                        value={editingName}
                                                        onChange={(e) => setEditingName(e.target.value)}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Escape') cancelEdit();
                                                        }}
                                                    />
                                                    <button type="submit" className={buttonStyles({ size: 'sm' })}>
                                                        Save
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={cancelEdit}
                                                        className="inline-flex items-center justify-center rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
                                                    >
                                                        Cancel
                                                    </button>
                                                </form>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onDoubleClick={() => startEdit(todo)}
                                                    className={[
                                                        'w-full truncate text-left text-sm',
                                                        done ? 'text-zinc-400 line-through' : 'text-zinc-900',
                                                    ].join(' ')}
                                                    title="Double click to edit"
                                                >
                                                    {todo.name}
                                                </button>
                                            )}
                                        </div>

                                        {!isEditing && (
                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => startEdit(todo)}
                                                    className="text-sm font-medium text-zinc-600 transition hover:text-zinc-900"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => deleteTodo(todo)}
                                                    className="text-sm font-medium text-red-600 transition hover:text-red-700"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>

                <p className="text-xs text-zinc-500">
                    Tip: double-click a todo to edit. Drag rows to reorder. Status toggle has a random server failure to demo optimistic rollback.
                </p>
            </div>
        </AppLayout>
    );
}
