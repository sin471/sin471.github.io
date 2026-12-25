---
title: RX 570での画像生成を高速化
techStack:
  - C++
  - Vulkan
  - ggml
githubUrl: https://github.com/sin471/stable-diffusion.cpp/tree/tuning
imageUrl: /images/stable-diffusion-cpp-tuning.svg
order: -1
---

- stable-diffusion.cppとggmlに手を入れ、1枚の生成時間をSDXLで256秒から181秒、Animaで587秒から389秒に短縮。出力画像は変更前とビット単位で一致
- 行列積シェーダーのタイルサイズをRX 570向けに調整し、量子化モデルの行列積を1.77から2.85 TFLOPSに向上
- VRAMからあふれていた1024×1536の生成は、Attentionの計算を分割してGPU内に収め、1ステップ232秒から32秒に短縮
