import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Button from '../components/Button';
import { getArticleImage } from '../lib/articleImages';
import { loadArticle } from '../lib/articles';

function ArticlePage() {
  const { name } = useParams();
  const [article, setArticle] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isActive = true;

    loadArticle(name)
      .then((nextArticle) => {
        if (!isActive) return;
        setArticle(nextArticle);
        setError('');
      })
      .catch((loadError) => {
        if (!isActive) return;
        setArticle(null);
        setError(loadError.message || 'Article not found.');
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [name]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-100 px-4 py-20">
        <p className="text-sm text-zinc-600">Loading article from MongoDB...</p>
      </div>
    );
  }

  if (!article || error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-100 px-4 py-20">
        <div className="w-full max-w-3xl rounded-[2rem] border border-zinc-300 bg-white p-10 text-center shadow-[0_25px_50px_-25px_rgba(15,23,42,0.5)]">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-4">Article Not Found</p>
          <h1 className="text-3xl font-bold text-zinc-900 mb-4">We couldn't find that article</h1>
          <p className="mx-auto max-w-xl text-sm leading-7 text-zinc-600 mb-8">
            The article you tried to access does not exist or may have been removed. Head back to the article list to continue exploring.
          </p>
          <Button to="/articles">Back to Articles</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6">
            <Button to="/articles">Back to Articles</Button>
          </div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
            Article
          </p>
          <h1 className="text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            {article.name.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
          </p>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="overflow-hidden rounded-[1.75rem] border-2 border-zinc-900 bg-zinc-200">
            <img
              src={getArticleImage(article.imageKey)}
              alt={article.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-5 text-zinc-700">
            {article.content.map((paragraph, index) => (
              <p key={index} className="text-base leading-7 whitespace-pre-wrap">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 border-t-2 border-zinc-900 pt-6">
            <Button to="/articles">Back to Articles</Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ArticlePage;
