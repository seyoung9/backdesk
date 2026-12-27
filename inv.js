// 백데크 초대권 목록. 시간은 모두 한국 시간.
// 새 초대권: 게시하면 한 줄 추가하고 url을 게시물 주소로 바꾼다. 마감이 지나면 자동으로 '지난 초대권'으로 간다.
// t 제목, who 단체, m 한 줄 요약, shows 회차(댓글 숫자), seats 인원, open 응모 시작, close 마감, win 당첨 연락, url 게시물
window.INV=[
 {t:'〈남탕하숙집〉',who:'극단 아루또',m:'1.11~13 · 15팀 30명',
  shows:['1 · 1.11(월) 16:30','2 · 1.12(화) 16:30','3 · 1.13(수) 16:30'],seats:'회차마다 5팀, 팀당 2매',
  open:'2026-12-28T18:00:00+09:00',close:'2027-01-07T23:59:00+09:00',win:'1.8(금) 오전 DM',
  url:'https://www.instagram.com/backstage.desk/'},
 {t:'〈저기 역 너머〉 · 〈엄마와 아들〉',who:'',m:'1.9~10 · 8팀',
  open:'2027-01-05T18:00:00+09:00',close:'2027-01-07T23:59:00+09:00',
  url:'https://www.instagram.com/backstage.desk/'},
];
window.md=s=>{const d=new Date(Date.parse(s)+9*3600e3);return (d.getUTCMonth()+1)+'.'+d.getUTCDate()};
