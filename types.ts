
export interface PhotoStandard {
    name: string;
    widthMM: number;
    heightMM: number;
    dpi: number;
}

export interface CropBox {
    x: number;
    y: number;
    width: number;
    height: number;
}

export interface ImageSettings {
    rotation: number; // Degrees (0, 90, 180, 270)
    brightness: number; // 100 is default
    contrast: number; // 100 is default
    saturation: number; // 100 is default
    zoom: number; // 1 is default
}
