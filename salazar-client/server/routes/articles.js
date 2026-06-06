import express from 'express';
import Article from '../models/Article.js';

const router = express.Router();

const slugify = (value) =>
  String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const normalizeArticleInput = (body) => ({
  name: slugify(body.name || body.title),
  title: String(body.title ?? '').trim(),
  category: String(body.category ?? '').trim(),
  status: String(body.status ?? 'draft').trim().toLowerCase(),
  author: String(body.author ?? '').trim(),
  imageKey: String(body.imageKey ?? 'venom1').trim(),
  content: Array.isArray(body.content)
    ? body.content.map((paragraph) => String(paragraph).trim()).filter(Boolean)
    : String(body.content ?? '')
        .split(/\r?\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean),
});

const validateArticle = (article) => {
  const errors = {};

  [
    ['title', 'Title'],
    ['name', 'Slug'],
    ['category', 'Category'],
    ['status', 'Status'],
    ['author', 'Author'],
  ].forEach(([key, label]) => {
    if (!article[key]) errors[key] = `${label} is required.`;
  });

  if (!article.content.length) {
    errors.content = 'Content is required.';
  }

  if (!['published', 'draft', 'archived'].includes(article.status)) {
    errors.status = 'Status must be published, draft, or archived.';
  }

  return errors;
};

const articleExists = async ({ name, excludeId }) => {
  const match = await Article.findOne({ _id: { $ne: excludeId }, name });
  return match ? { name: 'Article slug already exists.' } : {};
};

router.get('/', async (req, res, next) => {
  try {
    const query = req.query.status ? { status: req.query.status } : {};
    const articles = await Article.find(query).sort({ createdAt: -1 });
    return res.json(articles);
  } catch (error) {
    return next(error);
  }
});

router.get('/:name', async (req, res, next) => {
  try {
    const article = await Article.findOne({ name: req.params.name });

    if (!article) {
      return res.status(404).json({ message: 'Article not found.' });
    }

    return res.json(article);
  } catch (error) {
    return next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const input = normalizeArticleInput(req.body);
    const errors = {
      ...validateArticle(input),
      ...(await articleExists(input)),
    };

    if (Object.keys(errors).length) {
      return res.status(400).json({ errors });
    }

    const article = await Article.create(input);
    return res.status(201).json(article);
  } catch (error) {
    return next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const input = normalizeArticleInput(req.body);
    const errors = {
      ...validateArticle(input),
      ...(await articleExists({ ...input, excludeId: req.params.id })),
    };

    if (Object.keys(errors).length) {
      return res.status(400).json({ errors });
    }

    const article = await Article.findByIdAndUpdate(req.params.id, input, {
      new: true,
      runValidators: true,
    });

    if (!article) {
      return res.status(404).json({ message: 'Article not found.' });
    }

    return res.json(article);
  } catch (error) {
    return next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);

    if (!article) {
      return res.status(404).json({ message: 'Article not found.' });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
});

export default router;
