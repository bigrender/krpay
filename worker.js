const PROJECT = "krpay";

const PAGE = (joined) => `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>krpay — 한국 API를 AI 에이전트 경제에 연결합니다</title>
<meta name="description" content="봇을 차단하지 마세요. 과금하세요. 한국 API·콘텐츠 셀러를 위한 에이전트 결제 관문.">
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  body{background:#0a0f1e;color:#e8ecf4;font-family:-apple-system,"Pretendard","Noto Sans KR",sans-serif;line-height:1.7}
  .wrap{max-width:640px;margin:0 auto;padding:4rem 1.5rem}
  .badge{display:inline-block;font-size:.8rem;color:#6b9fff;border:1px solid #2a4a8a;border-radius:99px;padding:.2rem .8rem;margin-bottom:1.5rem}
  h1{font-size:2.2rem;line-height:1.3;letter-spacing:-.02em}
  h1 b{color:#3182f6}
  .sub{margin-top:1.2rem;color:#9aa5b8;font-size:1.05rem}
  .card{margin-top:2.5rem;background:#101830;border:1px solid #1e2a4a;border-radius:12px;padding:1.5rem}
  .card h2{font-size:1rem;color:#6b9fff;margin-bottom:.6rem}
  .card p{font-size:.95rem;color:#c3ccdc}
  form{margin-top:2.5rem;display:flex;gap:.6rem;flex-wrap:wrap}
  input{flex:1;min-width:220px;padding:.9rem 1rem;border-radius:10px;border:1px solid #2a3a5a;background:#0d1428;color:#fff;font-size:1rem}
  button{padding:.9rem 1.6rem;border-radius:10px;border:0;background:#3182f6;color:#fff;font-size:1rem;font-weight:700;cursor:pointer}
  .ok{margin-top:2.5rem;padding:1rem;border-radius:10px;background:#0d2818;border:1px solid #1e5a3a;color:#7dffb0}
  .foot{margin-top:3rem;font-size:.8rem;color:#5a6478}
  .foot a{color:#6b9fff}
</style></head><body><div class="wrap">
<span class="badge">Cloudflare Wallets · x402 대응</span>
<h1>봇을 차단하지 마세요.<br><b>과금하세요.</b></h1>
<p class="sub">웹 트래픽의 57%는 이미 봇입니다. Cloudflare가 AI 에이전트에게 지갑을 쥐여준 지금,
그 트래픽은 비용이 아니라 매출이 될 수 있습니다. <b>krpay</b>는 한국의 API·콘텐츠·데이터 셀러를
글로벌 에이전트 결제 경제에 연결하는 관문입니다.</p>
<div class="card"><h2>무엇을 해주나요</h2>
<p>x402 페이월 설치 → 가격 설계 → 글로벌 에이전트 대상 노출 → 스테이블코인 정산까지.
셀러는 원래 하던 서비스만 하시면 됩니다. 결제·규제·정산의 복잡함은 저희가 흡수합니다.</p></div>
<div class="card"><h2>비용</h2>
<p>온보딩 무료 · 에이전트 결제액의 <b>5%</b>만 정산 수수료로 받습니다. 매출이 없으면 비용도 없습니다.</p></div>
${joined
  ? `<div class="ok">등록됐습니다. 셀러 온보딩이 열리면 가장 먼저 연락드릴게요.</div>`
  : `<form method="POST" action="/join"><input type="email" name="email" required placeholder="이메일 주소"><button>대기자 등록</button></form>`}
<p class="foot">krpay.cloudflare.pay · 문의 <a href="mailto:big.render@gmail.com">big.render@gmail.com</a></p>
</div></body></html>`;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "POST" && url.pathname === "/join") {
      const email = (await req.formData()).get("email") || "";
      if (email.includes("@")) {
        await env.WAITLIST.put(`${PROJECT}:${Date.now()}:${email}`, JSON.stringify({ email, at: new Date().toISOString() }));
      }
      return Response.redirect(url.origin + "/?joined=1", 302);
    }
    return new Response(PAGE(url.searchParams.has("joined")), { headers: { "content-type": "text/html;charset=utf-8" } });
  },
};
