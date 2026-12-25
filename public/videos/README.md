# Hero Background Video

Place an optimized looping MP4 video here at:

```
public/videos/hero-bg.mp4
```

Recommended specs:
- Resolution: 1920x1080 or 1280x720
- Codec: H.264 (MP4), no audio track (`-an`)
- Duration: 10–20 seconds seamless loop
- Target size: under 6 MB (`-crf 26 -movflags +faststart`)

Until `hero-bg.mp4` is added, `HeroSection.tsx` renders the `public/assets/hero-poster.svg` fallback paired with an animated cloud-network particle canvas.
