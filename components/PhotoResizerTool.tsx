import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { PhotoStandard, CropBox, ImageSettings } from '../types';
import { draw, cropAndExport } from '../services/imageProcessor';

const STANDARDS: PhotoStandard[] = [
    { name: 'US Passport (2x2 in)', widthMM: 51, heightMM: 51, dpi: 300 },
    { name: 'UK Passport (35x45 mm)', widthMM: 35, heightMM: 45, dpi: 600 },
    { name: 'Schengen Visa (35x45 mm)', widthMM: 35, heightMM: 45, dpi: 600 },
    { name: 'India Visa (51x51 mm)', widthMM: 51, heightMM: 51, dpi: 300 },
    { name: 'Canada Passport (50x70 mm)', widthMM: 50, heightMM: 70, dpi: 600 },
    { name: 'Australia Passport (35x45 mm)', widthMM: 35, heightMM: 45, dpi: 600 },
    { name: 'China Visa (33x48 mm)', widthMM: 33, heightMM: 48, dpi: 600 },
    { name: 'Japan Visa (45x45 mm)', widthMM: 45, heightMM: 45, dpi: 600 },
];

const CHECKLIST_ITEMS = [
    { id: 1, text: 'Neutral expression (mouth closed)' },
    { id: 2, text: 'Eyes open and visible' },
    { id: 3, text: 'No shadows on face or background' },
    { id: 4, text: 'No glasses (recommended)' },
    { id: 5, text: 'Face centered in guides' },
];

const INITIAL_SETTINGS: ImageSettings = {
    rotation: 0,
    brightness: 100,
    contrast: 100,
    saturation: 100,
    zoom: 1,
};

const PhotoResizerTool: React.FC = () => {
    const [image, setImage] = useState<HTMLImageElement | null>(null);
    const [selectedStandard, setSelectedStandard] = useState<PhotoStandard>(STANDARDS[0]);
    const [outputFormat, setOutputFormat] = useState<'jpeg' | 'png'>('jpeg');
    const [bgColor, setBgColor] = useState<string>('#ffffff');
    const [cropBox, setCropBox] = useState<CropBox>({ x: 50, y: 50, width: 200, height: 200 });
    const [settings, setSettings] = useState<ImageSettings>(INITIAL_SETTINGS);
    const [activeTab, setActiveTab] = useState<'upload' | 'tune' | 'checklist'>('upload');
    const [checkedItems, setCheckedItems] = useState<number[]>([]);
    const [isDragging, setIsDragging] = useState(false);

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    
    const [interaction, setInteraction] = useState<{ type: 'move' | 'resize' | null, startX: number, startY: number, startBox: CropBox }>({ type: null, startX: 0, startY: 0, startBox: cropBox });

    // --- CONFETTI EFFECT ---
    const triggerConfetti = () => {
        const colors = ['#06b6d4', '#a855f7', '#ec4899', '#ffffff'];
        for (let i = 0; i < 50; i++) {
            const el = document.createElement('div');
            el.classList.add('confetti');
            el.style.left = `${50 + (Math.random() * 20 - 10)}%`;
            el.style.top = `50%`;
            el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            el.style.setProperty('--x', `${Math.random() * 200 - 100}px`);
            el.style.setProperty('--y', `${Math.random() * -200 - 50}px`);
            el.style.setProperty('--r', `${Math.random() * 360}deg`);
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 1500);
        }
    };

    const handleFile = (file: File) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                setImage(img);
                setActiveTab('tune');
                const canvas = canvasRef.current;
                if (canvas) {
                    const aspectRatio = selectedStandard.widthMM / selectedStandard.heightMM;
                    const initialWidth = canvas.width * 0.6;
                    const initialHeight = initialWidth / aspectRatio;
                    setCropBox({
                        x: (canvas.width - initialWidth) / 2,
                        y: (canvas.height - initialHeight) / 2,
                        width: initialWidth,
                        height: initialHeight
                    });
                    setSettings(INITIAL_SETTINGS);
                }
            };
            img.src = event.target!.result as string;
        };
        reader.readAsDataURL(file);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) handleFile(e.target.files[0]);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            if (file.type.startsWith('image/')) handleFile(file);
        }
    };

    const redrawCanvas = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        draw(canvas, image, cropBox, bgColor, settings);
    }, [image, cropBox, bgColor, settings]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !containerRef.current) return;
        
        const resizeCanvas = () => {
            if (!containerRef.current) return;
            const containerWidth = containerRef.current.offsetWidth;
            const aspectRatio = 4 / 3.5; // Slightly taller canvas
            canvas.width = containerWidth;
            canvas.height = containerWidth / aspectRatio;
            redrawCanvas();
        };
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        return () => window.removeEventListener('resize', resizeCanvas);
    }, [redrawCanvas]);

    useEffect(() => {
        const aspectRatio = selectedStandard.widthMM / selectedStandard.heightMM;
        setCropBox(prev => ({ ...prev, height: prev.width / aspectRatio }));
    }, [selectedStandard, cropBox.width]);

    useEffect(() => {
        redrawCanvas();
    }, [redrawCanvas]);

    const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current;
        if (!canvas || !image) return;
        const rect = canvas.getBoundingClientRect();
        
        // Adjust for touch or mouse
        const clientX = e.clientX;
        const clientY = e.clientY;
        
        const x = clientX - rect.left;
        const y = clientY - rect.top;

        const { x: bx, y: by, width: bw, height: bh } = cropBox;
        const handleSize = 20; // Larger hit area
        
        // Check for resize handle
        if ( x > bx + bw - handleSize && x < bx + bw + handleSize &&
             y > by + bh - handleSize && y < by + bh + handleSize ) {
            setInteraction({ type: 'resize', startX: x, startY: y, startBox: cropBox });
        } else if (x > bx && x < bx + bw && y > by && y < by + bh) {
            setInteraction({ type: 'move', startX: x, startY: y, startBox: cropBox });
        }
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (interaction.type === null || !image) return;

        const canvas = canvasRef.current!;
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const dx = x - interaction.startX;
        const dy = y - interaction.startY;

        if (interaction.type === 'move') {
            setCropBox(prev => ({
                ...prev,
                x: Math.max(0, Math.min(canvas.width - prev.width, interaction.startBox.x + dx)),
                y: Math.max(0, Math.min(canvas.height - prev.height, interaction.startBox.y + dy)),
            }));
        } else if (interaction.type === 'resize') {
            const aspectRatio = selectedStandard.widthMM / selectedStandard.heightMM;
            const newWidth = Math.max(50, interaction.startBox.width + dx);
            const newHeight = newWidth / aspectRatio;

            if (interaction.startBox.x + newWidth < canvas.width && interaction.startBox.y + newHeight < canvas.height) {
                setCropBox(prev => ({
                    ...prev,
                    width: newWidth,
                    height: newHeight,
                }));
            }
        }
    };

    const handleDownload = () => {
        if (!image || !canvasRef.current) {
            alert("Please upload an image first.");
            return;
        }
        triggerConfetti();
        cropAndExport(image, cropBox, selectedStandard, outputFormat, bgColor, settings, canvasRef.current);
    };

    const rotate = () => setSettings(prev => ({ ...prev, rotation: (prev.rotation + 90) % 360 }));
    
    const toggleCheck = (id: number) => {
        setCheckedItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    return (
        <section className="w-full max-w-6xl animate-fade-in-up" aria-label="Passport Photo Editor">
            <style jsx>{`
                .confetti {
                    position: fixed;
                    width: 10px;
                    height: 10px;
                    border-radius: 4px;
                    animation: pop 1s ease-out forwards;
                    z-index: 100;
                }
                @keyframes pop {
                    0% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
                    100% { transform: translate(var(--x), var(--y)) rotate(var(--r)); opacity: 0; }
                }
            `}</style>

            <div className="bg-gray-900/60 border border-gray-700 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-md flex flex-col lg:flex-row">
                
                {/* LEFT PANEL: CONTROLS */}
                <div className="lg:w-1/3 p-6 border-b lg:border-b-0 lg:border-r border-gray-700 flex flex-col max-h-[800px] overflow-y-auto custom-scrollbar">
                    {/* Tab Nav */}
                    <div className="flex p-1 bg-gray-800 rounded-xl mb-6 sticky top-0 z-10" role="tablist">
                        <button role="tab" aria-selected={activeTab === 'upload'} onClick={() => setActiveTab('upload')} className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'upload' ? 'bg-gray-700 text-cyan-400 shadow-lg' : 'text-gray-400 hover:text-white'}`}>Upload</button>
                        <button role="tab" aria-selected={activeTab === 'tune'} onClick={() => setActiveTab('tune')} disabled={!image} className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'tune' ? 'bg-gray-700 text-cyan-400 shadow-lg' : 'text-gray-400 hover:text-white disabled:opacity-50'}`}>Edit</button>
                        <button role="tab" aria-selected={activeTab === 'checklist'} onClick={() => setActiveTab('checklist')} disabled={!image} className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'checklist' ? 'bg-gray-700 text-cyan-400 shadow-lg' : 'text-gray-400 hover:text-white disabled:opacity-50'}`}>Check</button>
                    </div>

                    {activeTab === 'upload' && (
                        <div className="space-y-6 animate-fade-in" role="tabpanel">
                            <div 
                                className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${isDragging ? 'border-cyan-400 bg-cyan-900/20' : 'border-gray-600 hover:border-cyan-500 hover:bg-gray-800'}`}
                                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                onDragLeave={() => setIsDragging(false)}
                                onDrop={handleDrop}
                                aria-label="Drop area for image upload"
                            >
                                <input id="file-upload" type="file" accept="image/jpeg, image/png" onChange={handleFileChange} className="hidden" />
                                <label htmlFor="file-upload" className="cursor-pointer w-full h-full block">
                                    <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                                        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-1">Click or Drag Photo</h3>
                                    <p className="text-xs text-gray-400">Supports JPG, PNG (Max 10MB)</p>
                                </label>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block" htmlFor="standard-select">Standard</label>
                                <select
                                    id="standard-select"
                                    value={selectedStandard.name}
                                    onChange={(e) => setSelectedStandard(STANDARDS.find(s => s.name === e.target.value)!)}
                                    className="w-full bg-gray-800 border border-gray-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition-all"
                                    aria-label="Select photo standard"
                                >
                                    {STANDARDS.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                                </select>
                            </div>

                            <div className="bg-gray-800/50 p-4 rounded-xl border border-white/5">
                                <h4 className="text-sm font-bold text-cyan-300 mb-2 flex items-center">
                                    <span className="mr-2" aria-hidden="true">💡</span> Pro Tip
                                </h4>
                                <p className="text-xs text-gray-400 leading-relaxed">
                                    Use a photo taken in daylight standing 3 feet away from a white wall. Avoid selfies to prevent distortion.
                                </p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'tune' && (
                        <div className="space-y-6 animate-fade-in" role="tabpanel">
                             <div>
                                <label className="flex justify-between text-xs font-bold text-gray-400 uppercase mb-2">
                                    <span>Rotation</span>
                                    <button onClick={() => setSettings(prev => ({ ...prev, rotation: 0 }))} className="text-cyan-500 hover:underline">Reset</button>
                                </label>
                                <div className="flex gap-2">
                                    <button onClick={rotate} className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-2 rounded-lg border border-gray-600 transition-all flex items-center justify-center gap-2" aria-label="Rotate image 90 degrees">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                                        Rotate 90°
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {[
                                    { label: 'Zoom', key: 'zoom', min: 0.5, max: 3, step: 0.1 },
                                    { label: 'Brightness', key: 'brightness', min: 50, max: 150, step: 1 },
                                    { label: 'Contrast', key: 'contrast', min: 50, max: 150, step: 1 },
                                    { label: 'Saturation', key: 'saturation', min: 0, max: 200, step: 1 },
                                ].map((control) => (
                                    <div key={control.key}>
                                        <div className="flex justify-between mb-1">
                                            <label className="text-xs text-gray-300 font-medium" htmlFor={control.key}>{control.label}</label>
                                            <span className="text-xs text-cyan-400 font-mono">
                                                {control.key === 'zoom' 
                                                    ? Math.round((settings[control.key as keyof ImageSettings] as number) * 100) + '%' 
                                                    : settings[control.key as keyof ImageSettings] as number}
                                            </span>
                                        </div>
                                        <input
                                            id={control.key}
                                            type="range"
                                            min={control.min}
                                            max={control.max}
                                            step={control.step}
                                            value={settings[control.key as keyof ImageSettings] as number}
                                            onChange={(e) => setSettings(prev => ({ ...prev, [control.key]: parseFloat(e.target.value) }))}
                                            className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-500 hover:accent-cyan-400"
                                            aria-label={`Adjust ${control.label}`}
                                        />
                                    </div>
                                ))}
                            </div>
                             
                             <div>
                                <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Background Fill</label>
                                <div className="flex gap-2">
                                    {['#ffffff', '#f3f4f6', '#bfdbfe'].map(color => (
                                        <button 
                                            key={color} 
                                            onClick={() => setBgColor(color)}
                                            className={`w-8 h-8 rounded-full border-2 ${bgColor === color ? 'border-cyan-500 scale-110' : 'border-gray-600'} transition-all`}
                                            style={{ backgroundColor: color }}
                                            title={color}
                                            aria-label={`Set background color to ${color}`}
                                        />
                                    ))}
                                    <input 
                                        type="color" 
                                        value={bgColor} 
                                        onChange={(e) => setBgColor(e.target.value)}
                                        className="w-8 h-8 p-0 rounded-full border-0 overflow-hidden cursor-pointer"
                                        aria-label="Custom background color picker"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'checklist' && (
                        <div className="animate-fade-in space-y-4" role="tabpanel">
                            <p className="text-sm text-gray-400 mb-2">Verify these points before downloading to ensure compliance.</p>
                            {CHECKLIST_ITEMS.map(item => (
                                <button 
                                    key={item.id} 
                                    onClick={() => toggleCheck(item.id)}
                                    className={`w-full p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-3 ${checkedItems.includes(item.id) ? 'bg-green-900/20 border-green-500/50' : 'bg-gray-800 border-gray-700 hover:border-gray-500'}`}
                                    aria-pressed={checkedItems.includes(item.id)}
                                >
                                    <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${checkedItems.includes(item.id) ? 'bg-green-500 border-green-500' : 'border-gray-500'}`}>
                                        {checkedItems.includes(item.id) && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                                    </div>
                                    <span className={`text-sm ${checkedItems.includes(item.id) ? 'text-green-200' : 'text-gray-300'}`}>{item.text}</span>
                                </button>
                            ))}
                            <div className="pt-4 mt-4 border-t border-gray-700">
                                <div className="text-xs text-gray-500 text-center">
                                    {checkedItems.length === CHECKLIST_ITEMS.length 
                                        ? <span className="text-green-400 font-bold">All checks passed! Ready to download.</span>
                                        : `${checkedItems.length} / ${CHECKLIST_ITEMS.length} checks completed`}
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="mt-auto pt-6">
                        <div className="flex gap-2 mb-4">
                             <select
                                value={outputFormat}
                                onChange={(e) => setOutputFormat(e.target.value as 'jpeg' | 'png')}
                                className="bg-gray-800 border border-gray-600 rounded-lg px-2 py-1 text-xs text-white"
                                aria-label="Select output format"
                            >
                                <option value="jpeg">JPG (Online)</option>
                                <option value="png">PNG (Print)</option>
                            </select>
                            <span className="text-xs text-gray-500 flex items-center ml-auto">
                                {image ? `${Math.round(selectedStandard.widthMM)}x${Math.round(selectedStandard.heightMM)}mm` : 'Waiting for image...'}
                            </span>
                        </div>
                        <button
                            onClick={handleDownload}
                            disabled={!image}
                            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-4 px-4 rounded-xl shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transform hover:translate-y-[-1px] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none flex items-center justify-center gap-2"
                            aria-label="Download processed photo"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                            Download Photo
                        </button>
                    </div>
                </div>

                {/* RIGHT PANEL: CANVAS */}
                <div className="lg:w-2/3 bg-gray-800/30 relative flex items-center justify-center p-4 min-h-[500px]" ref={containerRef}>
                    <canvas
                        ref={canvasRef}
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={() => setInteraction({ type: null, startX: 0, startY: 0, startBox: cropBox })}
                        onMouseLeave={() => setInteraction({ type: null, startX: 0, startY: 0, startBox: cropBox })}
                        onTouchStart={(e) => {
                            // Basic touch support mapping to mouse events could go here
                            // For now, we rely on mouse events which work on some touch devices or add specific listeners
                        }}
                        className={`max-w-full max-h-[80vh] shadow-2xl rounded-lg border border-gray-700 ${image ? 'cursor-move' : ''}`}
                        style={{ touchAction: 'none' }} 
                        aria-label="Photo editing canvas"
                        role="img"
                    />
                    
                    {!image && (
                         <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none p-6 text-center">
                            <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mb-6 animate-pulse">
                                <svg className="w-10 h-10 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-300 mb-2">Preview Canvas</h3>
                            <p className="text-gray-500 max-w-sm">Upload an image from the panel to start editing. Your photo will appear here for cropping and enhancement.</p>
                        </div>
                    )}

                    {/* Floating Info Pill */}
                    {image && (
                         <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-xs text-gray-300 px-3 py-1.5 rounded-full border border-white/10 pointer-events-none">
                            Use mouse/finger to move & resize crop box
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default PhotoResizerTool;