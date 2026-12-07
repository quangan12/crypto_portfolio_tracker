import fs from 'node:fs/promises';
const holdings=JSON.parse(await fs.readFile('data/holdings.json','utf8'));
if(!holdings.length){console.log('No holdings configured.');process.exit(0);}
const ids=[...new Set(holdings.map(x=>x.id))].join(',');
const response=await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(ids)}&vs_currencies=usd`);
if(!response.ok)throw new Error(`CoinGecko HTTP ${response.status}`);
const prices=await response.json();let total=0;
const report=holdings.map(h=>{const price=prices[h.id]?.usd;if(typeof price!=='number')return {...h,priceUSD:null,valueUSD:null};const value=h.amount*price;total+=value;return {...h,priceUSD:price,valueUSD:value};});
console.table(report);console.log(`Estimated total: $${total.toFixed(2)} USD`);
