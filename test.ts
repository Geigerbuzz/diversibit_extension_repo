// Basic compile-time test for the Diversi:bit pixels driver.
const _pin = DigitalPin.P13;
const _count = 1;

diversibitPixels.init(_pin, _count);
diversibitPixels.setBrightness(50);
diversibitPixels.setPixelColor(0, diversibitPixels.rgb(10, 20, 30));
diversibitPixels.show();
