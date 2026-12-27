// 백데크 초대권 목록. 시간은 모두 한국 시간.
// 새 초대권: 게시하면 한 줄 추가하고 url을 게시물 주소로 바꾼다. 마감이 지나면 자동으로 '지난 초대권'으로 간다.
// pick 댓글에 남길 것(게시물 캡션과 같게), t 제목, who 단체, poster 포스터(img/), genre 장르, venue 극장, addr 주소, run 러닝타임, credit 만든 사람, m 한 줄 요약, shows 회차(댓글 숫자), seats 인원, open 응모 시작, close 마감, win 당첨 연락, url 게시물
window.INV=[
 {t:'〈남탕하숙집〉',who:'극단 아루또',m:'1.11~13 · 15팀 30명',
  poster:'img/namtang.jpg',genre:'연극 · 코믹 로맨스',venue:'샤봉디씨어터',addr:'서울 종로구 창경궁로34길 24-6 지하 1층',run:'약 100분',credit:'작·연출 고석기 · 원작 〈어쩌다 보니〉',
  shows:['1.11(월) 16:30','1.12(화) 16:30','1.13(수) 16:30'],pick:'갈 날짜(11·12·13)',seats:'회차마다 5팀, 팀당 2매',
  open:'2026-12-28T18:00:00+09:00',close:'2027-01-07T23:59:00+09:00',win:'1.8(금) 오전 DM',
  url:'https://www.instagram.com/backstage.desk/'},
 {t:'〈저기 역 너머〉 · 〈엄마와 아들〉',who:'',m:'1.9~10 · 8팀',
  open:'2027-01-05T18:00:00+09:00',close:'2027-01-07T23:59:00+09:00',
  url:'https://www.instagram.com/backstage.desk/'},
];
window.md=s=>{const d=new Date(Date.parse(s)+9*3600e3);return (d.getUTCMonth()+1)+'.'+d.getUTCDate()};
