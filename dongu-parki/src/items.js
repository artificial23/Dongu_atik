const groups=['Kâğıt','Plastik','Cam','Metal','Organik']
const colors=['#358cf1','#ffbf15','#23b971','#8799af','#bc7240']
const icons=[
'M7 3h17l9 9v25H7z M23 4v10h9 M13 21h14M13 28h11',
'M15 3h10v6l5 8v17q0 3-4 3H14q-4 0-4-3V17l5-8z M15 9h10M10 19h20M10 29h20',
'M16 3h8v11q0 3 5 7v16H11V21q5-4 5-7zM15 8h10M12 24h16M12 32h16',
'M8 7C8 2 32 2 32 7S8 12 8 7V34C8 39 32 39 32 34V7M8 15Q20 19 32 15M8 29Q20 33 32 29',
'M8 32C-2 8 22 11 34 3Q41 34 8 32ZM4 37L26 16M16 26L15 19'
]
const icon=i=>svg('0 0 40 40','<path d="'+icons[i]+'" stroke="currentColor" fill="none" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="round"/>')
// Kategori, ad, çizim, renk, kısa açıklama
const items=[
[1,'Plastik su şişesi','pet','#65d6fd','PET bir plastik türüdür. Şişeyi boşaltıp plastik kutusuna at.'],
[0,'Eski gazete','paper','#eef3ef','Kuru ve temiz gazeteler yeniden kâğıt yapımında kullanılabilir.'],
[2,'Reçel kavanozu','jar','#88deab','Kavanozun gövdesi camdır. Metal kapağı ayrı topla.'],
[3,'İçecek kutusu','can','#fd6459','Bu hafif kutunun gövdesi alüminyumdur. Alüminyum bir metaldir.'],
[4,'Elma koçanı','apple','#ef5540','Meyve artıkları kompostta ayrışabilir.'],
[0,'Karton koli','box','#eda958','Karton, kâğıt liflerinden yapılır. Koliyi katlayarak yer kazan.'],
[0,'Kullanılmış zarf','mail','#ffe2a3','Penceresiz kâğıt zarfları temiz ve kuru tut.'],
[0,'Eski dergi','paper','#ffcf61','Bu derginin kapağı ve sayfaları kâğıttan yapılmış.'],
[0,'Karton ayakkabı kutusu','box','#a991e7','Temiz karton kutuyu düzleştirip kâğıtla birlikte topla.'],
[1,'Şampuan şişesi','soap','#c091ff','Boş şampuan şişesinin gövdesi plastiktir.'],
[1,'Plastik süt şişesi','pet','#f2faff','Bu beyaz şişe de plastik. Karar verirken malzemesine bak.'],
[1,'Yoğurt kabı','tub','#5fafeb','Temiz plastik kabı, varsa folyo kapağından ayır.'],
[1,'Sıvı sabun şişesi','soap','#ff988d','Pompası ayrılmış boş plastik gövdeyi plastikle topla.'],
[2,'Cam soda şişesi','glass','#43c37c','Bu şişe camdan. Depozitolu şişelerde iade noktasını tercih et.'],
[2,'Turşu kavanozu','jar','#84dfe3','Boş cam kavanozu sağlam ve temizse tekrar kullanabilirsin.'],
[2,'Cam zeytinyağı şişesi','glass','#94be49','Koyu renkli cam şişeler de cam ambalajdır.'],
[2,'Bal kavanozu','jar','#ffca61','Bal kalıntısı olmayan cam gövdeyi cam kutusuna at.'],
[3,'Konserve kutusu','tin','#71b979','Konserve kutusunun gövdesi çeliktir. Çelik bir metaldir.'],
[3,'Metal çay kutusu','tin','#248fa5','Metal çay kutusunu önce saklama kabı olarak değerlendirebilirsin.'],
[3,'Alüminyum kutu','can','#9863dc','Boyalı yüzeyin altındaki alüminyum geri dönüştürülebilir.'],
[3,'Teneke bisküvi kutusu','tin','#e29535','Teneke metalden yapılır. Kutunun içindeki ambalajı ayrı değerlendir.'],
[4,'Kuru yaprak','leaf','#f7a332','Kuru yapraklar kompost için uygun kahverengi malzemelerdendir.'],
[4,'Armut artığı','apple','#a3cb40','Armutun yenmeyen kısmı bitkisel bir atıktır.'],
[4,'Solmuş çiçek','bloom','#ed7fa5','Ambalajı ayrılmış çiçekler bitkisel atıktır.'],
[4,'Budanmış dal','twig','#6cbe4c','Küçük dallar bahçe atığıdır. Yerel bahçe atığı kurallarını izle.']
]
function art([,,type,c]){
 const cap='<rect x="37" y="3" width="26" height="13" rx="3" fill="#2272c6"/><path stroke="#70b5eb" stroke-width="2" d="M41 6v7m5-7v7m5-7v7m5-7v7"/>'
 const shine='<path d="M32 45V107" stroke="white" opacity=".65" stroke-width="5" stroke-linecap="round"/>'
 const band='<path d="M22 53H78V89H22Z" fill="#1884e0"/><path d="M22 75Q35 65 50 75T78 72V89H22" fill="#045bb6"/><path fill="white" d="M50 57Q31 81 50 83Q69 81 50 57"/>'
 const label='<circle cx="50" cy="72" r="16" fill="#fff9db"/><g transform="translate(39 61) scale(.6)">'+leaf+'</g>'
 const body={
 pet:cap+'<path fill="'+c+'" stroke="#258ec4" stroke-width="3" d="M40 17H60V23Q81 31 77 48L75 52L77 58V88L74 93Q80 101 75 116Q68 123 59 117Q50 124 41 117Q22 125 23 106L26 94L23 88V58L25 52Q16 34 40 23Z"/><path stroke="#329cca" stroke-width="3" fill="none" d="M24 46H76M26 96H74M25 104H75"/>'+band+shine,
 glass:'<path d="M39 6H61V37Q62 42 73 50V115Q50 122 27 115V50Q38 42 39 37Z"/><path d="M36 55v53M46 14v21" stroke="white" opacity=".6" stroke-width="5"/>'+label,
 soap:'<rect x="33" y="8" width="34" height="18" rx="5" fill="#54409b"/><rect x="19" y="24" width="62" height="93" rx="19"/>'+label+shine,
 jar:'<rect x="14" y="31" width="72" height="80" rx="14"/><rect x="19" y="21" width="62" height="11" rx="4"/>'+label+shine,
 tub:'<path d="M6 34H94L82 103H18Z"/><rect x="3" y="29" width="94" height="10" rx="4" fill="#fff"/>'+label,
 paper:'<rect x="9" y="19" width="80" height="96" rx="4" fill="#aec2cb"/><rect x="14" y="13" width="80" height="96" rx="4"/><path d="M23 27H85M24 89H84M24 98H71M58 44H84M58 55H84M58 66H84M58 77H84" stroke="#385269" stroke-width="5"/><path fill="#63bad8" d="M23 39H51V79H23Z"/>',
 box:'<path d="M4 34L50 15L96 34V91L50 113L4 91Z"/><path fill="#fff5" d="M4 34L50 15L96 34L50 56Z"/><path fill="#0002" d="M50 56L96 34V91L50 113Z"/><path stroke="#fff3ba" stroke-width="11" fill="none" d="M25 26L72 46V69"/>',
 mail:'<rect x="2" y="31" width="96" height="68" rx="6"/><path fill="#fff4" d="M3 35L50 74L97 35Z"/>',
 apple:'<path d="M50 28Q49 14 62 6" stroke="#71412c" stroke-width="6"/><path fill="#68bd42" d="M50 22Q27 25 24 5Q46 4 50 22"/><path d="M11 47Q6 17 50 28Q94 16 89 47Q54 65 82 95Q74 122 50 111Q25 122 17 95Q47 65 11 47"/><path fill="#fff1bb" d="M11 47Q50 57 89 47Q54 65 82 95Q50 86 17 95Q47 65 11 47"/><ellipse cx="47" cy="68" rx="4" ry="8" fill="#753a27"/>',
 leaf:'<path d="M20 99Q-10 37 84 10Q104 107 20 99"/><path fill="none" stroke="#90502a" stroke-width="5" d="M8 117L70 35M36 79L32 55M48 65L70 62"/>',
 twig:'<path stroke="#94522e" stroke-width="9" d="M19 115L74 10M42 74L21 33M37 85L86 65"/><path d="M20 40Q0 21 22 10Q42 30 20 40M71 66Q73 40 97 43Q97 66 71 66"/>',
 bloom:'<path d="M53 115Q12 38 79 49" fill="none" stroke="#459755" stroke-width="7"/><path fill="#62b83a" d="M41 91Q8 99 4 65Q33 61 41 91"/>'+Array.from({length:6},(_,i)=>'<ellipse transform="rotate('+i*60+' 72 53)" cx="72" cy="37" rx="10" ry="13"/>').join('')+'<circle cx="72" cy="53" r="12" fill="gold"/>'
 }
 return svg('-12 -6 124 139','<g fill="'+c+'" stroke="#18445355" stroke-width="2" stroke-linejoin="round">'+(body[type]||'<rect x="16" y="18" width="68" height="95" rx="11" fill="#cbd5da"/><rect x="15" y="27" width="70" height="77" rx="5"/><ellipse cx="50" cy="20" rx="32" ry="6" fill="#eef3f5"/>'+ (type==='can'?'<path fill="white" d="M55 37L31 72H47L42 94L70 56H52Z"/>':label)+shine)+'</g>')
}
