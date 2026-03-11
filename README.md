# Diversi:bit Pixels

Bluetooth-safe WS2812B (NeoPixel) driver for the Diversi:bit.

## Install (MakeCode)

1. Open **Extensions**.
2. Click **Import URL**.
3. Paste this GitHub repo URL.

## Usage

```typescript
const pin = DigitalPin.P13;
const count = 29;

diversibitPixels.init(pin, count);
diversibitPixels.setBrightness(50);
diversibitPixels.setPixelColor(0, diversibitPixels.rgb(255, 0, 0));
diversibitPixels.show();
```

## Notes

- Designed to work with Bluetooth enabled (does not disable BLE).
- This extension now depends on the official MakeCode `bluetooth` package, so Bluetooth APIs are available.
- Uses WS2812B GRB ordering.

## License

MIT. See `LICENSE.txt`.
