import Button from '../components/Button';
import ja from '../assets/ja.jpg';
import theGOAT from '../assets/theGOAT.jpg';
import noaura from '../assets/noaura.jpg';
import canada2tuff from '../assets/canada2tuff.jpg';
import '../styles/minimal-aesthetic.css';

const AboutPage = () => {
  return (
    <div className="min-h-screen minimal-bg text-elegant">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-12">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image/Visual */}
          <div className="fade-in-up">
            <div className="w-80 h-80 lg:w-96 lg:h-96 mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                <div className="w-full h-full overflow-hidden">
                  <img src={ja} alt="Ja" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="fade-in-up stagger-1">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              About Shai Saint-Louis
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Certified hooper
            </p>
            
            <div className="flex gap-4 mb-8">
              <Button 
                to="/" 
                variant="primary"
                className="btn-elegant px-8 py-3 text-sm font-medium"
              >
                Back Home
              </Button>
              <Button 
                to="/articles"
                className="btn-elegant px-8 py-3 text-sm font-medium"
              >
                View Articles
              </Button>
            </div>
            
            <p className="text-sm text-gray-400 italic">
              "my whole life is consistent"
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 fade-in-up stagger-1">
           
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm fade-in-up stagger-2">
              <img src={theGOAT} alt="The GOAT" className="h-64 w-full object-cover" />
            </div>

            <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm fade-in-up stagger-3">
              <img src={noaura} alt="No Aura" className="h-64 w-full object-cover object-top" />
            </div>

            <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm fade-in-up stagger-4">
              <img src={canada2tuff} alt="Canada 2 Tuff" className="h-64 w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Content Blocks */}
            <div className="fade-in-up">
              <h2 className="text-4xl font-bold text-gray-900 mb-8">
                Areas of Focus
              </h2>
              
              <div className="space-y-6">
                <div className="minimal-card">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Web Development</h3>
                  <p className="text-gray-600">
                    Creating responsive, performant web applications with modern technologies and best practices.
                  </p>
                </div>
                
                <div className="minimal-card">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">UI/UX Design</h3>
                  <p className="text-gray-600">
                    Designing intuitive interfaces that delight users and drive engagement through thoughtful user experiences.
                  </p>
                </div>
                
                <div className="minimal-card">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Performance Optimization</h3>
                  <p className="text-gray-600">
                    Optimizing applications for speed, scalability, and exceptional user experience across all devices.
                  </p>
                </div>
              </div>
            </div>

            {/* Visual Grid */}
            <div className="fade-in-up stagger-2">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                </div>
                <div className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                </div>
                <div className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                </div>
                <div className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
