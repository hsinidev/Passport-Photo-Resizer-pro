import React from 'react';
import Layout from './components/Layout';
import PhotoResizerTool from './components/PhotoResizerTool';
import SeoArticle from './components/SeoArticle';

const App: React.FC = () => {
    return (
        <Layout>
            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl flex flex-col gap-16 items-center relative z-10">
                {/* Centralized Header */}
                <header className="text-center space-y-8 mt-12 md:mt-20 max-w-4xl animate-fade-in-down">
                    <div className="inline-block">
                        <h1 className="text-5xl md:text-7xl font-black tracking-tighter">
                            <span className="text-white drop-shadow-2xl">Passport</span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 drop-shadow-2xl ml-3">
                                Photo Resizer
                            </span>
                        </h1>
                    </div>
                    <p className="text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed font-light opacity-90">
                        Create compliant passport and visa photos securely in your browser. 
                        <br className="hidden md:block" />
                        <span className="inline-flex items-center gap-2 mt-4 bg-white/5 backdrop-blur-md border border-white/10 px-5 py-2 rounded-full text-cyan-300 font-medium text-sm hover:bg-white/10 transition-colors cursor-default shadow-lg shadow-cyan-900/20">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                            100% Private. No Uploads. Free Forever.
                        </span>
                    </p>
                </header>
                
                {/* Main Tool Section - Floating Animation Added */}
                <main className="w-full animate-fade-in-up animation-delay-200 flex flex-col items-center gap-24 animate-float">
                    <PhotoResizerTool />
                    
                    <div className="w-full">
                       <SeoArticle />
                    </div>
                </main>
            </div>
            <style jsx>{`
                @keyframes fade-in-down {
                    0% { opacity: 0; transform: translateY(-30px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                @keyframes fade-in-up {
                    0% { opacity: 0; transform: translateY(30px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                }
                .animate-fade-in-down { animation: fade-in-down 0.8s ease-out forwards; }
                .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
                .animate-float { animation: float 6s ease-in-out infinite; }
                .animation-delay-200 { animation-delay: 0.2s; }
            `}</style>
        </Layout>
    );
};

export default App;