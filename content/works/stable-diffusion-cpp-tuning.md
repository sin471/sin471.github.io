---
title: stable-diffusion.cpp（RX 570向けフォーク）
techStack:
  - C++
  - Vulkan
  - ggml
githubUrl: https://github.com/sin471/stable-diffusion.cpp/tree/tuning
imageUrl: /images/stable-diffusion-cpp-tuning.svg
order: -1
---

- stable-diffusion.cppとggmlをRX 570向けに調整したフォーク
- 1枚の生成時間をSDXLで256秒から181秒、Animaで587秒から389秒に短縮。出力画像は変更前とビット単位で一致
- 主な変更は、行列積シェーダーのタイルサイズ調整と、VRAMからあふれるAttention計算の分割
