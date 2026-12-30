# Decorative fonts

The site previously depended on a render-blocking Google Fonts stylesheet containing hundreds of Chinese font shards. Long-form prose now uses OS-provided Chinese serif fonts with fallbacks.

The same decorative families are retained for section ornaments, signature and English italics:

- Ma Shan Zheng, official Google Fonts CSS API `family=Ma+Shan+Zheng&text=...`, version 18, subset covering the fixed common section labels and signature. System Kaiti/serif supplies any other characters. Original SIL OFL notice is included.
- Cormorant Garamond, version 21, official Google Fonts Latin italic subset (weight 400). Original SIL OFL notice is included.

No online font service is required at runtime.
