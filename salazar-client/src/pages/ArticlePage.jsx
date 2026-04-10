import { useParams } from 'react-router-dom';
import Button from '../components/Button';
import articles from '../assets/article-content.js';

function ArticlePage() {
  const { name } = useParams();
  const article = articles.find((item) => item.name === name);

  if (!article) {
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
          <div className="flex aspect-[4/3] items-center justify-center rounded-[1.75rem] border-2 border-zinc-900 bg-zinc-200">
            <div className="h-24 w-24 rounded-full border-2 border-zinc-300 bg-zinc-100" />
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
