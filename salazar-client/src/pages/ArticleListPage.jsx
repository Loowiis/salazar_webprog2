import Button from '../components/Button';
import ArticleList from '../components/ArticleList';
import articles from '../assets/article-content.js';
import '../styles/minimal-aesthetic.css';

const ArticleListPage = () => {
  return (
    <div className="min-h-screen minimal-bg text-elegant">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="fade-in-up">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Articles & Insights
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
              Exploring web development, design principles, and innovative solutions 
              through thoughtful articles and practical insights.
            </p>
            
            <div className="flex gap-4 justify-center mb-8">
              <Button 
                to="/" 
                variant="primary"
                className="btn-elegant px-8 py-3 text-sm font-medium"
              >
                Back Home
              </Button>
              <Button 
                to="/about"
                className="btn-elegant px-8 py-3 text-sm font-medium"
              >
                About Me
              </Button>
            </div>
            
            <p className="text-sm text-gray-400 italic">
              "sharing knowledge, building community"
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Featured Articles
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Dive into topics ranging from modern web development to design patterns 
              and performance optimization strategies.
            </p>
          </div>

          <div className="fade-in-up stagger-1">
            <ArticleList articles={articles} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center fade-in-up">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Want to collaborate?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Have a project in mind or interested in discussing web development topics?
          </p>
          <Button 
            to="/auth/signup" 
            variant="primary"
            className="btn-elegant px-12 py-4 text-sm font-medium"
          >
            Get In Touch
          </Button>
        </div>
      </section>
    </div>
  );
}

export default ArticleListPage;