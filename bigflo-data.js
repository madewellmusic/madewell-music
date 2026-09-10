/* BIGFLO — 단일 데이터 원본
   ★ 스트리밍 링크·트랙리스트는 전부 여기서만 고친다. HTML 손대지 말 것.
   ★ 앨범 URL은 WE:A→BIGFLO 통합 후에도 안 바뀜. 아티스트 URL은 바뀌므로 넣지 않는다.
   tr: [번호, 곡명, 배지]  배지 — T=타이틀 / I=Inst. / H=HOT */
const BF = {
  group: [
    {no:'1st Mini', t:'First Flow', ko:'퍼스트 플로우', d:'2014.06.23', img:'alb_g01.jpg', melon:'2262086', sp:'', ap:'', yt:'',
     tr:[['01','First Flow (Intro)',''],['02','딜라일라 (Delilah)','T'],['03',"뭐해또해 (It's You, Again)",''],
         ['04','Fly',''],['05','딜라일라 (Delilah)','I'],['06',"뭐해또해 (It's You, Again)",'I']]},
    {no:'2nd Mini', t:'Second Flow', ko:'', d:'2014.11.25', img:'alb_g02.jpg', melon:'2292114', sp:'', ap:'', yt:'',
     tr:[['01','Second Flow (Intro)',''],['02','Bad Mama Jama','T'],['03','Beautiful Girl',''],
         ['04','가끔 (Sometimes) (Feat. 우이경)',''],['05','Bad Mama Jama','I'],['06','가끔 (Sometimes)','I']]},
    {no:'JPN 1st', t:'Delilah', ko:'딜라일라', d:'2015.04.15', img:'alb_g03.jpg', melon:'2673258', sp:'', ap:'', yt:'', jp:true,
     tr:[['01','Delilah (Jpn Ver.)','T'],['02',"It's You, Again (Jpn Ver.)",''],
         ['03','Delilah (Jpn Ver.)','I'],['04',"It's You, Again (Jpn Ver.)",'I']]},
    {no:'Single', t:'우리, 이젠', ko:'서울지방보훈청 나라사랑 캠페인송', d:'2015.06.29', img:'alb_g04.jpg', melon:'2326479', sp:'', ap:'', yt:'',
     tr:[['01','우리, 이젠 (서울지방보훈청 나라사랑 캠페인송)','T']]},
    {no:'3rd Mini', t:'INCANT', ko:'', d:'2015.10.08', img:'alb_g05.jpg', melon:'2643876', sp:'', ap:'', yt:'',
     tr:[['01','Obliviate','T'],['02','친구들 다 불러',''],['03','털어놔 (Z-Uk & Hightop Ver.)',''],
         ['04','듣기 싫어 (유성 & Hightop Ver.)',''],['05','When I Was Young',''],['06','Obliviate','I']]},
    {no:'JPN 2nd', t:'1,2,3,4', ko:'', d:'2015.11.25', img:'alb_g06.jpg', melon:'2673261', sp:'', ap:'', yt:'', jp:true,
     tr:[['01','1,2,3,4','T'],['02','Miracle',''],['03','Bad Mama Jama (JPN Ver.)',''],
         ['04','Obliviate (JPN Ver.)',''],['05','1,2,3,4','I']]},
    {no:'4th Mini', t:'Stardom', ko:'', d:'2017.02.14', img:'alb_g07.jpg', melon:'10038223', sp:'', ap:'', yt:'',
     tr:[['01','Intro',''],['02','STARDOM','T'],['03','때로는',''],['04','BETTER LIFE',''],
         ['05','STARDOM','I'],['06','때로는','I']]},
    {no:'5th Mini', t:'emphas!ze', ko:'', d:'2018.08.18', img:'alb_g08.jpg', melon:'10195345', sp:'', ap:'', yt:'',
     tr:[['01','Intro',''],['02','거꾸로','T'],['03','니 친구','H'],['04','P.M.P',''],
         ['05','거꾸로','I'],['06','니 친구','I']]},
    {no:'6th', t:'24/7:TWENTY-FOUR/SEVEN', ko:'', d:'2023.03.29', img:'alb_g09.jpg', melon:'11212365', sp:'', ap:'', yt:'', wea:true,
     tr:[['01','DAY&NIGHT','T'],['02','ONE&ONLY','']]},
    {no:'7th', t:'Starry night, Good Night', ko:'', d:'2023.12.26', img:'alb_g10.jpg', melon:'11389079', sp:'', ap:'', yt:'', wea:true,
     tr:[['01','Starry Night, Good Night','T'],['02','Starry Night, Good Night (Acoustic ver.)',''],
         ['03','Starry Night, Good Night','I']]},
    {no:'8th', t:'WE:A the CHANCE', ko:'', d:'2024.01.16', img:'alb_g11.jpg', melon:'11399058', sp:'', ap:'', yt:'', wea:true,
     tr:[['01','One more chance','T'],['02','Every time, Every where',''],
         ['03','One more chance','I'],['04','Every time, Every where','I']]}
  ],

  zuk: [
    {no:'1st Single', t:'Push & Pull', ko:'', d:'2017.08.12', img:'alb_zuk01.jpg', melon:'10087152', sp:'', ap:'', yt:'',
     tr:[['01','Push & Pull','T']]},
    {no:'2nd Single', t:'꿈에', ko:'', d:'2018.03.03', img:'alb_zuk02.jpg', melon:'10143964', sp:'', ap:'', yt:'',
     tr:[['01','꿈에 (Feat. 메이다니)','T'],['02','꿈에','I']]},
    {no:'3rd Single', t:'Hot Sauce', ko:'핫소스', d:'2018.08.24', img:'alb_zuk03.jpg', melon:'10196937', sp:'', ap:'', yt:'',
     tr:[['01','Hot Sauce (핫소스)','T']]},
    {no:'Single', t:'This Christmas night', ko:'', d:'2025.12.20', img:'alb_zuk04.jpg', melon:'12446570', sp:'', ap:'', yt:'',
     tr:[['01','This Christmas night (Feat. MADEWELL, PAR…)','T']]},
    {no:'1st Mini', t:'Z', ko:'', d:'2026.01.16', img:'alb_zuk05.jpg', melon:'12669861', sp:'', ap:'', yt:'',
     tr:[['01','Intro Love.exe_Error',''],['02','Maybe LOVE',''],['03','Crack','T'],['04','幻恋痛 (Genrentsu)','']]},
    {no:'2nd Mini', t:'U', ko:'', d:'2026.06.19', img:'alb_zuk06.jpg', melon:'13746713', sp:'', ap:'', yt:'',
     tr:[['01','1993.01.27',''],['02','장래희망 (Feat. 김채원)',''],['03','Drive','T'],['04','Love Myself','']]}
  ],

  ron: [
    {no:'1st Single', t:'Best Dog', ko:'', d:'2024.10.16', img:'alb_ron01.jpg', melon:'11615857', sp:'', ap:'', yt:'',
     tr:[['01','Best Dog','T'],['02','Best Dog','I']]},
    {no:'2nd Single', t:'Surrender', ko:'', d:'2026.08.14', img:'alb_ron02.jpg', melon:'14447552', sp:'', ap:'', yt:'',
     tr:[['01','Surrender','T']]},
    {no:'3rd Single', t:'Somber', ko:'', d:'2026.09.14', img:'alb_ron03.jpg', melon:'', sp:'', ap:'', yt:'', soon:true,
     tr:[['01','Somber','T']]}
  ],

  /* 순서: 정균 · 론 · 지욱 · 기천 */
  members: [
    {id:'jungkyun', en:'JUNGKYUN', ko:'정균', pos:{ko:'Leader · Main Vocalist',en:'Leader · Main Vocalist',ja:'Leader · Main Vocalist'},
     birth:'', img:'mem_jungkyun.jpg', insta:'madewellmusic_official', href:'artist-madewell.html'},
    {id:'ron', en:'RON', ko:'론', real:'천병화', pos:{ko:'Vocalist',en:'Vocalist',ja:'Vocalist'},
     birth:'1991.01.22', height:'183cm', blood:'B', lang:{ko:'한국어 · 영어 · 일본어',en:'Korean · English · Japanese',ja:'韓国語・英語・日本語'},
     img:'mem_ron.jpg', insta:'chun_byoung_hwa', href:'bigflo-ron.html'},
    {id:'zuk', en:'Z-UK', ko:'지욱', real:'', pos:{ko:'',en:'',ja:''},
     birth:'1993.01.27', height:'174cm', blood:'A', lang:{ko:'',en:'',ja:''},
     img:'mem_zuk.jpg', insta:'realxxzxuk', href:'bigflo-zuk.html'},
    {id:'kichun', en:'KICHUN', ko:'기천', real:'황기천', pos:{ko:'Vocalist',en:'Vocalist',ja:'Vocalist'},
     birth:'1992.03.14', height:'179cm', blood:'A', lang:{ko:'한국어 · 중국어',en:'Korean · Mandarin',ja:'韓国語・中国語'},
     img:'mem_kichun.jpg', insta:'kichun_hwang', href:'bigflo-kichun.html'}
  ],

  concert:{ title:'COME BACK HOME', sub:'BIGFLO 2026 LIVE IN JAPAN', date:'2026.11.28',
            venue:'Kabukicho Theater', times:'1st 14:00 / 2nd 18:00', ticket:'https://kissent.jp/contents/1108777' },

  contact:{ email:'madewellofficial@gmail.com', insta:'bigflo_official' }
};

/* ── 스트리밍 플랫폼 ──
   각 앨범에 직접 링크(sp/ap/yt/gn/vb)를 채우면 그게 우선.
   비어 있으면 아래 검색 URL 로 자동 연결된다(항상 동작, 관리 불필요). */
BF.platforms = [
  {k:'melon', name:'Melon',        s:'https://www.melon.com/search/total/index.htm?q='},
  {k:'sp',    name:'Spotify',      s:'https://open.spotify.com/search/'},
  {k:'ap',    name:'Apple Music',  s:'https://music.apple.com/kr/search?term='},
  {k:'yt',    name:'YouTube Music',s:'https://music.youtube.com/search?q='},
  {k:'gn',    name:'Genie',        s:'https://www.genie.co.kr/search/searchMain?query='},
  {k:'vb',    name:'NAVER VIBE',   s:'https://vibe.naver.com/search?query='}
];
BF.artistOf = { group:'빅플로', zuk:'Z-UK 지욱', ron:'론 RON' };

/* ── 공지 (NOTICE) — 위가 최신 ── */
BF.notices = [
  {
    date:'2026.09.09', cat:'LIVE',
    title:{ko:'BIGFLO 2026 LIVE IN JAPAN 「COME BACK HOME」 개최 안내',
           en:'BIGFLO 2026 LIVE IN JAPAN "COME BACK HOME"',
           ja:'BIGFLO 2026 LIVE IN JAPAN「COME BACK HOME」開催のお知らせ'},
    body:{ko:'10년 만에 다시 일본에서 만납니다. 1부·2부 두 차례 공연으로 진행됩니다.',
          en:'We meet again in Japan after ten years. Two shows, matinee and evening.',
          ja:'10年ぶりに日本でお会いします。昼夜2回公演です。'},
    poster:'concert_poster.jpg',
    rows:[['Date','2026. 11. 28'],['Venue','Kabukicho Theater'],
          ['Time','1st 14:00 / 2nd 18:00'],['Cast','Jungkyun · Ron · Z-UK · Kichun']],
    cta:{label:{ko:'예매하기',en:'Get Tickets',ja:'チケット'}, url:'https://kissent.jp/contents/1108777'},
    gold:true
  },
  {
    date:'2026.09.09', cat:'NEWS',
    title:{ko:'그룹명을 BIGFLO 로 되찾았습니다',
           en:'The name BIGFLO is ours again',
           ja:'グループ名を BIGFLO に戻しました'},
    body:{ko:'2026년, 다시 BIGFLO 라는 이름으로 활동합니다. 그동안 WE:A 를 응원해주신 모든 분들께 감사드립니다.',
          en:'From 2026 we are BIGFLO again. Thank you to everyone who stood by WE:A.',
          ja:'2026年、ふたたび BIGFLO として活動します。WE:A を応援してくださった皆さまに感謝します。'},
    poster:'', rows:[], cta:null
  }
];
