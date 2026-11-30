/* أقنعني — ترتيب مضغوط: كل صفحة أقرب ما يكون تطلع بشاشة وحدة بدون سكرول.
   ملف مشترك؛ ينضاف بآخر <head> بأي لعبة: <script src="aq-compact.js"></script> */
(function () {
  if (window.__AQ_COMPACT || /[?&]nocompact=1/.test(location.search)) return; window.__AQ_COMPACT = 1;
  var css = [
    /* عام */
    'html body .wrap{padding-top:6px!important;padding-bottom:calc(84px + env(safe-area-inset-bottom))!important}',
    'html body .top{padding-top:4px!important;padding-bottom:4px!important;margin-bottom:2px!important}',
    'html body .card{padding:11px 13px!important;margin:7px 0!important;border-radius:16px!important}',
    'html body .card h2{font-size:1.06rem!important;margin:0 0 6px!important;line-height:1.35!important}',
    'html body .card h3{font-size:.98rem!important;margin:0 0 4px!important}',
    'html body .card p{margin:4px 0!important}',
    'html body .card{gap:8px!important;row-gap:8px!important}',
    'html body .card:has(>.labelled>.stepper2),html body .card:has(>.labelled>.seg-wide){gap:0!important;row-gap:0!important}',
    'html body .card:has(>.labelled>.stepper2)>h2{margin-bottom:4px!important}',
    'html body .muted.small,html body .small{font-size:11.5px!important;line-height:1.45!important}',
    'html body .aqhint{padding:6px 10px!important;margin:4px 0 6px!important;font-size:12.5px!important;line-height:1.45!important;border-radius:12px!important}',
    'html body .btn.xl{min-height:46px!important;padding:9px 14px!important;font-size:1rem!important;border-radius:14px!important}',
    'html body .btn{min-height:38px}',
    'html body .field{padding:9px 12px!important;min-height:40px!important}',
    'html body .labelled{margin:6px 0!important;gap:4px!important}',
    'html body .btn-row{gap:8px!important;margin:6px 0!important}',
    /* زر العمل الرئيسي ثابت تحت */
    'html body .wrap>.btn.xl.primary{position:sticky;bottom:calc(10px + env(safe-area-inset-bottom));z-index:30;margin:10px 0!important;box-shadow:0 10px 24px -8px rgba(18,32,58,.45)!important}',
    'html body .wrap>.btn.xl.primary[disabled],html body .wrap>.btn.xl.primary[aria-disabled=true]{opacity:1!important;filter:saturate(.55) brightness(1.18)}',
    'html body .wrap>.btn-row:last-of-type{position:sticky;bottom:calc(8px + env(safe-area-inset-bottom));z-index:30;background:var(--bg,#fff);padding:6px 0;border-radius:14px}',

    /* الصفحة الأولى */
    'html body section.card.hero{padding:8px 12px!important}',
    'html body section.card.hero .fulllogo{width:min(30vw,118px)!important}',
    'html body section.card.hero .sub{font-size:1.55rem!important;margin:0!important}',
    'html body section.card.hero p.lead{font-size:12.5px!important;line-height:1.5!important;margin:2px 0 0!important}',
    'html body .card:has(>[data-act=create])>p.muted{display:none!important}',
    'html body .card:has(>[data-act=join]){display:grid!important;grid-template-columns:1fr auto;column-gap:8px;align-items:end}',
    'html body .card:has(>[data-act=join])>h2{grid-column:1/-1}',
    'html body .card:has(>[data-act=join])>.labelled{margin:0!important}',
    'html body .card:has(>[data-act=join])>.labelled>label{display:none!important}',
    'html body .card:has(>[data-act=join])>[data-act=join]{width:auto!important;min-height:40px!important;padding:8px 18px!important}',
    'html body .card:has(#nm)>h2{display:none!important}',
    'html body .card:has(#nm) .labelled{margin:0!important}',
    'html body .card .howto li{padding:4px 0 4px!important;font-size:12.5px!important;line-height:1.5!important}',

    /* مطوية */
    '.aqfold>h2{cursor:pointer;display:flex;align-items:center;justify-content:space-between;margin:0!important;user-select:none}',
    '.aqfold>h2::after{content:"▾";font-size:.9rem;opacity:.55;transition:transform .2s;margin-inline-start:8px}',
    '.aqfold.closed>h2::after{transform:rotate(90deg)}html[dir=rtl] .aqfold.closed>h2::after{transform:rotate(-90deg)}',
    '.aqfold.closed>:not(h2){display:none!important}',
    '.aqfold:not(.closed)>h2{margin-bottom:6px!important}',

    /* غرفة الانتظار */
    'html body :is(.roomcard,.card:has(>.bigcode)){display:grid!important;grid-template-columns:1fr auto;align-items:center;column-gap:10px;row-gap:4px;text-align:start!important}',
    'html body :is(.roomcard,.card:has(>.bigcode))>.muted{grid-column:1;font-size:12px}',
    'html body :is(.roomcard,.card:has(>.bigcode)) .bigcode{grid-column:1;font-size:2rem!important;line-height:1.1!important;margin:0!important;letter-spacing:.18em}',
    'html body :is(.roomcard,.card:has(>.bigcode))>p.muted.small{display:none!important}',
    'html body :is(.roomcard,.card:has(>.bigcode)) .linkrow{grid-column:1/-1;margin:2px 0 0!important}',
    'html body :is(.roomcard,.card:has(>.bigcode)) .linkrow input{display:none!important}',
    'html body :is(.roomcard,.card:has(>.bigcode)) .linkrow .btn{width:100%;min-height:36px!important}',
    'html body :is(.roomcard,.card:has(>.bigcode)) .aqinv{grid-column:2;grid-row:1/3;margin:0!important;padding:0!important;border:0!important;background:none!important;display:block!important}',
    'html body :is(.roomcard,.card:has(>.bigcode)) .aqinv-qr{width:86px!important;height:86px!important;padding:4px!important;margin:0!important}',
    'html body :is(.roomcard,.card:has(>.bigcode)) .aqinv-qr svg{width:100%!important;height:100%!important}',
    'html body :is(.roomcard,.card:has(>.bigcode)) .aqinv-side{display:none!important}',
    'html body :is(.roomcard,.card:has(>.bigcode)) .aqinv-btns{display:none!important}',
    'html body :is(.roomcard,.card:has(>.bigcode)) .aqinv-qr{cursor:zoom-in}',
    /* اللاعبين: شبكة عمودين */
    'html body .card>div>.prow,html body .card .prow{padding:6px 8px!important;margin:0!important;min-height:0!important;gap:8px!important;border-radius:12px!important}',
    'html body .card .prow svg{width:28px!important;height:28px!important}',
    'html body .card .prow .fields{gap:2px!important;font-size:13px}',
    'html body .card .prow .x{width:26px!important;height:26px!important;min-height:0!important}',
    'html body .card div:has(>.prow){display:grid!important;grid-template-columns:1fr 1fr;gap:6px!important}',
    /* الإعدادات: كل إعداد بسطر */
    'html body .card .labelled:has(>.stepper2),html body .card .labelled:has(>.seg-wide){display:grid!important;grid-template-columns:auto 1fr;align-items:center;column-gap:8px;margin:0!important;padding:5px 0!important;border-top:1px solid rgba(127,140,160,.14)}',
    'html body .card .labelled:has(>.stepper2)>.muted.small,html body .card .labelled:has(>.seg-wide)>.muted.small{display:none!important}',
    'html body .card .labelled>.lbl{font-size:13px!important;margin:0!important;white-space:nowrap}',
    'html body .stepper2{justify-self:end;gap:6px!important;margin:0!important}',
    'html body .stepper2 .btn{width:32px!important;min-width:32px!important;height:32px!important;min-height:32px!important;padding:0!important;font-size:1.1rem!important}',
    'html body .stepper2 b{min-width:28px!important;font-size:1.05rem!important;text-align:center}',
    'html body .seg-wide{display:flex!important;flex-wrap:nowrap!important;gap:4px!important;margin:0!important}',
    'html body .seg-wide button{flex:1 1 0!important;min-width:0!important;padding:6px 2px!important;min-height:32px!important;font-size:12.5px!important;white-space:nowrap}',
    'html body .card .labelled:has(>.grid2)>.lbl{margin-bottom:2px!important}',
    'html body .grid2{gap:6px!important}',
    'html body .opt-card{padding:8px 10px!important;min-height:0!important}',
    'html body .opt-card .muted.small{display:none!important}',

    /* المزايا */
    'html body .perk-grid{display:grid!important;grid-template-columns:1fr 1fr;gap:6px!important}',
    'html body .perk-pick{padding:8px 9px!important;min-height:0!important;gap:2px!important;border-radius:12px!important;text-align:start}',
    'html body .perk-pick b{font-size:13px!important;line-height:1.35!important}',
    'html body .perk-pick span.d{font-size:11px!important;line-height:1.4!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    'html body .plist{gap:4px!important}',
    'html body .pchip{padding:2px 8px 2px 2px!important;font-size:12px!important}',
    'html body .pchip svg{width:22px!important;height:22px!important}',

    /* شاشة المرافعة */
    'html body .aqtb{padding:6px 10px!important;margin:4px 0!important}',
    'html body .casehead{margin:4px 0!important;gap:6px!important}',
    'html body .casehead .chip{font-size:11.5px!important;padding:2px 8px!important}',
    'html body .qcard{padding:8px 12px!important}',
    'html body .qcard>svg,html body .qcard .stage-art{max-height:84px!important;width:auto!important;max-width:100%!important;margin:0 auto 2px!important;display:block}',
    'html body .qcard .qlabel{font-size:11px!important;margin:0!important}',
    'html body .qcard h2{font-size:1.12rem!important;margin:0!important}',
    'html body .timerbox:empty{display:none!important}',
    'html body .parties{display:grid!important;grid-template-columns:1fr 1fr;gap:6px!important;margin:6px 0!important}',
    'html body .party{padding:8px!important;margin:0!important;border-radius:14px!important}',
    'html body .party .ptop{gap:4px!important;margin:0 0 4px!important;flex-wrap:wrap}',
    'html body .party .ptop .chip{font-size:10.5px!important;padding:1px 6px!important}',
    'html body .party .pid{gap:6px!important;margin:0 0 4px!important}',
    'html body .party .pid svg{width:32px!important;height:32px!important}',
    'html body .party .pid h3{font-size:13px!important;margin:0!important}',
    'html body .party .defend{padding:6px 8px!important;font-size:12px}',
    'html body .party .defend strong{font-size:13.5px!important}',
    'html body .notes{font-size:12px!important;margin:4px 0!important}',
    'html body .vkind{margin:4px 0!important;padding:6px 10px!important;font-size:12.5px}',


    /* المزاد */
    'html body section.wallet{gap:6px!important;margin:6px 0!important}',
    'html body section.wallet>div{padding:5px 4px!important;border-radius:12px!important;min-height:0!important}',
    'html body section.wallet span{font-size:11px!important}',
    'html body section.wallet b{font-size:.95rem!important}',
    'html body .card.action>p.muted{font-size:12px!important;line-height:1.5!important}',
    'html body .stepper{gap:10px!important;margin:4px 0!important}',
    'html body .stepper .btn{width:44px!important;height:44px!important;min-height:44px!important;padding:0!important}',
    'html body .bigprice{font-size:2.2rem!important;line-height:1.1!important}',
    'html body .perks{gap:6px!important}',
    'html body .perk-btn{padding:6px 10px!important;min-height:0!important}',
    'html body .perk-btn span{font-size:11px!important}',
    'html body .party .pid div .muted.small{font-size:10.5px!important}',
    'html body .party>.muted.small{font-size:10.5px!important}',
    'html body .qcard p.muted.small{margin:2px 0 0!important}',

    /* الرئيس */
    'html body nav.steps{display:none!important}',
    'html body .mkhead{padding-bottom:6px!important;gap:6px!important}',
    'html body .mkhead h2{margin:2px 0 0!important;font-size:1.02rem!important}',
    'html body .kpis{gap:6px!important;margin-top:6px!important}',
    'html body .kpis div{padding:4px!important}',
    'html body .lgrid{gap:5px!important}',
    'html body .lcard{padding:7px 8px!important;gap:5px!important;border-radius:12px!important}',
    'html body .lc-top{gap:8px!important}',
    'html body .lc-top .ref span{font-size:10px!important}',
    'html body .lcard:not(.on){grid-template-columns:minmax(0,1fr) auto;align-items:center}',
    'html body .lcard:not(.on) .lc-bid{flex-direction:column;align-items:flex-end;gap:2px!important}',
    'html body .lc-top .ref b{font-size:12.5px!important}',
    'html body .lkit .kit{width:30px!important;height:28px!important}',
    'html body .lc-top .nm b{font-size:12.5px!important;line-height:1.3}',
    'html body .lc-top .nm small{font-size:10px!important}',
    'html body .lc-bid{gap:4px!important}',
    'html body .lc-bid .btn.sm{min-height:30px!important;padding:4px 12px!important}',
    'html body .lc-bid .muted.small{font-size:10.5px!important}',
    'html body .alert{padding:6px 10px!important;margin:6px 0!important;font-size:12px!important}',

    /* الأزياء والعقار */
    'html body #app{padding-top:6px!important}',
    'html body #app>h2{font-size:1.2rem!important;margin:6px 0 2px!important}',
    'html body #app>.card h3{font-size:15px!important;margin:0 0 6px!important}',
    'html body :is(.roomcard,.card:has(>.bigcode))>p.sub{display:none!important}',
    'html body :is(.roomcard,.card:has(>.bigcode))>span.sub{grid-column:1;font-size:12px}',
    'html body .card>.row{padding:5px 0!important;gap:8px!important}',
    'html body .card>.row>span{font-size:13px!important;line-height:1.35}',
    'html body .card>.row .stepper{gap:4px!important}',
    'html body .card>.row .stepper button{width:32px!important;height:32px!important;font-size:18px!important;border-radius:10px!important}',
    'html body .card>.row .stepper .v{min-width:46px!important;font-size:14px!important}',
    'html body .card>.row .seg button{padding:6px 10px!important;font-size:12.5px!important}',
    'html body .card>.prow{padding:5px 0!important}',
    'html body #app>.btn[data-act=startGame],html body #app>.btn.primary:last-of-type{position:sticky;bottom:calc(10px + env(safe-area-inset-bottom));z-index:30;min-height:48px!important;box-shadow:0 10px 24px -8px rgba(18,32,58,.45)!important}',
    'html body #app .btn{min-height:46px!important;font-size:1rem!important;padding:8px 16px!important}',
    'html body .timer{padding:6px 10px!important;margin:4px 0!important}',
    'html body .moneybar{gap:6px!important;margin:4px 0!important}',
    'html body .money{padding:4px 8px!important;font-size:12px!important}',
    'html body .chips{gap:5px!important}',
    'html body .chips .chip{padding:4px 10px!important;font-size:12.5px!important}',
    'html body .card>p.sub{font-size:11.5px!important;margin:0 0 4px!important;line-height:1.45!important}',
    'html body .swatches{gap:6px!important}',
    'html body .swwrap .sw{width:30px!important;height:30px!important}',
    'html body .swl{font-size:10px!important}',
    'html body .note{padding:6px 10px!important;margin:6px 0!important;font-size:12px!important}',
    'html body .storebig{max-width:190px!important;margin:4px auto!important}',
    'html body .storebig .sname{font-size:12px!important}',
    'html body .card .dgrid{grid-template-columns:repeat(3,1fr)!important;gap:6px!important}',
    'html body .card .dgrid .dcard{padding:4px!important}',
    'html body .card .dgrid .dcard b{font-size:11px!important}',
    'html body #bdesc{min-height:64px!important}',
    'html body .perks:has(>.perk){display:grid!important;grid-template-columns:1fr 1fr;gap:6px!important}',
    'html body .perks>.perk{padding:7px 8px!important;gap:6px!important;min-height:0!important;border-radius:12px!important;align-items:flex-start}',
    'html body .perks>.perk .pi{font-size:16px!important}',
    'html body .perks>.perk .pt b{font-size:12.5px!important}',
    'html body .perks>.perk .pt small{font-size:10.5px!important;line-height:1.35!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    'html body .perks>.perk .pp{font-size:11px!important}',
    /* النتائج */
    'html body .podium{padding-top:4px!important;margin:0!important}',
    'html body .rest li,html body .rest .row{padding:6px 10px!important;margin:4px 0!important;font-size:13px}',
    'html body .cases .cr{padding:8px 10px!important;margin:6px 0!important}',
    'html body .aq-end{margin-top:6px!important}',
    'html body .aq-thanks{padding:12px!important}',
    'html body .aq-thanks .aq-heart{font-size:28px!important;margin:0!important}',
    'html body .aq-thanks h2{font-size:1.05rem!important;margin:4px 0!important}',
    'html body .aq-thanks p{font-size:12.5px!important;margin:3px 0!important;line-height:1.55!important}',
    'html body .aq-fb{padding:10px!important;margin-top:8px!important}'
  ].join('\n');

  function addStyle() {
    if (document.getElementById('aq-compact')) return;
    var s = document.createElement('style'); s.id = 'aq-compact'; s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }
  var open = {};
  function fold(card, key, startClosed) {
    if (card.__aqf) return; card.__aqf = 1;
    var h = card.querySelector(':scope>h2'); if (!h) return;
    card.classList.add('aqfold');
    var k = key + '|' + h.textContent.trim();
    if (open[k] === undefined ? startClosed : !open[k]) card.classList.add('closed');
    h.addEventListener('click', function (e) { e.stopPropagation(); card.classList.toggle('closed'); open[k] = !card.classList.contains('closed'); });
  }
  function scan() {
    var app = document.getElementById('app'); if (!app) return;
    app.querySelectorAll('section.card').forEach(function (c) {
      if (c.querySelector(':scope>ol.howto')) fold(c, 'how', true);
      else if (c.querySelector(':scope>.cases')) fold(c, 'cases', true);
    });
    /* QR صغير: الضغط عليه يفتح العرض الكبير */
    app.querySelectorAll('.roomcard .aqinv-qr').forEach(function (q) {
      if (q.__aqz) return; q.__aqz = 1;
      q.addEventListener('click', function () { var b = q.parentNode.querySelector('.aqinv-btns button'); if (b) b.click(); });
    });
  }
  function boot() {
    addStyle(); scan();
    var app = document.getElementById('app');
    if (app) new MutationObserver(function () { scan(); }).observe(app, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
