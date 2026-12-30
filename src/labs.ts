export const mean=(xs:number[])=>xs.reduce((a,b)=>a+b,0)/xs.length;
export function summary(xs:number[]) {
 if (!xs.length || xs.some(x=>!Number.isFinite(x))) throw Error('Expected finite observations');
 const ordered=[...xs].sort((a,b)=>a-b), n=xs.length, m=mean(xs);
 return {n,mean:m,median:n%2?ordered[(n-1)/2]:(ordered[n/2-1]+ordered[n/2])/2,
    sampleSD:n>1?Math.sqrt(xs.reduce((s,x)=>s+(x-m)**2,0)/(n-1)):null};
}
export function lineFit(points:[number,number][]) {
 if(points.length<2 || points.some(p=>p.some(x=>!Number.isFinite(x))))throw Error('Expected finite pairs');
 const mx=mean(points.map(p=>p[0])),my=mean(points.map(p=>p[1]));
 const sxx=points.reduce((s,[x])=>s+(x-mx)**2,0);
 if(!sxx)throw Error('Predictor must vary');
 const slope=points.reduce((s,[x,y])=>s+(x-mx)*(y-my),0)/sxx,intercept=my-slope*mx;
 return {slope,intercept,rmse:Math.sqrt(mean(points.map(([x,y])=>(y-intercept-slope*x)**2)))};
}
export function classify(scores:number[],labels:number[],threshold:number) {
 if(scores.length!==labels.length || scores.some(x=>!Number.isFinite(x)||x<0||x>1) || labels.some(y=>y!==0&&y!==1)|| threshold<0 ||threshold>1 ||!Number.isFinite(threshold))throw Error('Invalid classification input');
 let tp=0,fp=0,tn=0,fn=0;
 scores.forEach((s,i)=>{if(s>=threshold){if(labels[i])tp++;else fp++;}else{if(labels[i])fn++;else tn++;}});
 return {tp,fp,tn,fn,precision:tp+fp?tp/(tp+fp):null,recall:tp+fn?tp/(tp+fn):null};
}
export const sigmoid=(z:number)=>1/(1+Math.exp(-z));
export const triangle=(x:number,center:number,radius:number)=>{if(radius<=0)throw Error('Radius must be positive');return Math.max(0,1-Math.abs(x-center)/radius);};
export function attention(scores:number[],temperature:number) {
 if(!scores.length || temperature<=0||!Number.isFinite(temperature)||scores.some(s=>!Number.isFinite(s)))throw Error('Invalid inputs');
 const top=Math.max(...scores), e=scores.map(s=>Math.exp((s-top)/temperature)),total=e.reduce((a,b)=>a+b,0);
 return e.map(v=>v/total);
}
export const vector=(x:number,y:number,scale:number)=>[x*scale,y*scale] as const;
export function csv(rows:Record<string,string|number>[]) {
 if(!rows.length)return '';
 const keys=Object.keys(rows[0]),encode=(v:string|number)=>'"'+String(v).replaceAll('"','""')+'"';
 return [keys.map(encode).join(','),...rows.map(row=>keys.map(k=>encode(row[k])).join(','))].join('\r\n')+'\r\n';
}
