import { apiRequest } from './api';

export const loadArticles = (options = {}) => {
  const status = options.status ? `?status=${encodeURIComponent(options.status)}` : '';
  return apiRequest(`/articles${status}`);
};

export const loadArticle = (name) => apiRequest(`/articles/${name}`);

export const createArticle = (article) =>
  apiRequest('/articles', {
    method: 'POST',
    body: JSON.stringify(article),
  });

export const updateArticle = (id, article) =>
  apiRequest(`/articles/${id}`, {
    method: 'PUT',
    body: JSON.stringify(article),
  });

export const deleteArticle = (id) =>
  apiRequest(`/articles/${id}`, {
    method: 'DELETE',
  });

export const articleFormPayload = (form) => ({
  name: String(form.name || form.title).trim(),
  title: String(form.title).trim(),
  category: String(form.category).trim(),
  status: String(form.status || 'draft').trim().toLowerCase(),
  author: String(form.author).trim(),
  imageKey: String(form.imageKey || 'venom1').trim(),
  content: String(form.content || '')
    .split(/\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean),
});
