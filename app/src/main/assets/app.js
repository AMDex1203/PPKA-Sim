/* pengaturan tersimpan + latar + panduan, dipakai semua halaman */
const S={intro:1,suara:1,sibuk:1,tur:0};
try{Object.assign(S,JSON.parse(localStorage.getItem('ppka')))}catch(e){}
const simpan=()=>{try{localStorage.setItem('ppka',JSON.stringify(S))}catch(e){}};
const panduan=`<h2>PPKA Simulator Dawuan</h2><ol>
<li>Rute masuk: klik J10 (dari KOS) atau J20 (dari CKP), lalu sinyal keluar di jalur tujuan (J1n atau J2n).</li>
<li>Jalan langsung: klik J10 lalu CKP, atau J20 lalu KOS.</li>
<li>Rute keluar: klik sinyal keluar, lalu tombol CKP atau KOS.</li>
<li>KA lokal boleh berhenti di jalur mana saja, asal kereta di belakangnya tidak tertahan. KA langsung wajib lewat Jalur 2 atau 3. KA barang wajib masuk Jalur 1 atau 4 dan menunggu disusul.</li>
<li>Batalkan: tekan TPR, klik sinyal asal rute. Hati-hati SPAD bila kereta sudah dekat.</li>
<li>Skip: saat stasiun sepi, lompat ke 10 menit sebelum KA berikutnya.</li>
<li>TUR: rute otomatis untuk KA langsung.</li>
<li>Saat Pause, rute tetap bisa dibentuk. Cubit untuk zoom, geser untuk menggeser.</li></ol>`;
function latar(){const p=['M-50 250C200 250 260 330 520 330S900 190 1250 180','M-50 280C200 280 260 360 520 360S900 220 1250 210','M-50 420C300 420 420 250 700 220S1000 120 1250 60','M100 600L560 360S760 260 1250 300','M-50 150C150 150 220 250 420 300'];
 let h='<svg class="latar" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice">';
 p.forEach((d,i)=>h+=`<path d="${d}" class="rel"/><path d="${d}" class="laju" style="animation-delay:-${i*1.7}s;stroke:${i%2?'#ff8a1e':'#5cc8ff'}"/>`);
 for(const[x,y,c]of[[90,265,'#2f6'],[330,300,'#f33'],[770,262,'#2f6'],[960,150,'#f33'],[1100,190,'#2f6'],[640,345,'#fa2']])h+=`<path d="M${x} ${y}v-46" stroke="#4a6cc4" stroke-width="3"/><circle class="kedip" cx="${x}" cy="${y-48}" r="6" fill="${c}"/>`;
 document.body.insertAdjacentHTML('afterbegin',h+'</svg>')}
