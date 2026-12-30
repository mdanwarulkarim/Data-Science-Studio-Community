// Independently simulated teaching records, edition 1. Only the generated rows
// are dedicated to CC0 1.0 https://creativecommons.org/publicdomain/zero/1.0/
// Historical identifiers remain stable for bookmarks. No external rows are read.
export const practiceNames: Record<string,[string,string]> = {
 'diabetes-progression':['Metabolic score','বিপাক স্কোর'],
 'titanic-survival':['Ferry evacuation','ফেরি উদ্ধার'],
 'california-housing':['District housing','এলাকার বাড়ি'],
 'mall-customers':['Shopping patterns','কেনাকাটার ধরন'],
 'feature-compression':['Subject scores','বিষয়ের নম্বর']
};
type Row = Record<string, string | number>;
export function practiceRows(key:string): Row[] {
 let seed=key==='mall-customers' ? 214888 : 1234567;
 for(const c of key) seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0;
 const rand=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
 const int=(lo:number,hi:number)=>lo+Math.floor(rand()*(hi-lo+1));
 const dec=(a:number)=>Math.round(a*10)/10;
 const build=(n:number,fn:(i:number)=>Row)=>Array.from({length:n},(_,i)=>fn(i));
 switch(key) {
 case 'diabetes-progression': return build(72,()=>{
   const age=int(22,78), bmi=int(175,392)/10, blood_pressure=int(75,126), s1_cholesterol=int(121,252);
   const progression=Math.round(55+5*(bmi-17)+1.8*(blood_pressure-75)+.33*age+int(-26,26));
   return {age,bmi,blood_pressure,s1_cholesterol,progression};
 });
 case 'titanic-survival': return build(80,()=>{
   const pclass=int(1,3), age=int(6,76), sex_encoded=int(0,1), fare_price=dec(8+(3-pclass)*32+rand()*27);
   const survived=rand()<.78-.22*(pclass-1)+(age < 18 ? .12 : 0)?'Yes':'No';
   return {pclass,age,sex_encoded,fare_price,survived};
 });
 case 'california-housing': return build(80,()=>{
   const median_income=int(12,104)/10,house_age=int(1,62),avg_rooms=int(28,87)/10,population=int(300,5800);
   const median_house_value=Math.round(55+34*median_income+10*avg_rooms-house_age+int(-38,38));
   return {median_income,house_age,avg_rooms,population,median_house_value};
 });
 case 'mall-customers': return build(60,i=>{
   const [a,b,c]=[[24,31,3],[49,79,9],[86,38,5],[95,84,11]][i%4];
   return {annual_income:a+int(-10,10),spending_score:b+int(-13,13),visit_ratio:c+int(-2,2)};
 });
 case 'feature-compression': return build(60,()=>{
   const base=int(43,83), tilt=int(-10,10),mark=(d:number)=>base+d+int(-5,5);
   return {math:mark(tilt),science:mark(tilt),reading:mark(-tilt),writing:mark(-tilt)};
 });
 case 'mini-house': return build(14,()=>{
   const sqft=int(6,32)*100,bedrooms=int(1,5),age_years=int(1,35),transit_score=int(10,95);
   return {sqft,bedrooms,age_years,transit_score,price_k:Math.round(sqft*.14+18*bedrooms+transit_score-age_years)};
 });
 case 'mini-flowers': return build(12,i=>{
   const k=i%3;
   return {sepal_length:dec(4.6+k+rand()),sepal_width:dec(2.6+rand()),petal_length:dec(1.2+k*2+rand()),petal_width:dec(.1+.8*k+.4*rand()),species:['setosa','versicolor','virginica'][k]};
 });
 case 'mini-retail': return build(12,i=>({annual_income_k:18+20*(i%3)+int(1,12),spending_score:12+26*(i%3)+int(1,14),visit_frequency:int(1,8)}));
 case 'mini-study': return build(8,i=>({hours_studied:1+i,attendance_pct:int(60,99),practice_tests:int(1,4),exam_score:39+7*i+int(-4,4)}));
 default: throw Error('Unknown practice table: '+key);
 }
}
