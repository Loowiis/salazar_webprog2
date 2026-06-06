import { useEffect, useState } from 'react';
import Button from '../components/Button';
import logo from '../assets/shai.png';
import canada from '../assets/canada.jpg';
import tuffest from '../assets/tuffest.jpg';
import smile from '../assets/smile.jpg';
import braids from '../assets/braids.jpg';
import '../styles/minimal-aesthetic.css';

const HomePage = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 15;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 15;
      setMousePosition({ x, y });
    };

    const imageContainer = document.getElementById('image-3d');
    if (imageContainer) {
      imageContainer.addEventListener('mousemove', handleMouseMove);
      return () => {
        imageContainer.removeEventListener('mousemove', handleMouseMove);
      };
    }
  }, []);

  return (
    <div className="min-h-screen minimal-bg text-elegant">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-12">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="fade-in-up">
            <div className="mb-8">
              <img 
                src={logo} 
                alt="Shai" 
                className="h-16 w-16 rounded-2xl shadow-lg"
              />
            </div>
            
            <h1 className="text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
              Shai Saint-Louis
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Certified hooper 
            </p>
            
            <div className="flex gap-4 mb-8">
              <Button 
                to="/about" 
                variant="primary"
                className="btn-elegant px-8 py-3 text-sm font-medium"
              >
                Discover
              </Button>
              <Button 
                to="/articles"
                className="btn-elegant px-8 py-3 text-sm font-medium"
              >
                Articles
              </Button>
            </div>
            
            <p className="text-sm text-gray-400 italic">
              "my whole life is consistent"
            </p>
          </div>

          {/* 3D Animated Image */}
          <div id="image-3d" className="image-3d-container">
            <div 
              className="image-3d relative w-96 h-96 mx-auto"
              style={{
                transform: `rotateY(${mousePosition.x}deg) rotateX(${-mousePosition.y}deg)`,
              }}
            >
              <div className="w-full h-full bg-white rounded-3xl shadow-2xl overflow-hidden">
                <img 
                  src={canada} 
                  alt="Canada" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Features Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 fade-in-up stagger-1">
            Aura
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="minimal-card fade-in-up stagger-2">
              <div className="w-full h-64 overflow-hidden rounded-lg mb-4">
                <img src={tuffest} alt="Tuffest" className="w-full h-full object-cover" />
              </div>
              <div className="text-5xl font-bold text-gray-900 mb-4"></div>
              <h3 className="text-lg font-medium text-gray-800 mb-2"></h3>
              <p className="text-gray-600"></p>
            </div>
            
            <div className="minimal-card fade-in-up stagger-3">
              <div className="w-full h-64 overflow-hidden rounded-lg mb-4">
                <img src={smile} alt="Smile" className="w-full h-full object-cover" />
              </div>
              <div className="text-5xl font-bold text-gray-900 mb-4"></div>
              <h3 className="text-lg font-medium text-gray-800 mb-2"></h3>
              <p className="text-gray-600"></p>
            </div>
            
            <div className="minimal-card fade-in-up stagger-4">
              <div className="w-full h-64 overflow-hidden rounded-lg mb-4">
                <img src={braids} alt="Braids" className="w-full h-full object-cover" />
              </div>
              <div className="text-5xl font-bold text-gray-900 mb-4"></div>
              <h3 className="text-lg font-medium text-gray-800 mb-2"></h3>
              <p className="text-gray-600"></p>
            </div>
          </div>
        </div>
      </section>

      {/* Simple CTA */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center fade-in-up">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Let's Create Something Amazing
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join me on this journey of creativity and innovation.
          </p>
          <Button 
            to="/auth/signup" 
            variant="primary"
            className="btn-elegant px-12 py-4 text-sm font-medium"
          >
            Get Started
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;