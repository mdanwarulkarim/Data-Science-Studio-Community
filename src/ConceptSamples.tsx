import {diagram} from "./CardDiagrams";
import React from 'react';

// The directory uses a navy illustration panel in both themes.
const mint='#61f3ce', sky='#89caff', gold='#ffcf70', white='#f3f7ff', lilac='#c2acff', axis='#91a5c8';
const line=(d:string,color=axis,width=2,dash?:string)=><path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash}/>;
const dot=(x:number,y:number,c=white,r=5)=><circle cx={x} cy={y} r={r} fill={c}/>;
const label=(x:number,y:number,s:string,c=white)=><text x={x} y={y} fill={c} textAnchor="middle" fontWeight="650" fontSize="16">{s}</text>;
const arrow=(x:number,y:number,u:number,v:number,c=mint,w=3)=><g transform={`translate(${x} ${y}) rotate(${Math.atan2(v-y,u-x)*180/Math.PI})`}>
 {line('M0 0H'+(Math.hypot(u-x,v-y)-5),c,w)}
 <path transform={`translate(${Math.hypot(u-x,v-y)} 0)`} d="M0 0L-12 -6V6Z" fill={c}/>
</g>;
const box=(x:number,y:number,w:number,h:number,c:string)=><rect x={x} y={y} width={w} height={h} rx="6" fill={c} fillOpacity=".13" stroke={c} strokeWidth="2"/>;
function matrix(transpose:boolean){
 return <g transform={transpose?'translate(163 32)':'translate(26 44)'}>
 {[1,2,3,4,5,6].map((v,i)=>{
  const r=Math.floor(i/3),c=i%3;
  return <g key={v}>{label((transpose?r:c)*25+12,(transpose?c:r)*25+17,String(v),r?gold:mint)}</g>
 })}
 {line(transpose?'M3 -4H-5V78H3M47 -4H55V78H47':'M3 -4H-5V53H3M72 -4H80V53H72',white)}
 </g>
}
// Same quadratic loss and radius for both constraints. The nearest point
// to (72,30) lies on the L1 corner since 72-40 > 30.
function penalty(lasso:boolean){
 const x=102+40*72/78,y=65-40*30/78;
 return <g transform="translate(0 10)">{line('M16 65H228M102 108V4')}
 <circle cx="174" cy="35" r={lasso?Math.hypot(32,30):38} fill="none" stroke={gold} strokeDasharray="5 4" strokeWidth="2"/>
 {line('M174 35L'+(lasso?'142 65':x+' '+y),gold)}
 {dot(174,35,gold,4)}
 <g stroke={mint} strokeWidth="3" fill={mint} fillOpacity=".13">{lasso?<path d="M102 25L142 65L102 105L62 65Z"/>:<circle cx="102" cy="65" r="40"/>}</g>
 {dot(lasso?142:x,lasso?65:y)}{label(31,30,lasso?'L1':'L2',mint)}{label(198,101,lasso?'β₂ = 0':'β₂ ≠ 0')}
 </g>
}
const bell=Array.from({length:81},(_,i)=>[20+2.5*i,91-72*Math.exp(-((i-40)**2)/288)]);
type Sample=[string,string,()=>React.ReactNode];
const samples:Record<string,Sample>={
 '#math/topic/5/2':['Same origin. −2v reverses v and doubles its length.','একই বিন্দু থেকে −2v বিপরীত দিকে যায়। এর দৈর্ঘ্য v-এর দ্বিগুণ।',()=> <>
 {line('M15 50H224M145 10V108')}{line('M195 50V26M45 50V98',axis,2,'3 5')}
 {arrow(145,50,195,26,mint,5)}{arrow(145,50,45,98,gold,5)}{dot(145,50)}{label(209,28,'v',mint)}{label(44,77,'−2v',gold)}
 </>],
 '#math/topic/10/2':['Transpose a 2 × 3 matrix. Each colored row becomes a column.','2 × 3 Matrix-এর প্রতিটি রঙিন সারি Transpose করলে কলাম হয়।',()=> <>
 {matrix(false)}{matrix(true)}{label(63,28,'A')}{label(188,21,'Aᵀ')}{arrow(114,68,148,68,lilac)}
 </>],
 '#statistics/topic/28/2':['A normal density centered at μ. The band spans one standard deviation on each side.','Normal distribution-এর কেন্দ্রে μ। রঙিন অংশ দুই পাশে এক Standard Deviation পর্যন্ত বিস্তৃত।',()=> <>
 <path d={'M90 91L'+bell.slice(28,53).join(' ')+'V91Z'} fill={mint} opacity=".25"/>
 {line('M15 91H225')}{line('M90 91V47M150 91V47M120 91V19',sky,2,'4 4')}{line('M'+bell.join(' '),mint,3.5)}
 {label(90,111,'μ−σ')}{label(120,111,'μ',mint)}{label(150,111,'μ+σ')}
 </>],
 '#statistics/topic/37/2':['Four sample intervals. Three cover the fixed μ. The dashed one misses it.','চারটি নমুনার তিনটি Confidence Interval-এ আসল গড় μ আছে। ভাঙা রেখারটিতে নেই।',()=> <>
 {label(121,17,'μ')}{line('M121 23V115',white,2,'3 4')}
 {[94,145,64,132].map((x,i)=>{const y=31+i*24,c=i===2?gold:mint;return <g key={x}>{line(`M${x-39} ${y}h78m0 -6v12m-78 -12v12`,c,3,i===2?'6 3':undefined)}{dot(x,y,c)}</g>})}
 </>],
 '#regression/topic/43/2':['Ridge. The loss contour touches the L2 circle off the axis. Both coefficients survive.','Ridge-এ Loss-এর রেখা L2 বৃত্তকে অক্ষের বাইরে ছুঁয়েছে। এখানে দুটি সহগই শূন্য থেকে আলাদা।',()=>penalty(false)],
 '#regression/topic/44/2':['Lasso. The same target meets an L1 corner at β₂ = 0.','একই লক্ষ্য ধরে Lasso ব্যবহার করলে সমাধানটি L1-এর কোণায় আসে। এখানে β₂ = 0।',()=>penalty(true)],
 '#algorithm/decision-tree/visual':['Split at 5. A value equal to 5 follows the left branch to A.','x-এর মান 5 বা কম হলে বাঁ দিকে A, বেশি হলে ডান দিকে B।',()=> <>
 {line('M120 38L53 84',mint,3)}{line('M120 38L187 84',gold,3)}
 {box(80,7,80,31,lilac)}{label(120,28,'x ≤ 5?')}{label(53,57,'Yes',mint)}{label(187,57,'No',gold)}
 {box(26,84,54,29,mint)}{box(160,84,54,29,gold)}{label(53,104,'A')}{label(187,104,'B')}
 </>],
 '#algorithm/kmeans/visual':['Crosses mark cluster means. Points on the dashed boundary are equally far from both means.','ক্রস দুটি Cluster-এর গড় অবস্থান দেখায়। ভাঙা রেখার প্রতিটি বিন্দু দুই কেন্দ্র থেকে সমান দূরে।',()=> <>
 {line('M120 8V112',white,2,'5 5')}
 {[68,172].map((x,i)=><g key={x}>
 {[[30,8],[-30,-8],[16,-27],[-16,27],[9,18],[-9,-18],[39,-18],[-39,18]].map(([u,v])=><g key={u}>{line(`M${x} 60l${u} ${i?-v:v}`,axis,1.4)}{dot(x+u,60+(i?-v:v),i?gold:mint)}</g>)}
 {line(`M${x-7} 53l14 14m0 -14l-14 14`,white,4)}</g>)}
 </>],
 '#dl/topic/39/2':['One shared 2 × 2 diagonal kernel. The two highlighted patches give 1 + 1 = 2 and 0 + 1 = 1.','একই 2 × 2 Kernel দুই জায়গায় বসান। মূল কর্ণের মান যোগ করলে প্রথমবার 1 + 1 = 2, পরের বার 0 + 1 = 1।',()=> <>
 {box(9,9,48,48,mint)}{box(57,57,48,48,gold)}
 {'1001011001011011'.split('').map((v,i)=><g key={i}>{label(21+i%4*24,27+Math.floor(i/4)*24,v)}</g>)}
 {line('M58 14H149V31M106 99H149V82',sky)}
 {box(126,34,46,46,lilac)}{label(139,52,'1')}{label(159,52,'0')}{label(139,73,'0')}{label(159,73,'1')}
 {arrow(174,51,202,28,mint)}{arrow(174,65,202,88,gold)}{label(216,29,'2',mint)}{label(216,99,'1',gold)}
 </>],
 '#dl/topic/43/2':['An unrolled RNN carries the hidden state forward and reads a new input each step.','RNN প্রতি ধাপে আগের Hidden State আর নতুন ইনপুট একসঙ্গে নেয়।',()=> <>
 {[44,120,196].map((x,i)=><g key={x}>{box(x-25,19,50,34,lilac)}{label(x,42,['h₁','h₂','h₃'][i])}{arrow(x,87,x,56)}{label(x,106,['x₁','x₂','x₃'][i],mint)}{i<2&&arrow(x+26,36,x+50,36,gold)}</g>)}
 </>],
 '#fuzzy/topic/1/2':['Membership rises to 1 at 2 for the triangle and stays at 1 from 4 to 6 for the trapezoid.','ত্রিভুজে 2-এ Membership 1 হয়। ট্রাপিজিয়ামে 4 থেকে 6 পর্যন্ত তা 1 থাকে।',()=> <>
 {line('M25 12V90H228')}{line('M25 24H169M73 24V90M121 24V90M169 24V90',axis,1.5,'4 4')}
 {line('M25 90L73 24L121 90',mint,3.5)}{line('M73 90L121 24H169L217 90',gold,3.5)}
 {label(11,29,'1')}{[0,2,4,6,8].map(v=><g key={v}>{label(25+v*24,110,String(v))}</g>)}
 </>],
 '#transformers':['One query attends to three tokens. The weights 0.2, 0.6 and 0.2 sum to 1.','একটি Query তিনটি Token-কে আলাদা গুরুত্ব দেয়। ওজনগুলোর যোগফল 0.2 + 0.6 + 0.2 = 1।',()=> <>
 {box(91,7,58,27,lilac)}{label(120,26,'Q')}
 {[35,120,205].map((x,i)=><g key={i}>{arrow(120,36,x,86,i===1?mint:sky,i===1?6:2)}{label([43,145,197][i],i===1?76:57,i===1?'0.6':'0.2',i===1?mint:sky)}{box(x-29,87,58,27,i===1?mint:sky)}{label(x,106,['the','red','bus'][i])}</g>)}
 </>]
};
export function sampleFor(route:string,lang:'en'|'bn'){
 const entry=samples[route];
 if(!entry)return diagram(route,lang);
 const description=entry[lang==='bn'?1:0];
 return <svg data-sample={route} viewBox="0 0 240 120" role="img" aria-label={description} lang={lang} strokeLinecap="round" strokeLinejoin="round"><title>{description}</title>{entry[2]()}</svg>;
}
