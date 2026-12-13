# Zero Splash

Turn a PNG into a boot logo for the **M5Stack Cardputer Zero**. Compose the image in landscape orientation, preview it in RGB565, and download a boot-ready `.bin` file.

![Device](assets/real-device.jpg)

**Zero Splash is an unofficial tool. It is not affiliated with or endorsed by M5Stack.**

Zero Splash runs entirely in your browser. The single HTML file works offline, requires no installation, and keeps your images on your device.

![Zero Splash in English with a sunset preview, image settings, and the Save boot logo button](assets/preview-en.png)

## Create a boot logo

1. Visit [neri.github.io/zero-splash](https://neri.github.io/zero-splash/) in your browser.
2. Click **Choose a PNG** or drop a PNG onto the page. For best results, use a **320 × 170 px** image in the orientation you want on the device. The app handles rotation for the LCD automatically.
3. In **Device** view, choose a placement mode, then drag the image and adjust the zoom. **Background color** fills transparent areas and margins.
4. Click **Save boot logo (.bin)** to download `CardputerZero_logo.bin`.

To try the app before choosing a file, export the built-in sunset scene.

### Language

The interface and **Help** are available in English and Japanese. On first use, the app opens in Japanese if your browser's primary language is Japanese and in English otherwise. You can switch languages without losing your edits. If browser storage is available, the app remembers your choice. Reloading the page starts a new editing session with the sample image.

### Editing controls

| Control | Effect |
| --- | --- |
| **Fit** | Shows the whole image at 100% zoom and preserves its aspect ratio. |
| **Fill** | Covers the screen at 100% zoom and crops the excess. Drag to choose the visible area. |
| **Stretch** | Matches the screen dimensions at 100% zoom, even if the aspect ratios differ. |
| **Smooth scaling** | Turn this off to keep pixel art sharp when resizing. |
| **Rotate 90° clockwise** | Rotates the image itself. Use this once for a portrait PNG already rotated counterclockwise for LCD transfer. |
| **Center image** | Centers the image at the current zoom level. |
| **Reset** | Restores the default editing settings and keeps the selected image and language. |

Rotating the image or selecting a placement mode recenters it and resets zoom to 100%. For precise positioning, click the preview and use the arrow keys to move one pixel at a time. Hold Shift to move ten pixels.

### Preview and export

| View | **Save PNG** | **Save boot logo (.bin)** |
| --- | --- | --- |
| **Device** | Landscape preview, 320 × 170 px | `CardputerZero_logo.bin` |
| **Transfer** | LCD transfer order, 170 × 320 px | Identical BIN for the same edits |

Both PNG exports use the reduced colors shown in the preview. Switching the view or language leaves the boot logo data unchanged.

## Install on the Cardputer Zero

These steps apply to a Cardputer Zero that already uses a `splash_screen=` entry in `config.txt`.

1. Shut down the device, remove the microSD card, and open its boot partition on your computer.
2. **Back up `config.txt` and the BIN it references.** Leave the original BIN on the card so you can switch back easily.
3. Copy `CardputerZero_logo.bin` into the same directory as `config.txt`. Check that the filename matches exactly.
4. Replace the existing `splash_screen=` line in `config.txt` with the following line.

   ```ini
   splash_screen=CardputerZero_logo.bin
   ```

5. Save the file, safely eject the card, put it back in the device, and power on.

To restore the original logo, put back the previous `splash_screen=` line. If you overwrote the original BIN, restore that file from your backup as well.

This changes the early firmware splash screen. Linux may display a separate logo later in the boot process.

## How it works

The Cardputer Zero displays the logo in landscape orientation. Its startup sequence writes pixels in portrait order. Zero Splash rotates the finished image **90° counterclockwise** and writes 320 rows of 170 RGB565 pixels, high byte first.

Zero Splash generates the display commands at export time using the [Splash ASM format](https://github.com/raspberrypi/utils/tree/master/splashasm), the LCD and I/O expander register definitions, and [Cardputer Zero settings](FORMAT.md) chosen for compatibility with the original boot logo. Each Splash ASM v1 file is **110,669 bytes**. You do not need the original BIN.

## Documentation

The following guides are in Japanese.

- [Application design](DESIGN.md)
- [Binary layout and verification](FORMAT.md)
