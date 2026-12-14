# Zero Splash

Create a custom boot logo for the **M5Stack Cardputer Zero** from a photo, illustration, or pixel art. Preview the result in your browser and download the file for your microSD card.

**[Open Zero Splash](https://neri.github.io/zero-splash/)** · [Install the logo](#install-on-the-cardputer-zero)

![A Cardputer Zero displaying a custom boot logo](assets/real-device.jpg)

Zero Splash works in English and Japanese. Your images stay on your device. To use it offline, download [docs/index.html](docs/index.html) and open it in your browser. No installation is required.

Zero Splash is an unofficial tool. It is not affiliated with or endorsed by M5Stack.

## Create a boot logo

1. Click **Choose an image** or drop a file onto the page. You can also try the built-in sunset scene.
2. In **Device** view, arrange the image as you want it to appear on the screen. For best results, start with a **320 × 170 px** landscape image.
3. Choose **Fit** to show the whole image, **Fill** to crop it to the screen, or **Stretch** to match the screen dimensions. Drag the preview to reposition the image and use the slider to zoom.
4. Click **Save boot logo (.bin)** to download `CardputerZero_logo.bin`.

![Zero Splash showing the sunset preview, image settings, and Save boot logo button](assets/preview-en.png)

You can use any image format your browser supports, including common formats such as PNG, JPEG, BMP, and WebP. Animated images become still logos. If an image is too large, resize it and try again.

### Editing tips

- **Pixel art** — Turn off **Smooth scaling** to keep edges sharp.
- **Transparency and margins** — Choose a **Background color** to fill empty areas.
- **Fine adjustments** — Click the preview and use the arrow keys to move one pixel at a time. Hold Shift to move ten pixels.
- **Orientation** — Use **Rotate 90° clockwise** to turn the image. Switching between **Device** and **Transfer** only changes the preview and the orientation of **Save PNG** exports. Both views produce the same boot logo file.

## Install on the Cardputer Zero

These steps apply if your microSD card already has a `splash_screen=` entry in `config.txt`.

1. Shut down the device, remove the microSD card, and open its boot partition on your computer.
2. **Back up `config.txt` and the logo file it references.** Keep the original logo on the card if possible.
3. Copy `CardputerZero_logo.bin` into the same folder as `config.txt`. Check that the filename matches exactly.
4. Replace the existing `splash_screen=` line in `config.txt` with the following line.

   ```ini
   splash_screen=CardputerZero_logo.bin
   ```

5. Save the file, safely eject the card, put it back in the device, and power on.

To restore the original logo, put back the previous `splash_screen=` line. If you overwrote the original logo file, restore it from your backup as well.

This changes the first logo you see at startup. Linux may display a separate logo later in the boot process.

## Further reading

- [Application design](DESIGN.md) (Japanese)
- [Boot logo file format and verification](FORMAT.md) (Japanese)
