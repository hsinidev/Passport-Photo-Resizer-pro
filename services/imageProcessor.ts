
import type { PhotoStandard, CropBox, ImageSettings } from '../types';

function mmToPx(mm: number, dpi: number): number {
    return (mm / 25.4) * dpi;
}

export function draw(
    canvas: HTMLCanvasElement, 
    image: HTMLImageElement | null, 
    cropBox: CropBox, 
    bgColor: string,
    settings: ImageSettings
) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear entire canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Draw Background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (image) {
        ctx.save();
        
        // Apply Filters
        ctx.filter = `brightness(${settings.brightness}%) contrast(${settings.contrast}%) saturate(${settings.saturation}%)`;

        // Calculate positioning to center image in canvas before rotation
        const canvasAspect = canvas.width / canvas.height;
        // We need to account for rotation when calculating aspect ratio logic
        const isRotated = settings.rotation % 180 !== 0;
        const imgW = isRotated ? image.height : image.width;
        const imgH = isRotated ? image.width : image.height;
        const imageAspect = imgW / imgH;

        let drawWidth, drawHeight, drawX, drawY;

        // Scale logic
        if (imageAspect > canvasAspect) {
            drawWidth = canvas.width * settings.zoom;
            drawHeight = (canvas.width / imageAspect) * settings.zoom;
        } else {
            drawHeight = canvas.height * settings.zoom;
            drawWidth = (canvas.height * imageAspect) * settings.zoom;
        }
        
        // Center logic
        drawX = (canvas.width - drawWidth) / 2;
        drawY = (canvas.height - drawHeight) / 2;

        // Move to center of where we want to draw
        ctx.translate(drawX + drawWidth/2, drawY + drawHeight/2);
        ctx.rotate((settings.rotation * Math.PI) / 180);
        
        // Draw image centered on origin
        // Note: If rotated 90deg, we draw with swapped dimensions relative to the rotated context
        ctx.drawImage(
            image, 
            -drawWidth / 2, // The draw logic here relies on the original image dimensions being mapped to the rotated rect
            -drawHeight / 2, // This is a simplified approximation for 90deg flips. 
            // For true 90deg rotation support where aspect ratios flip, we adjust the draw dimensions above (imgW/imgH)
            // But inside the rotate context, we draw the ORIGINAL image.
            // So if we calculated drawWidth based on swapped dimensions, we need to be careful.
            // Actually, easier approach: Draw the image normally, just rotated.
            // If rotated 90, the "width" we drew is actually along the vertical axis.
            // Re-calculating simpler:
            isRotated ? drawHeight : drawWidth, 
            isRotated ? drawWidth : drawHeight 
        );

        ctx.restore();
    }
    
    // 2. Draw Overlay (Dim Area)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 3. Clear Crop Area (Make it transparent)
    ctx.clearRect(cropBox.x, cropBox.y, cropBox.width, cropBox.height);
    
    // 4. Redraw Image Inside Crop Area (So it looks bright)
    if (image) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(cropBox.x, cropBox.y, cropBox.width, cropBox.height);
        ctx.clip();

        // Re-apply exact same transformations as above
        ctx.filter = `brightness(${settings.brightness}%) contrast(${settings.contrast}%) saturate(${settings.saturation}%)`;
        
        // Recalculate same positions
        const canvasAspect = canvas.width / canvas.height;
        const isRotated = settings.rotation % 180 !== 0;
        const imgW = isRotated ? image.height : image.width;
        const imgH = isRotated ? image.width : image.height;
        const imageAspect = imgW / imgH;

        let drawWidth, drawHeight, drawX, drawY;

        if (imageAspect > canvasAspect) {
            drawWidth = canvas.width * settings.zoom;
            drawHeight = (canvas.width / imageAspect) * settings.zoom;
        } else {
            drawHeight = canvas.height * settings.zoom;
            drawWidth = (canvas.height * imageAspect) * settings.zoom;
        }
        
        drawX = (canvas.width - drawWidth) / 2;
        drawY = (canvas.height - drawHeight) / 2;

        ctx.translate(drawX + drawWidth/2, drawY + drawHeight/2);
        ctx.rotate((settings.rotation * Math.PI) / 180);
        
        ctx.drawImage(
            image, 
            isRotated ? -drawHeight / 2 : -drawWidth / 2, 
            isRotated ? -drawWidth / 2 : -drawHeight / 2,
            isRotated ? drawHeight : drawWidth, 
            isRotated ? drawWidth : drawHeight 
        );

        ctx.restore();
    } else {
        // If no image, fill crop box with bg color
        ctx.fillStyle = bgColor;
        ctx.fillRect(cropBox.x, cropBox.y, cropBox.width, cropBox.height);
    }

    // 5. UI Elements (Crop Box Border)
    ctx.strokeStyle = '#06b6d4'; // cyan-500
    ctx.lineWidth = 2;
    ctx.strokeRect(cropBox.x, cropBox.y, cropBox.width, cropBox.height);

    // Resize Handle
    const handleSize = 12;
    ctx.fillStyle = '#06b6d4';
    ctx.beginPath();
    ctx.arc(cropBox.x + cropBox.width, cropBox.y + cropBox.height, handleSize/2, 0, Math.PI * 2);
    ctx.fill();

    // 6. Biometric Guides
    const headTopY = cropBox.y + cropBox.height * 0.15;
    const chinBottomY = cropBox.y + cropBox.height * 0.75;
    const eyeLine = cropBox.y + cropBox.height * 0.35;
    
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.beginPath();
    
    // Top Head Line
    ctx.moveTo(cropBox.x + 10, headTopY);
    ctx.lineTo(cropBox.x + cropBox.width - 10, headTopY);
    
    // Chin Line
    ctx.moveTo(cropBox.x + 10, chinBottomY);
    ctx.lineTo(cropBox.x + cropBox.width - 10, chinBottomY);
    
    // Eye Line (Crosshair style)
    ctx.moveTo(cropBox.x + cropBox.width * 0.3, eyeLine);
    ctx.lineTo(cropBox.x + cropBox.width * 0.7, eyeLine);
    ctx.moveTo(cropBox.x + cropBox.width * 0.5, eyeLine - 10);
    ctx.moveTo(cropBox.x + cropBox.width * 0.5, eyeLine + 10);

    ctx.stroke();
    ctx.setLineDash([]);
    
    // Text Labels
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.font = '10px Arial';
    ctx.fillText('Top of Head', cropBox.x + 5, headTopY - 5);
    ctx.fillText('Chin', cropBox.x + 5, chinBottomY - 5);
}

export function cropAndExport(
    image: HTMLImageElement,
    cropBox: CropBox,
    standard: PhotoStandard,
    format: 'jpeg' | 'png',
    bgColor: string,
    settings: ImageSettings,
    previewCanvas: HTMLCanvasElement
) {
    const finalWidthPx = mmToPx(standard.widthMM, standard.dpi);
    const finalHeightPx = mmToPx(standard.heightMM, standard.dpi);

    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = finalWidthPx;
    tempCanvas.height = finalHeightPx;
    const ctx = tempCanvas.getContext('2d');

    if (!ctx) return;

    // Fill background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, finalWidthPx, finalHeightPx);

    // We need to map the "CropBox" coordinates from the Preview Canvas 
    // to the coordinates of the Transformed Image.
    // Since the draw logic handles zoom/rotation/centering, the easiest way to get the exact WYSIWYG 
    // result is to draw the image onto a large intermediate canvas with the exact same transforms,
    // and then slice the crop area out.
    
    // 1. Setup Intermediate Canvas (Same size as preview to maintain coordinate system)
    const scratchCanvas = document.createElement('canvas');
    scratchCanvas.width = previewCanvas.width;
    scratchCanvas.height = previewCanvas.height;
    const sCtx = scratchCanvas.getContext('2d');
    if (!sCtx) return;

    // 2. Apply Filters to Scratch
    sCtx.filter = `brightness(${settings.brightness}%) contrast(${settings.contrast}%) saturate(${settings.saturation}%)`;

    // 3. Replicate Draw Logic on Scratch
    const canvasAspect = scratchCanvas.width / scratchCanvas.height;
    const isRotated = settings.rotation % 180 !== 0;
    const imgW = isRotated ? image.height : image.width;
    const imgH = isRotated ? image.width : image.height;
    const imageAspect = imgW / imgH;

    let drawWidth, drawHeight, drawX, drawY;

    if (imageAspect > canvasAspect) {
        drawWidth = scratchCanvas.width * settings.zoom;
        drawHeight = (scratchCanvas.width / imageAspect) * settings.zoom;
    } else {
        drawHeight = scratchCanvas.height * settings.zoom;
        drawWidth = (scratchCanvas.height * imageAspect) * settings.zoom;
    }
    
    drawX = (scratchCanvas.width - drawWidth) / 2;
    drawY = (scratchCanvas.height - drawHeight) / 2;

    sCtx.translate(drawX + drawWidth/2, drawY + drawHeight/2);
    sCtx.rotate((settings.rotation * Math.PI) / 180);
    
    sCtx.drawImage(
        image, 
        isRotated ? -drawHeight / 2 : -drawWidth / 2, 
        isRotated ? -drawWidth / 2 : -drawHeight / 2,
        isRotated ? drawHeight : drawWidth, 
        isRotated ? drawWidth : drawHeight 
    );

    // 4. Now crop from Scratch Canvas to Final Canvas
    ctx.drawImage(
        scratchCanvas,
        cropBox.x, cropBox.y, cropBox.width, cropBox.height, // Source from scratch
        0, 0, finalWidthPx, finalHeightPx // Dest on final
    );

    const dataUrl = tempCanvas.toDataURL(`image/${format}`, format === 'jpeg' ? 0.95 : undefined);

    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `passport_photo_${Date.now()}.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
