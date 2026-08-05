# krpay

**한국 API·콘텐츠 셀러를 AI 에이전트 결제 경제(x402)에 연결하는 관문.**

Cloudflare Wallets 발표(2026-08)로 AI 에이전트가 스테이블코인으로 API·콘텐츠를 직접 결제하는
시대가 열렸다. krpay는 한국 셀러의 온보딩(페이월 설치·가격 설계·정산)을 대행한다.

- 수익 모델: 온보딩 무료, 에이전트 결제액의 5% 정산 수수료
- 현재 단계: 대기자 수집 (Workers KV)
- 스택: Cloudflare Worker 단일 파일

```bash
wrangler deploy
wrangler kv key list --namespace-id f1e383733c95461db34e143e968f7249  # 대기자 확인
```
