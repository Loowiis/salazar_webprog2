import { Link } from 'react-router-dom';
import Button from './Button';
import { getArticleImage } from '../lib/articleImages';

const ArticleList = ({ articles }) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {articles.map((article, index) => (
        <article key={article.name} className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
          <div className="overflow-hidden rounded-[1.25rem] border border-zinc-200 bg-zinc-200">
            <img
              src={getArticleImage(article.imageKey)}
              alt={article.title}
              className="h-52 w-full object-cover"
            />
          </div>
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
            Article {String(index + 1).padStart(2, '0')}
          </p>
          <h3 className="mt-2 text-lg font-semibold text-zinc-900">{article.title}</h3>
          <p className="mt-3 text-sm leading-6 text-zinc-600">
            {article.content?.[0]?.substring(0, 150) || 'No preview available.'}...
          </p>
          <Link to={`/articles/${article.name}`}> 
            <Button className="mt-4">View More</Button>
          </Link>
        </article>
      ))}
    </div>
  );
};

export default ArticleList;
