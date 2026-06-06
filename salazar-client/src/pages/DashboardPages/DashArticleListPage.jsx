import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { articleImageOptions } from '../../lib/articleImages';
import {
  articleFormPayload,
  createArticle,
  deleteArticle,
  loadArticles,
  updateArticle,
} from '../../lib/articles';

const PAGE_SIZE = 5;
const statuses = ['published', 'draft', 'archived'];
const blankForm = {
  name: '',
  title: '',
  category: '',
  status: 'draft',
  author: '',
  imageKey: 'venom1',
  content: '',
};

const formatDate = (value) => {
  try {
    return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(new Date(value));
  } catch {
    return value;
  }
};

export default function DashArticleListPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [message, setMessage] = useState('');
  const [articleRows, setArticleRows] = useState([]);
  const [modal, setModal] = useState({ open: false, id: null });
  const [form, setForm] = useState(blankForm);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadArticles()
      .then(setArticleRows)
      .catch((error) => setMessage(error.message || 'Unable to load articles from MongoDB.'))
      .finally(() => setIsLoading(false));
  }, []);

  const filteredArticles = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase();

    return articleRows.filter((article) => {
      const matchesSearch =
        !normalized ||
        String(article.title || '').toLowerCase().includes(normalized) ||
        String(article.author || '').toLowerCase().includes(normalized) ||
        String(article.category || '').toLowerCase().includes(normalized);

      const matchesStatus =
        statusFilter === 'all' || String(article.status || '').toLowerCase() === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter, articleRows]);

  const pageCount = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const pageItems = filteredArticles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openModal = (article) => {
    setModal({ open: true, id: article?.id ?? null });
    setForm(
      article
        ? {
            ...blankForm,
            ...article,
            content: Array.isArray(article.content) ? article.content.join('\n') : '',
          }
        : { ...blankForm }
    );
    setErrors({});
    setMessage('');
  };

  const closeModal = () => {
    setModal({ open: false, id: null });
    setForm({ ...blankForm });
    setErrors({});
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    setErrors({});
    setMessage('');

    try {
      const payload = articleFormPayload(form);
      const savedArticle = modal.id
        ? await updateArticle(modal.id, payload)
        : await createArticle(payload);

      setArticleRows((prev) =>
        modal.id
          ? prev.map((article) => (article.id === modal.id ? savedArticle : article))
          : [savedArticle, ...prev]
      );
      setMessage(modal.id ? 'Article updated in MongoDB.' : 'Article saved to MongoDB.');
      closeModal();
    } catch (error) {
      setErrors(error.errors || {});
      setMessage(error.message || 'Unable to save article.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteArticle(id);
      setArticleRows((prev) => prev.filter((article) => article.id !== id));
      setMessage('Article deleted from MongoDB.');
    } catch (error) {
      setMessage(error.message || 'Unable to delete article.');
    }
  };

  const handlePage = (value) => {
    setPage(value);
  };

  return (
    <div className="p-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="mb-2 text-4xl font-light text-gray-900">Articles</h1>
          <p className="text-gray-600">Create, edit, publish, archive, and delete articles from MongoDB.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            to="/dashboard"
            className="rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Back to Dashboard
          </Link>
          <button
            type="button"
            onClick={() => openModal()}
            className="rounded-xl bg-gray-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-gray-700"
          >
            Add Article
          </button>
        </div>
      </div>

      {message && (
        <div className="mb-6 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
          {message}
        </div>
      )}

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <input
          type="text"
          value={searchTerm}
          placeholder="Search by title, author, category..."
          onChange={(event) => {
            setSearchTerm(event.target.value);
            setPage(1);
          }}
          className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-200"
        />
        <select
          value={statusFilter}
          onChange={(event) => {
            setStatusFilter(event.target.value);
            setPage(1);
          }}
          className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-200"
        >
          <option value="all">All Status</option>
          {statuses.map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full border-collapse text-left text-sm">
          <thead className="bg-zinc-100 text-gray-600">
            <tr>
              <th className="px-5 py-4 font-semibold uppercase tracking-[0.16em]">ID</th>
              <th className="px-5 py-4 font-semibold uppercase tracking-[0.16em]">Title</th>
              <th className="px-5 py-4 font-semibold uppercase tracking-[0.16em]">Category</th>
              <th className="px-5 py-4 font-semibold uppercase tracking-[0.16em]">Status</th>
              <th className="px-5 py-4 font-semibold uppercase tracking-[0.16em]">Author</th>
              <th className="px-5 py-4 font-semibold uppercase tracking-[0.16em]">Created</th>
              <th className="px-5 py-4 font-semibold uppercase tracking-[0.16em]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan="7" className="px-5 py-10 text-center text-sm text-gray-500">
                  Loading articles from MongoDB...
                </td>
              </tr>
            ) : pageItems.length ? (
              pageItems.map((article) => (
                <tr key={article.id} className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="px-5 py-4 text-gray-700">{article.id}</td>
                  <td className="px-5 py-4 font-medium text-gray-900">{article.title}</td>
                  <td className="px-5 py-4 text-gray-600">{article.category}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      article.status === 'published'
                        ? 'bg-emerald-100 text-emerald-700'
                        : article.status === 'draft'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                    >
                      {article.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-gray-700">{article.author}</td>
                  <td className="px-5 py-4 text-gray-600">{formatDate(article.createdAt)}</td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-2">
                      <Link
                        to={`/articles/${article.name}`}
                        className="rounded-full border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-900 hover:bg-gray-50"
                      >
                        View
                      </Link>
                      <button
                        type="button"
                        onClick={() => openModal(article)}
                        className="rounded-full border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(article.id)}
                        className="rounded-full border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="px-5 py-10 text-center text-sm text-gray-500">
                  No articles match your search or filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-600">
          Showing {pageItems.length} of {filteredArticles.length} article{filteredArticles.length === 1 ? '' : 's'}.
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => handlePage(Math.max(page - 1, 1))}
            className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600">Page {page} of {pageCount}</span>
          <button
            type="button"
            disabled={page >= pageCount}
            onClick={() => handlePage(Math.min(page + 1, pageCount))}
            className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

      {modal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="border-b border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900">
                {modal.id ? 'Edit Article' : 'Add Article'}
              </h2>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Title</label>
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                  {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title}</p>}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Slug</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="auto-created from title"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Category</label>
                  <input
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                  {errors.category && <p className="mt-1 text-xs text-red-600">{errors.category}</p>}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Author</label>
                  <input
                    name="author"
                    value={form.author}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                  {errors.author && <p className="mt-1 text-xs text-red-600">{errors.author}</p>}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Status</label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                  {errors.status && <p className="mt-1 text-xs text-red-600">{errors.status}</p>}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Image</label>
                  <select
                    name="imageKey"
                    value={form.imageKey}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  >
                    {articleImageOptions.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Content</label>
                <textarea
                  name="content"
                  value={form.content}
                  onChange={handleChange}
                  rows={8}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
                {errors.content && <p className="mt-1 text-xs text-red-600">{errors.content}</p>}
              </div>

              <div className="flex justify-end gap-3 border-t border-gray-200 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="rounded-lg bg-gray-900 px-4 py-2 text-white hover:bg-gray-800 disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : modal.id ? 'Update Article' : 'Save Article'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
