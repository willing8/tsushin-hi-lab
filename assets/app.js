(function(){
  var answers={};
  var steps=document.querySelectorAll('.q-step');
  if(!steps.length)return;
  function show(i){steps.forEach(function(s,j){s.classList.toggle('active',i===j);});}
  document.querySelectorAll('.choice').forEach(function(btn){
    btn.addEventListener('click',function(){
      answers[btn.dataset.q]=btn.dataset.v;
      var next=parseInt(btn.dataset.next,10);
      if(next<steps.length){show(next);}else{finish();}
    });
  });
  var back=document.getElementById('diag-back');
  if(back)back.addEventListener('click',function(){
    document.getElementById('diag-result').classList.remove('show');
    show(0);
  });
  function yen(n){return n.toLocaleString('ja-JP')+'円';}
  function benefit(y){
    if(y>=60000)return '家族旅行の交通費や、最新スマホの買い替え資金に回せる金額です';
    if(y>=30000)return '国内旅行1回分や、家電の買い替えに回せる金額です';
    if(y>=10000)return '外食や趣味に、月1回分として回せる金額です';
    if(y>0)return '小さくても、毎年の固定費としては無視できない金額です';
    return '今の料金がすでに適正水準の可能性があります。無理な乗り換えはおすすめしません';
  }
  function finish(){
    var current=parseInt(answers.current,10);
    var data=answers.data;
    var rec;
    if(data==='s'){rec={name:'LINEMO ベストプラン（3GB）',price:990,why:'ソフトバンク回線で昼も速く、LINEのデータ消費がカウントされません。安さだけでMVNOを選ぶと昼の遅さで後悔しやすいため、速度重視でこちらを推します。',url:'https://www.linemo.jp/',aff:'linemo'};}
    else if(data==='m'){rec={name:'楽天モバイル Rakuten最強プラン（20GBまで）',price:2178,why:'使った量で料金が自動で決まり、少ない月は1,078円まで下がります。通話はRakuten Linkアプリで無料です。',url:'https://network.mobile.rakuten.co.jp/fee/saikyo-plan/index_a/',aff:'rakuten-mobile'};}
    else if(data==='l'){rec={name:'ahamo（40GBまで）',price:3135,why:'ドコモ回線そのままで昼も安定し、5分かけ放題込み。速度を落とさずに大手プランから下げたい人の本命です。',url:'https://px.a8.net/svt/ejp?a8mat=4BGL03+EPAF42+5Z82+5YRHE',aff:'ahamo'};}
    else{rec={name:'楽天モバイル Rakuten最強プラン（無制限）',price:3278,why:'20GBを超えても3,278円で止まります。動画・テザリング中心でも料金の天井が読めます。',url:'https://network.mobile.rakuten.co.jp/fee/saikyo-plan/index_a/',aff:'rakuten-mobile'};}
    var saveM=current-rec.price;
    var saveY=saveM*12;
    var hikari='';
    if(answers.hikari==='review'||answers.hikari==='consider'){
      hikari='<p><b>光回線も見直し対象です。</b>契約期間の縛りがないenひかりは戸建て月4,620円・マンション月3,520円（税込）。au/UQ利用者はauひかりのセット割も比較対象になります。詳しくは<a href="hikari.html">光回線比較</a>へ。</p>';
    }else if(answers.hikari==='keep'){
      hikari='<p>光回線は今のまま、スマホだけの見直しで十分です。セット割が外れて光側が高くならないかだけ、乗り換え前に確認してください。</p>';
    }
    var html='<div class="q-progress">診断結果（概算）</div>';
    if(saveY>0){html+='<div class="save-big">年間 約'+yen(saveY)+' の節約見込み</div><p>'+benefit(saveY)+'。</p>';}
    else{html+='<div class="save-big">大きな節約余地は見当たりません</div><p>'+benefit(saveY)+'。</p>';}
    html+='<p><b>おすすめ：'+rec.name+' 月'+yen(rec.price)+'</b>（税込・2026年12月14日公式確認）</p><p>'+rec.why+'</p>'+hikari;
    html+='<!-- AFFILIATE_LINK_PLACEHOLDER: '+rec.aff+' 提携承認後、このCTAのhrefをアフィリエイトリンクへ差し替える -->';
    html+='<a class="btn" data-affiliate="'+rec.aff+'" href="'+rec.url+'" target="_blank" rel="nofollow sponsored noopener">公式サイトで料金を確認する</a>';
    html+='<a class="btn ghost" href="sim.html">他の会社とも比べる</a>';
    html+='<p class="note">※概算です。端末代・通話料・オプション・割引条件は含みません。料金は税込の基本料金で、申し込み前に必ず公式サイトで最新条件をご確認ください。</p>';
    var box=document.getElementById('diag-result');
    box.innerHTML=html;
    box.classList.add('show');
    steps.forEach(function(s){s.classList.remove('active');});
    box.scrollIntoView({behavior:'smooth',block:'start'});
  }
})();
