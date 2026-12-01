# Build a cut list from a recording

`sample.wav` is an original synthetic recording. Run FFmpeg with `silencedetect=noise=-40dB:d=0.4`. It finds gaps from 0.65–1.35 seconds and 2.05–2.70 seconds. The 0.10-second pause starting at 1.70 seconds is too short to report.

Make a UI that turns those ranges into a cut list and lets the user adjust the threshold and minimum duration. `detect.mjs` is an independent detector for a mono 16-bit PCM WAV. The verification script checks the ranges against the fixture, and can compare them with FFmpeg using `VERIFY_WITH_FFMPEG=1`.

[FFmpeg filter documentation](https://ffmpeg.org/ffmpeg-filters.html#silencedetect) · [FFmpeg filter source](https://github.com/FFmpeg/FFmpeg/blob/master/libavfilter/af_silencedetect.c)
