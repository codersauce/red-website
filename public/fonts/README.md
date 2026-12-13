# Fonts

`jetbrains-mono-box-drawing.woff2` is the box-drawing range (U+2500–257F) of
[JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), downloaded from
Google Fonts with `text=` subsetting. DM Mono has no box-drawing glyphs, so
`app/globals.css` adds this range to the DM Mono family; both fonts use a
0.6em advance, so tree diagrams stay aligned. JetBrains Mono is licensed under the
[SIL Open Font License 1.1](https://github.com/JetBrains/JetBrainsMono/blob/master/OFL.txt).

The homepage serves its Latin faces locally to keep the wordmark stable
and avoid a third-party request. Both files come from Google Fonts.

- [Archivo](https://fonts.google.com/specimen/Archivo) variable, weights 400–900 and widths 62–125, under [OFL](archivo-OFL.txt).
- [DM Mono](https://fonts.google.com/specimen/DM+Mono) Medium, under [OFL](dm-mono-OFL.txt).
