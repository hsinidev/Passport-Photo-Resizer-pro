
import React, { useState, useEffect, useRef, useCallback } from 'react';
import Modal from './Modal';

// --- EXPANDED CONTENT FOR MODALS (SEO & POLICY COMPLIANCE) ---

const CONTENT_GUIDE = `
### Comprehensive User Guide

**1. Introduction**
Welcome to the Passport Photo Resizer. This tool is designed to empower you to create compliant biometric photos for passports, visas, and ID cards directly from your browser. By processing everything locally, we ensure your privacy while providing professional-grade tools.

**2. Image Acquisition**
*   **Lighting:** Use natural, diffused sunlight. Face a window directly. Avoid direct sunlight which casts hard shadows.
*   **Background:** Stand 1 meter away from a plain white or off-white wall to minimize shadows behind you.
*   **Expression:** Maintain a neutral expression. Mouth closed, eyes open and looking directly at the camera.
*   **Attire:** Wear normal street clothes. Uniforms and camouflage are generally prohibited.

**3. Using the Tool**
*   **Step A:** Click "Choose an Image" to upload a JPEG or PNG.
*   **Step B:** Select your target standard (e.g., US Passport, Schengen Visa).
*   **Step C:** Use the crop box to align your face. The top dotted line should sit above your eyebrows, and the bottom line near your chin.
*   **Step D:** Click "Crop & Download".

**4. Troubleshooting**
If your image looks blurry, ensure you are uploading a high-resolution original file (at least 1000x1000 pixels). Avoid using screenshots.
`;

const CONTENT_ABOUT = `
### About Us

**Our Mission**
Passport Photo Resizer was founded on a simple principle: essential government services should be accessible, free, and private. We aim to democratize the process of obtaining travel documents by removing the barrier of expensive photo services.

**Technology & Privacy**
We utilize cutting-edge Client-Side technology (WebAssembly & Canvas API). This means **no servers touch your photos**. Your biometric data never leaves your device.

**The Developer**
This project is powered by **HSINI MOHAMED**, a passionate Full Stack Developer dedicated to creating intuitive web solutions.
*   **Portfolio:** https://github.com/hsinidev
*   **Contact:** hsini.web@gmail.com
*   **Website:** doodax.com
`;

const CONTENT_CONTACT = `
### Contact Information

We value your feedback and are here to assist you.

**Direct Contact**
*   **Email:** hsini.web@gmail.com
*   **Response Time:** We aim to reply to all inquiries within 24-48 hours.

**Developer Profile**
*   **Name:** HSINI MOHAMED
*   **GitHub:** https://github.com/hsinidev
*   **Website:** doodax.com

**Legal Inquiries**
For DMCA or legal matters, please use the subject line "LEGAL: [Issue Name]" when emailing.
`;

const CONTENT_PRIVACY = `
### Privacy Policy

**Effective Date:** October 27, 2023

**1. Introduction**
Welcome to Passport Photo Resizer ("we," "our," or "us"). We are committed to protecting your privacy. This Privacy Policy explains how your information is handled when you use our website located at doodax.com.

**2. Data Minimization & Local Processing**
**Crucial:** We do NOT collect, store, or transmit the photos you upload.
*   **Mechanism:** All image processing is performed locally on your device using the browser's Canvas API.
*   **No Uploads:** Your biometric data never leaves your computer/phone. It is never sent to our servers or any third-party cloud storage.

**3. Information We Collect**
We collect minimal non-personal information to improve our service:
*   **Usage Data:** We may use standard web analytics to track page views, visit duration, and browser type. This data is anonymized.
*   **Cookies:** We use cookies solely for site functionality and analytics. We do not use cookies for tracking your behavior across other sites.

**4. Advertising**
We may display third-party advertisements. These third parties may collect information about your visits to this and other websites to provide relevant ads. This is subject to their own privacy policies.

**5. CCPA & GDPR Rights**
Although we do not store your personal data, we respect your rights:
*   **Right to Know:** You have the right to know how we operate (detailed here).
*   **Right to Delete:** Since we hold no user data, there is nothing to delete.

**6. Changes to This Policy**
We may update this policy from time to time. Changes will be posted on this page with an updated "Effective Date."

**7. Contact Us**
If you have questions about this Privacy Policy, please contact us at: **hsini.web@gmail.com**.
`;

const CONTENT_TERMS = `
### Terms of Service

**1. Acceptance of Terms**
By accessing and using Passport Photo Resizer (doodax.com), you accept and agree to be bound by the terms and provision of this agreement.

**2. Intellectual Property**
The code, design, and functionality of this tool are the intellectual property of **HSINI MOHAMED**. You may not reverse engineer, copy, or distribute the proprietary code without express written permission.

**3. User Conduct**
You agree to use this tool only for lawful purposes. You are prohibited from:
*   Uploading content that is illegal, offensive, or violates the rights of others.
*   Attempting to compromise the security of the website.

**4. Disclaimer of Warranties**
This site is provided "AS IS." We make no express or implied warranties, representations or endorsements whatsoever with respect to the site or the service.
*   **Accuracy:** While we strive to keep photo standards updated, regulations change. **You are responsible for verifying that your photo meets the current requirements of the issuing authority.**
*   **Liability:** We are not liable for any rejected applications, travel delays, or financial losses.

**5. Limitation of Liability**
In no event will we be liable for any direct, indirect, incidental, consequential, or exemplary damages arising from the use or performance of this website.

**6. Governing Law**
Any claim relating to Passport Photo Resizer's website shall be governed by the laws of the website owner's jurisdiction.
`;

const CONTENT_DMCA = `
### DMCA Copyright Policy

**Reporting Copyright Infringement**
Passport Photo Resizer respects the intellectual property rights of others. Per the Digital Millennium Copyright Act (DMCA), we will respond expeditiously to claims of copyright infringement on the Site.

**Notice to: hsini.web@gmail.com**
Subject: "DMCA Takedown Request"

Please include the following in your notice:
1.  Identify the copyrighted work that you claim has been infringed.
2.  Identify the material that you claim is infringing and where it is located on the Site.
3.  Your contact information (address, telephone number, and email).
4.  A statement that you have a good faith belief that use of the material in the manner complained of is not authorized.
5.  A statement that the information in the notification is accurate, and under penalty of perjury, that you are authorized to act on behalf of the copyright owner.
`;

// --- COMPONENT CODE ---

const Header: React.FC<{ onModalOpen: (content: ModalContent) => void }> = ({ onModalOpen }) => {
    const modalLinks: { name: string; content: ModalContent }[] = [
        { name: 'Guide', content: { title: 'User Guide', body: CONTENT_GUIDE } },
        { name: 'About', content: { title: 'About Us', body: CONTENT_ABOUT } },
        { name: 'Contact', content: { title: 'Contact Us', body: CONTENT_CONTACT } },
        { name: 'Privacy', content: { title: 'Privacy Policy', body: CONTENT_PRIVACY } },
        { name: 'Terms', content: { title: 'Terms of Service', body: CONTENT_TERMS } },
        { name: 'DMCA', content: { title: 'DMCA Policy', body: CONTENT_DMCA } },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 bg-black/20 backdrop-blur-lg border-b border-white/10 z-50 transition-all duration-300">
            <nav className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="text-2xl font-black tracking-tighter text-white flex items-center gap-2 cursor-pointer group" onClick={() => window.location.reload()}>
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center shadow-lg group-hover:shadow-cyan-500/50 transition-all animate-pulse-slow">
                        <span className="text-white text-lg">P</span>
                    </div>
                    <span>Passport<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Pro</span></span>
                </div>
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium">
                    {modalLinks.map(link => (
                        <button 
                            key={link.name} 
                            onClick={() => onModalOpen(link.content)} 
                            className="text-gray-300 hover:text-white transition-all duration-300 relative group px-2 py-1"
                        >
                            {link.name}
                            <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                        </button>
                    ))}
                </div>
            </nav>
            <style jsx>{`
                @keyframes pulse-slow {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.9; transform: scale(1.05); }
                }
                .animate-pulse-slow { animation: pulse-slow 3s infinite; }
            `}</style>
        </header>
    );
};

const Footer: React.FC<{ onModalOpen: (content: ModalContent) => void }> = ({ onModalOpen }) => (
    <footer className="w-full text-center py-12 mt-24 text-gray-400 text-sm border-t border-white/5 bg-black/40 backdrop-blur-xl relative z-20">
        <div className="container mx-auto px-4 flex flex-col items-center gap-6">
            
            <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-500 uppercase tracking-widest font-semibold">
                <button onClick={() => onModalOpen({ title: 'Privacy Policy', body: CONTENT_PRIVACY })} className="hover:text-cyan-400 transition-colors">Privacy</button>
                <button onClick={() => onModalOpen({ title: 'Terms of Service', body: CONTENT_TERMS })} className="hover:text-cyan-400 transition-colors">Terms</button>
                <button onClick={() => onModalOpen({ title: 'DMCA', body: CONTENT_DMCA })} className="hover:text-cyan-400 transition-colors">DMCA</button>
                <button onClick={() => onModalOpen({ title: 'Contact Us', body: CONTENT_CONTACT })} className="hover:text-cyan-400 transition-colors">Support</button>
            </div>

            <div className="flex flex-col items-center gap-2">
                <p className="text-gray-300 text-base">
                    Powered by <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 hover:opacity-80 transition-opacity">HSINI MOHAMED</a>
                </p>
                <div className="h-0.5 w-12 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full opacity-50"></div>
            </div>
            
            <div className="flex items-center gap-4 text-xs text-gray-600">
                <a href="mailto:hsini.web@gmail.com" className="hover:text-gray-300 transition-colors">hsini.web@gmail.com</a>
                <span className="text-gray-700">•</span>
                <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">doodax.com</a>
            </div>

            <p className="text-[10px] text-gray-700 mt-4">
                &copy; {new Date().getFullYear()} Passport Photo Resizer. All rights reserved.
            </p>
        </div>
    </footer>
);

// --- NEBULA BACKGROUND ---
const NebulaBackground: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };
        window.addEventListener('resize', resize);
        resize();

        // Nebula Clouds Configuration
        // Using separate cloud objects to create drifting gas effect
        interface Cloud {
            x: number;
            y: number;
            radius: number;
            color: string;
            vx: number;
            vy: number;
            t: number; // Time offset for pulsing
        }

        const clouds: Cloud[] = [
            { x: width * 0.2, y: height * 0.3, radius: width * 0.5, color: '#4c1d95', vx: 0.1, vy: 0.05, t: 0 }, // Deep Violet
            { x: width * 0.8, y: height * 0.7, radius: width * 0.6, color: '#be185d', vx: -0.1, vy: -0.05, t: 20 }, // Pink/Magenta
            { x: width * 0.5, y: height * 0.5, radius: width * 0.4, color: '#0e7490', vx: 0.05, vy: 0.1, t: 40 }, // Cyan
            { x: width * 0.1, y: height * 0.9, radius: width * 0.55, color: '#312e81', vx: 0.15, vy: -0.05, t: 60 }, // Indigo
             { x: width * 0.9, y: height * 0.1, radius: width * 0.5, color: '#701a75', vx: -0.05, vy: 0.1, t: 80 }, // Fuschsia
        ];

        // Stars
        const numStars = 200;
        const stars: {x: number, y: number, size: number, opacity: number, speed: number}[] = [];
        for(let i=0; i<numStars; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 2,
                opacity: Math.random(),
                speed: Math.random() * 0.05 + 0.01
            });
        }

        let time = 0;
        let frameId: number;

        const animate = () => {
            time += 0.05;

            // 1. Dark Void Background
            ctx.fillStyle = '#020617'; // Very dark slate/black
            ctx.fillRect(0, 0, width, height);

            // 2. Draw Nebula Clouds with Additive Blending
            // 'lighter' globalCompositeOperation makes overlapping colors glow
            ctx.globalCompositeOperation = 'lighter';

            clouds.forEach(cloud => {
                // Move clouds slowly
                cloud.x += cloud.vx;
                cloud.y += cloud.vy;

                // Boundary wrap (smooth infinite drift)
                if (cloud.x < -cloud.radius) cloud.x = width + cloud.radius;
                if (cloud.x > width + cloud.radius) cloud.x = -cloud.radius;
                if (cloud.y < -cloud.radius) cloud.y = height + cloud.radius;
                if (cloud.y > height + cloud.radius) cloud.y = -cloud.radius;

                // Pulse size
                const pulse = Math.sin((time + cloud.t) * 0.01) * 50;
                const currentRadius = cloud.radius + pulse;

                const gradient = ctx.createRadialGradient(cloud.x, cloud.y, 0, cloud.x, cloud.y, currentRadius);
                
                // Gradient alpha creates the "fog" falloff
                gradient.addColorStop(0, cloud.color); // Center color
                gradient.addColorStop(0.4, cloud.color + '80'); // Semi-transparent
                gradient.addColorStop(1, '#00000000'); // Transparent edge

                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(cloud.x, cloud.y, currentRadius, 0, Math.PI * 2);
                ctx.fill();
            });

            // 3. Draw Stars (Reset composite operation to normal)
            ctx.globalCompositeOperation = 'source-over';
            
            stars.forEach(star => {
                star.y -= star.speed;
                if(star.y < 0) star.y = height;

                ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                ctx.fill();
            });

            frameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(frameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full z-[-1]" />;
};


interface ModalContent {
    title: string;
    body: string;
}

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [modalContent, setModalContent] = useState<ModalContent | null>(null);

    const handleOpenModal = useCallback((content: ModalContent) => {
        setModalContent(content);
    }, []);

    const handleCloseModal = useCallback(() => {
        setModalContent(null);
    }, []);

    return (
        <div className="min-h-screen text-gray-200 font-sans antialiased relative flex flex-col overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
            <NebulaBackground />
            <Header onModalOpen={handleOpenModal} />
            <main className="flex-grow pt-32 pb-16 relative z-10 flex flex-col items-center justify-center w-full">
                {children}
            </main>
            <Footer onModalOpen={handleOpenModal} />
            {modalContent && (
                <Modal isOpen={!!modalContent} onClose={handleCloseModal} title={modalContent.title}>
                    <div className="prose prose-invert prose-sm max-w-none custom-scrollbar max-h-[70vh] overflow-y-auto pr-2">
                        {modalContent.body.split('\n').map((line, i) => {
                            if (line.startsWith('### ')) return <h3 key={i} className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mt-6 mb-3 border-b border-gray-700 pb-2">{line.replace('### ', '')}</h3>;
                            if (line.startsWith('**Crucial:**')) return <p key={i} className="mb-3 bg-red-900/20 border-l-4 border-red-500 p-3 rounded-r-md"><strong className="text-red-400">Crucial:</strong>{line.replace('**Crucial:**', '')}</p>;
                            if (line.startsWith('**')) return <p key={i} className="mb-2 mt-3"><strong className="text-white text-base">{line.replace(/\*\*/g, '')}</strong></p>;
                            if (line.startsWith('* ')) return <div key={i} className="flex items-start mb-2 ml-2"><span className="text-cyan-500 mr-2">•</span><span className="text-gray-300">{line.replace('* ', '')}</span></div>;
                            if (line.match(/^\d\./)) return <h4 key={i} className="text-lg font-semibold text-purple-300 mt-5 mb-2">{line}</h4>;
                            if (line.trim() === '') return <div key={i} className="h-2"></div>;
                            return <p key={i} className="mb-2 text-gray-300 leading-relaxed">{line}</p>;
                        })}
                    </div>
                </Modal>
            )}
        </div>
    );
};

export default Layout;
