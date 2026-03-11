namespace diversibitPixels {
    let stripPin: DigitalPin = DigitalPin.P13;
    let stripLength = 0;
    let stripBuf: Buffer = null;
    let stripBrightness = 64; // 0..255

    function clampByte(value: number): number {
        if (value < 0) return 0;
        if (value > 255) return 255;
        return value;
    }

    export function init(pin: DigitalPin, length: number): void {
        stripPin = pin;
        stripLength = length;
        stripBuf = pins.createBuffer(stripLength * 3);
        ws2812b.setBufferMode(stripPin, ws2812b.BUFFER_MODE_RGB);
        clear();
        show();
    }

    export function setBrightness(value: number): void {
        stripBrightness = clampByte(value);
    }

    export function rgb(r: number, g: number, b: number): number {
        return ((clampByte(r) & 0xff) << 16) | ((clampByte(g) & 0xff) << 8) | (clampByte(b) & 0xff);
    }

    export function clear(): void {
        if (!stripBuf) return;
        for (let i = 0; i < stripBuf.length; i++) {
            stripBuf[i] = 0;
        }
    }

    export function setPixelColor(index: number, color: number): void {
        if (!stripBuf) return;
        if (index < 0 || index >= stripLength) return;
        let r = (color >> 16) & 0xff;
        let g = (color >> 8) & 0xff;
        let b = color & 0xff;
        if (stripBrightness < 255) {
            r = (r * stripBrightness) >> 8;
            g = (g * stripBrightness) >> 8;
            b = (b * stripBrightness) >> 8;
        }
        const offset = index * 3;
        // WS2812 expects GRB order
        stripBuf[offset] = g;
        stripBuf[offset + 1] = r;
        stripBuf[offset + 2] = b;
    }

    export function show(): void {
        if (!stripBuf) return;
        ws2812b.sendBuffer(stripBuf, stripPin);
    }
}
