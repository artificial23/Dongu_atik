const svg=(view,body)=>'<svg aria-hidden="true" viewBox="'+view+'" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>'
const leaf='<path fill="#168057" d="M7 28Q-4 7 34 2Q37 32 11 30L27 10Z"/><path d="M4 35L20 18" stroke="#168057" stroke-width="4" stroke-linecap="round"/>'
const fox=svg('0 0 240 240',`
<ellipse cx="122" cy="223" rx="96" ry="11" fill="#315a3c" opacity=".19"/>
<path fill="#df5428" d="M104 218Q10 245 9 145Q70 138 104 218"/>
<path fill="#ff8a31" d="M92 207Q16 211 9 145Q70 138 92 207"/>
<path fill="ivory" d="M9 145Q34 140 57 156L43 159L50 169L34 166L31 181L23 176L20 192Q10 179 9 145"/>
<path fill="#ef6625" d="M99 135Q62 169 87 220H163Q190 171 153 135"/>
<ellipse cx="125" cy="183" rx="25" ry="36" fill="#fff4db"/>
<path stroke="#532e29" stroke-width="19" stroke-linecap="round" d="M89 219h17m39 0h17"/>
<path d="M156 166Q185 172 200 139M96 162L80 190" fill="none" stroke="#f87d22" stroke-width="23" stroke-linecap="round"/>
<path d="M199 141l4-8M80 190l-1 4" stroke="#61352a" stroke-width="23" stroke-linecap="round"/>
<path fill="#097755" d="M79 132H175L123 182Z"/><path fill="#14ac74" d="M82 133L166 143L94 174Z"/>
<circle cx="122" cy="157" r="9" fill="#ffd23e"/>
<path fill="#ff812b" d="M54 85Q34 2 49 6Q76 13 99 40Q120 33 149 40Q183 6 199 6Q211 12 192 84L206 108Q193 149 124 150Q57 149 41 108Z"/>
<path fill="#883c31" d="M61 68L55 22L87 47ZM160 47L193 22L185 68Z"/>
<path fill="#ff9c36" d="M68 80Q110 23 167 61Q135 46 119 83Q94 50 68 80"/>
<path fill="#fff7df" d="M41 108Q73 77 124 115Q171 77 206 108Q191 149 124 150Q57 149 41 108"/>
${[87,161].map(x=>`<ellipse cx="${x}" cy="89" rx="8" ry="11" fill="#36262a"/><circle cx="${x-2}" cy="85" r="3" fill="white"/><ellipse cx="${x+(x<120?-13:13)}" cy="110" rx="10" ry="5" fill="#ffb398"/>`).join('')}
<path fill="#382530" d="M113 108Q124 102 135 108Q124 128 113 108M109 122Q124 132 139 122Q125 148 109 122"/>
<path fill="#ff7972" d="M115 131Q124 125 133 131Q125 139 115 131"/>
`)
const use=(id,x,y,s=1)=>`<use href="#${id}" transform="translate(${x} ${y}) scale(${s})"/>`
document.querySelector('#park').innerHTML=`<svg width="100%" height="100%" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#87dafa"/><stop offset=".55" stop-color="#e2faf1"/></linearGradient>
<linearGradient id="grass" x2="0" y2="1"><stop stop-color="#b4e562"/><stop offset="1" stop-color="#66c577"/></linearGradient>
<g id="cloud" fill="#fff" opacity=".86"><path d="M0 50Q0 23 35 25C38 -14 106 -20 118 20Q158 8 165 40Q190 38 190 55H8Z"/></g>
<g id="tree"><rect x="-9" width="18" y="-114" height="119" rx="6" fill="#986039"/><path fill="#189877" d="M0 -238Q-20 -226 -75 -42Q0 -18 75 -42Q20 -226 0 -238"/><path fill="#3fb771" d="M0 -238Q-20 -226 -75 -42L-6 -76Z"/><path fill="#67cc70" d="M0 -238L-54 -107L0 -130Z"/></g>
<g id="bush"><circle r="52"/><circle cx="62" cy="23" r="51"/><circle cx="-59" cy="32" r="45"/></g>
<g id="flower"><path stroke="#369758" stroke-width="4" d="M0 0V23"/>${[0,72,144,216,288].map(a=>`<ellipse transform="rotate(${a})" cy="-8" rx="6" ry="8" fill="white"/>`).join('')}<circle r="6" fill="#ffbb20"/></g>
</defs>
<path fill="url(#sky)" d="M0 0H1440V900H0Z"/>
<circle cx="1170" cy="204" r="80" fill="#fff8b3" opacity=".42"/><circle cx="1170" cy="204" r="61" fill="#ffdf64"/>
${use('cloud',-55,183,1.45)+use('cloud',298,133,.63)+use('cloud',1202,215,1.44)+use('cloud',934,285,.65)+use('cloud',195,292,.81)}
<path fill="none" stroke="#5498aa" stroke-linecap="round" stroke-width="4" d="M974 167q10 -2 16 8q4 -12 15 -13m14 -18q8 0 12 6q4 -9 12 -9M385 241q9 0 14 7q4 -9 14 -9"/>
<path fill="#83d4c4" d="M0 315Q138 260 456 459Q736 302 942 439Q1214 261 1440 327V649H0Z"/>
<path fill="#64c692" d="M0 386Q210 318 617 498Q1000 371 1440 421V630H0Z"/>
<path fill="#94db6f" d="M0 436Q323 393 803 531Q1240 366 1440 395V690H0Z"/>
${[[225,470,.53],[152,474,.81],[44,501,1.37],[1108,477,.39],[1174,463,.64],[1370,480,1.22],[1260,471,.92]].map(a=>use('tree',...a)).join('')}
<g fill="#39af6a">${[0,128,1306,1430].map(x=>use('bush',x,500,1.32)).join('')}</g>
<path fill="url(#grass)" d="M0 532Q350 457 745 520Q1168 463 1440 517V900H0Z"/>
<path fill="#c7ee74" d="M0 551Q370 472 649 546Q209 520 0 626M1440 536Q1115 481 892 552Q1194 516 1440 615"/>
${Array.from({length:76},(_,i)=>`<path transform="translate(${i*193%1440} ${555+i*79%350})" fill="#48ab56" opacity=".45" d="M0 0l-7 -10 10 6 5 -15 1 15 9 -4 -6 8Z"/>`).join('')}
${[[83,579,.85],[128,563,.52],[1280,558,.75],[1344,569,1],[1234,582,.5],[202,802,.72],[1130,823,.6],[67,762,1],[1370,741,.8]].map(a=>use('flower',...a)).join('')}
<g fill="#269961">${use("bush",20,887,1.6)+use("bush",1400,894,1.8)}</g><g fill="#48b95f">${use("bush",129,917)+use("bush",1289,933)}</g></svg>`
