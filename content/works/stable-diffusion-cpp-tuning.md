---
title: stable-diffusion.cpp RX 570チューニング
tags:
  - Inference
techStack:
  - C++
  - Vulkan
  - ggml
  - RX 570
githubUrl: https://github.com/sin471/stable-diffusion.cpp/tree/tuning
order: -1
---

- 旧世代GPU（AMD RX 570 / Polaris）向けに、stable-diffusion.cppとggmlのVulkan推論を最適化するフォーク
- 同一条件の比較でAnima 1.51倍・SDXL 1.41倍の高速化を実測し、出力がビット単位で一致することも検証
- 速度だけでなく、LPIPS・CLIP類似度と目視による品質ゲートを通った変更だけを採用
