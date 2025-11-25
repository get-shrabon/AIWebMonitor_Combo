import React from 'react';
import { Link } from 'react-router-dom';
import { Palette, Code, Download, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-2">
              <Palette className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">Component Builder</span>
            </div>
            <nav className="flex space-x-8">
              <Link to="/builder" className="text-gray-700 hover:text-blue-600 font-medium">
                Builder
              </Link>
              <a href="#features" className="text-gray-700 hover:text-blue-600 font-medium">
                Features
              </a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 font-medium">
                About
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Build UI Components
            <span className="text-blue-600 block">Visually & Export Code</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Drag and drop components to build custom UI sections, customize properties in real-time, 
            and export clean code in HTML, React, Vue, or Tailwind CSS formats.
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/builder"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Start Building
            </Link>
            <a
              href="#features"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold border border-blue-600 hover:bg-blue-50 transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Features */}
        <section id="features" className="mt-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-lg text-gray-600">Everything you need to build and export UI components</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Palette className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Visual Builder</h3>
              <p className="text-gray-600">Drag and drop components to build layouts visually without writing code.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Code className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Multi-Format Export</h3>
              <p className="text-gray-600">Export your designs as HTML, React, Vue, or Tailwind CSS components.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-time Preview</h3>
              <p className="text-gray-600">See your changes instantly with live preview and property editing.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Download className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Custom Components</h3>
              <p className="text-gray-600">Upload your own component definitions and extend the library.</p>
            </div>
          </div>
        </section>

        {/* Demo Image */}
        <section className="mt-24">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&h=600&fit=crop"
              alt="Component Builder Interface"
              className="w-full h-96 object-cover"
            />
          </div>
        </section>

        {/* About */}
        <section id="about" className="mt-24 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">About This Tool</h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-600 mb-6">
              This component builder is designed for developers and designers who want to rapidly prototype 
              UI components and export clean, production-ready code. No authentication required - just start building!
            </p>
            <p className="text-gray-600">
              Built with React, TypeScript, and Tailwind CSS. Features drag-and-drop functionality, 
              real-time property editing, and multi-format code export capabilities.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2025 Component Builder. Built with ❤️ by <a rel='nofollow' target='_blank' href="https://meku.dev" className="text-blue-600 hover:text-blue-700">Meku.dev</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}