---
title: RX 570での画像生成を高速化
techStack:
  - C++
  - Vulkan
  - ggml
  - Claude
githubUrl: https://github.com/sin471/stable-diffusion.cpp/tree/tuning
imageUrl: /images/stable-diffusion-cpp-tuning.svg
order: -1
---

- stable-diffusion.cppとggmlをRX 570向けに調整したフォーク。方針立てと実装はClaudeに任せて進めた
- 1枚の生成時間をSDXLで256秒から181秒、Animaで587秒から389秒に短縮。出力画像は変更前とビット単位で一致
- 主な変更は、行列積シェーダーのタイルサイズ調整と、VRAMからあふれるAttention計算の分割
