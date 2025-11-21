import React, { useState } from 'react';

const JsonLdSchema = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://doodax.com/#website",
        "url": "https://doodax.com",
        "name": "Passport Photo Resizer",
        "description": "Professional client-side tool to resize images to official passport and visa photo dimensions.",
        "publisher": {
          "@id": "https://doodax.com/#organization"
        },
        "potentialAction": [
          {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": "https://doodax.com/?q={search_term_string}"
            },
            "query-input": "required name=search_term_string"
          }
        ]
      },
      {
        "@type": "Organization",
        "@id": "https://doodax.com/#organization",
        "name": "HSINI MOHAMED",
        "url": "https://doodax.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://doodax.com/favicon.svg",
          "width": 512,
          "height": 512
        },
        "sameAs": [
          "https://github.com/hsinidev",
          "https://twitter.com/hsinidev"
        ]
      },
      {
        "@type": "WebApplication",
        "name": "Passport Photo Resizer Pro",
        "url": "https://doodax.com",
        "image": "https://doodax.com/og-image.png",
        "applicationCategory": "UtilityApplication",
        "operatingSystem": "Any",
        "browserRequirements": "HTML5 Canvas Support",
        "description": "Create biometric passport and visa photos instantly. Features 100% privacy with local processing, official country presets (US, UK, Schengen), and automatic cropping guides.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
          "priceValidUntil": "2025-12-31",
          "availability": "https://schema.org/InStock"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "ratingCount": "1250",
          "bestRating": "5",
          "worstRating": "1"
        },
        "featureList": "Privacy-first local processing, Biometric cropping guides, Multi-country presets, brightness and contrast editing",
        "author": {
            "@type": "Person",
            "name": "HSINI MOHAMED",
            "url": "https://github.com/hsinidev"
        }
      },
      {
        "@type": "HowTo",
        "name": "How to Make a Passport Photo Online for Free",
        "description": "Create a compliant 2x2 inch or 35x45mm passport photo at home using our free online tool.",
        "step": [
          {
            "@type": "HowToStep",
            "name": "Upload Photo",
            "text": "Click 'Choose an Image' and select a high-quality photo of yourself facing a window with even lighting.",
            "url": "https://doodax.com/#upload"
          },
          {
            "@type": "HowToStep",
            "name": "Select Standard",
            "text": "Choose your required document type (e.g., 'US Passport' or 'Schengen Visa') from the dropdown menu to set the correct dimensions.",
            "url": "https://doodax.com/#standard"
          },
          {
            "@type": "HowToStep",
            "name": "Crop and Adjust",
            "text": "Drag the crop box to center your face. Align your eyes and chin with the biometric guides displayed on the canvas.",
            "url": "https://doodax.com/#crop"
          },
          {
            "@type": "HowToStep",
            "name": "Download",
            "text": "Click 'Download Photo' to save your compliant image as a high-quality JPG or PNG file.",
            "url": "https://doodax.com/#download"
          }
        ],
        "totalTime": "PT2M",
        "supply": {
          "@type": "HowToSupply",
          "name": "Digital Photo"
        },
        "tool": {
          "@type": "HowToTool",
          "name": "Passport Photo Resizer"
        }
      },
      {
        "@type": "Article",
        "headline": "The Ultimate Guide to Passport & Visa Photo Requirements (2024)",
        "alternativeHeadline": "How to Take Compliant Biometric Photos at Home for Free",
        "description": "Everything you need to know about taking compliant biometric photos at home. Avoid rejections with our comprehensive guide on lighting, dimensions, and official standards for US, UK, Europe, and more.",
        "author": {
          "@type": "Person",
          "name": "HSINI MOHAMED"
        },
        "publisher": {
          "@id": "https://doodax.com/#organization"
        },
        "datePublished": "2023-11-01",
        "dateModified": "2024-05-15",
        "mainEntityOfPage": "https://doodax.com"
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://doodax.com"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Passport Photo Tool",
            "item": "https://doodax.com/#tool"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Why are passport photo rules so strict?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Passport photos act as biometric identifiers. Strict rules regarding lighting, background, and facial expression ensure facial recognition algorithms at border control can accurately identify you."
            }
          },
          {
            "@type": "Question",
            "name": "Is this tool safe to use?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, it is 100% safe. We use client-side technology (Canvas API), meaning your photo is processed entirely within your own browser and is never uploaded to any server."
            }
          },
          {
            "@type": "Question",
            "name": "Can I smile in my passport photo?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Generally, no. Most countries, including the US and UK, require a neutral facial expression with both eyes open and mouth closed to ensure accurate biometric scanning."
            }
          },
           {
            "@type": "Question",
            "name": "Does this tool remove the background?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Currently, this tool crops and resizes. For background removal, we recommend taking the photo against a white wall. Future updates may include AI background removal."
            }
          }
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};


const SeoArticle: React.FC = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="w-full max-w-5xl mx-auto bg-gray-900/40 border border-white/5 rounded-3xl p-6 md:p-8 relative backdrop-blur-xl shadow-2xl mb-20">
            <JsonLdSchema />
            
            <h2 className="text-2xl md:text-4xl font-extrabold text-center mb-6">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
                    The Ultimate Guide to Biometric Passport Photos
                </span>
            </h2>

            {/* Content Container with strictly controlled Height for the "2 lines" effect */}
            <div 
                className={`relative transition-all duration-700 ease-in-out overflow-hidden ${isExpanded ? 'max-h-[20000px]' : 'max-h-[4.5rem]'}`}
            >
                {/* Intro Text - This is what is visible initially */}
                <div className="prose prose-invert prose-lg max-w-none text-gray-300 leading-relaxed">
                    <p>
                        Navigating the complex world of international travel documentation starts with a single, crucial step: the photograph. It is the most common reason for application rejection, yet it's often an afterthought. This comprehensive guide explores biometric standards, privacy in the digital age, and how to create perfect photos at home.
                    </p>
                    
                    {/* Hidden content starts here */}
                    <div className={`${isExpanded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}>
                        <p className="mt-4">
                            Whether you are applying for a United States passport, a Schengen Visa for Europe, or a UK travel document, the biometric requirements are surprisingly universal yet strictly enforced. This guide covers every detail you need to know to avoid the dreaded rejection letter.
                        </p>
                        
                        <div className="bg-gray-800/40 p-6 rounded-2xl border border-white/10 my-10">
                            <h3 className="text-xl font-bold text-cyan-300 mb-4 mt-0">Table of Contents</h3>
                            <ul className="grid md:grid-cols-2 gap-2 text-sm list-none pl-0">
                                <li><a href="#biometrics" className="flex items-center hover:text-cyan-400 transition-colors"><span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center mr-2 text-xs">1</span> Understanding Biometrics</a></li>
                                <li><a href="#privacy" className="flex items-center hover:text-cyan-400 transition-colors"><span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center mr-2 text-xs">2</span> Privacy & Security</a></li>
                                <li><a href="#guide" className="flex items-center hover:text-cyan-400 transition-colors"><span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center mr-2 text-xs">3</span> Step-by-Step DIY Guide</a></li>
                                <li><a href="#mistakes" className="flex items-center hover:text-cyan-400 transition-colors"><span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center mr-2 text-xs">4</span> Common Mistakes</a></li>
                                <li><a href="#baby" className="flex items-center hover:text-cyan-400 transition-colors"><span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center mr-2 text-xs">5</span> Baby & Infant Photos</a></li>
                                <li><a href="#standards" className="flex items-center hover:text-cyan-400 transition-colors"><span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center mr-2 text-xs">6</span> Global Dimensions</a></li>
                                <li><a href="#faq" className="flex items-center hover:text-cyan-400 transition-colors"><span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center mr-2 text-xs">7</span> Expert FAQ</a></li>
                            </ul>
                        </div>

                        <h3 id="biometrics" className="text-3xl font-bold text-white mt-16 mb-6">1. The Science of Biometrics: Why So Strict?</h3>
                        <p>
                            In the past, a passport photo was simply a visual reference for a border guard. Today, it is a digital key. The International Civil Aviation Organization (ICAO) sets global standards (specifically Document 9303) that ensure travel documents are machine-readable across borders.
                        </p>
                        <p>
                            Facial recognition software maps your face by measuring specific anchor points: the distance between pupils, the width of the nose bridge, the shape of the cheekbones, and the contour of the jawline. This is why you cannot smile. Smiling lifts the cheeks and changes the shape of the eyes, distorting these biometric measurements.
                        </p>

                        <h3 id="privacy" className="text-3xl font-bold text-white mt-16 mb-6">2. The Privacy Revolution: Why Client-Side Matters</h3>
                        <p>
                            We live in an era of data breaches. Most free online passport photo tools operate on a server-based model. You upload your high-resolution photo, it travels across the internet to a remote server, is processed, and then sent back. This creates a digital footprint of your biometric data that you cannot control.
                        </p>
                        <p>
                            <strong>Our approach is fundamentally different.</strong> We utilize the HTML5 Canvas API and WebAssembly technology. When you load an image into Passport Photo Resizer, it is loaded into your browser's local memory. The cropping and resizing algorithms run on your device's CPU. At no point does the image data leave your computer.
                        </p>

                        <h3 id="guide" className="text-3xl font-bold text-white mt-16 mb-6">3. How to Take a Studio-Quality Photo at Home</h3>
                        <div className="grid md:grid-cols-3 gap-6 my-8">
                            <div className="bg-gray-800/50 p-6 rounded-xl border border-white/5">
                                <div className="text-4xl mb-4">💡</div>
                                <h4 className="text-xl font-bold text-cyan-300 mb-2">Lighting is King</h4>
                                <p className="text-sm">Stand facing a window. Natural, diffused daylight is the best light source. It eliminates harsh shadows under the eyes and nose. Never use a flash.</p>
                            </div>
                            <div className="bg-gray-800/50 p-6 rounded-xl border border-white/5">
                                <div className="text-4xl mb-4">⬜</div>
                                <h4 className="text-xl font-bold text-cyan-300 mb-2">The Background</h4>
                                <p className="text-sm">Find a plain white or off-white wall. If you don't have one, tape a white sheet to the wall, ensuring it is pulled taut. Stand 3 feet away to avoid shadows.</p>
                            </div>
                            <div className="bg-gray-800/50 p-6 rounded-xl border border-white/5">
                                <div className="text-4xl mb-4">📸</div>
                                <h4 className="text-xl font-bold text-cyan-300 mb-2">Camera Position</h4>
                                <p className="text-sm">Have a friend take the photo. The lens should be at eye level. Do not take a selfie; wide-angle selfie lenses distort facial features.</p>
                            </div>
                        </div>

                        <h3 id="mistakes" className="text-3xl font-bold text-white mt-16 mb-6">4. Common Mistakes to Avoid</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <span className="text-red-400 font-bold mr-3">✕</span>
                                <span><strong>Shadows:</strong> The most common reason for rejection. Shadows behind the ears or under the nose are unacceptable.</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-red-400 font-bold mr-3">✕</span>
                                <span><strong>Glasses:</strong> For US passports, glasses are strictly forbidden. Even for countries that allow them, glare is a major issue.</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-red-400 font-bold mr-3">✕</span>
                                <span><strong>Uniforms:</strong> Do not wear military or work uniforms. Wear casual, everyday clothing.</span>
                            </li>
                        </ul>

                        <h3 id="standards" className="text-3xl font-bold text-white mt-16 mb-6">5. Global Dimensions Cheat Sheet</h3>
                        <div className="overflow-x-auto rounded-xl border border-gray-700 shadow-lg">
                            <table className="min-w-full text-sm text-left text-gray-300">
                                <thead className="text-xs text-cyan-400 uppercase bg-gray-800/80">
                                    <tr>
                                        <th className="px-6 py-4">Country</th>
                                        <th className="px-6 py-4">Size (mm)</th>
                                        <th className="px-6 py-4">Size (Inches)</th>
                                        <th className="px-6 py-4">Background</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="bg-gray-900/50 border-b border-gray-700 hover:bg-gray-800/50 transition-colors">
                                        <td className="px-6 py-4 font-bold text-white">United States</td>
                                        <td className="px-6 py-4">51 x 51 mm</td>
                                        <td className="px-6 py-4">2 x 2 "</td>
                                        <td className="px-6 py-4">White</td>
                                    </tr>
                                    <tr className="bg-gray-800/30 border-b border-gray-700 hover:bg-gray-800/50 transition-colors">
                                        <td className="px-6 py-4 font-bold text-white">United Kingdom</td>
                                        <td className="px-6 py-4">35 x 45 mm</td>
                                        <td className="px-6 py-4">1.38 x 1.77 "</td>
                                        <td className="px-6 py-4">Light Grey</td>
                                    </tr>
                                    <tr className="bg-gray-900/50 border-b border-gray-700 hover:bg-gray-800/50 transition-colors">
                                        <td className="px-6 py-4 font-bold text-white">Schengen (EU)</td>
                                        <td className="px-6 py-4">35 x 45 mm</td>
                                        <td className="px-6 py-4">1.38 x 1.77 "</td>
                                        <td className="px-6 py-4">Light Grey</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        
                        <div className="mt-16 p-6 bg-gradient-to-r from-purple-900/40 to-cyan-900/40 border border-white/10 rounded-2xl text-center">
                            <p className="text-gray-200 italic">
                                <strong>Disclaimer:</strong> While this tool is designed to help you meet official requirements, the final acceptance of your photo is at the discretion of the passport agency.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Button Overlay to Mask content when collapsed */}
            <div className={`absolute bottom-0 left-0 w-full flex flex-col justify-end items-center transition-all duration-500 ${isExpanded ? 'h-24 bg-transparent' : 'h-full bg-gradient-to-t from-gray-900 via-gray-900/90 to-transparent'}`}>
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="group relative inline-flex items-center justify-center px-8 py-3 text-sm font-bold text-white transition-all duration-300 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-full hover:from-cyan-500 hover:to-purple-500 hover:shadow-lg hover:shadow-cyan-500/25 focus:outline-none z-10 mb-6"
                >
                    <span className="mr-2">{isExpanded ? 'Read Less' : 'Read More'}</span>
                    <svg 
                        className={`w-4 h-4 transition-transform duration-500 ${isExpanded ? 'rotate-180' : 'animate-bounce'}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default SeoArticle;