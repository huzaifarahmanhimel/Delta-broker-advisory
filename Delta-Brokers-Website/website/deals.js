const destinations=["https://www.deltabrokers.org/listings/confidential-two-established-event-centers-with-owned-real-estate-rio-grande-val-3f4d64","https://www.deltabrokers.org/listings/confidential-commercial-landscaping-grounds-maintenance-company-80-recurring-rev-8d97e6","https://www.deltabrokers.org/listings/confidential-decades-established-residential-brokerage-929k-gci-owner-will-finan-4fd9cb","https://www.deltabrokers.org/listings/confidential-two-store-specialty-beauty-retailer-with-premium-build-outs-south-t-7f3bd6","https://www.deltabrokers.org/listings/confidential-1-35m-four-software-platforms-29-verticals-full-ip-and-source-45a02a","https://www.deltabrokers.org/listings/high-growth-hemp-retail-store-revenue-73-yoy-chicago-metro","https://www.deltabrokers.org/listings/confidential-turnkey-indoor-golf-simulator-social-venue-southeast-us","https://www.deltabrokers.org/listings/turnkey-nail-eyebrow-threading-studio-rio-grande-valley","https://www.deltabrokers.org/listings/confidential-ready-built-event-venue-two-furnished-halls-rio-grande-valley","https://www.deltabrokers.org/listings/confidential-ready-built-lc-ms-ms-testing-lab-equipment-lab-suite-rio-grande-valley"]
const deals=[
['Two event centers','Rio Grande Valley, TX','Hospitality',6100000,'3.03 acres · Includes real estate'],
['Commercial landscaping','South Texas, TX','Services',4900000,'Includes facility · About 80% recurring revenue'],
['Residential brokerage','Rio Grande Valley, TX','Real estate',2250000,'Includes building · Seller financing'],
['Two beauty stores','South Texas, TX','Retail',1600000,'Specialty retail · Business only'],
['Four software platforms','Texas','Technology',1350000,'Source code and intellectual property'],
['Hemp retail store','Northwest Indiana, IN','Retail',1250000,'Asset sale · Inventory included'],
['Indoor golf venue','Georgia','Hospitality',895000,'Simulator and social space · Business only'],
['Nail and brow studio','Rio Grande Valley, TX','Services',225000,'Beauty services · Business only'],
['Furnished event venue','Rio Grande Valley, TX','Hospitality',225000,'Two halls · Business only'],
['Testing lab equipment','Rio Grande Valley, TX','Healthcare',225000,'Equipment only · Six-room laboratory']
].map(([title,area,industry,price,note],i)=>({title,area,industry,price,note,url:destinations[i]}))
const filters=$('#filters')
for(let key of ['area','industry']){
 for(let item of [...new Set(deals.map(d=>d[key]))].sort())filters.elements[key].add(new Option(item,item))
}
function render(){
 const {q,area,industry,price,order}=Object.fromEntries(new FormData(filters))
 let items=deals.filter(d=>(!area||d.area===area||area==='Texas'&&d.area.endsWith(', TX'))&&(!industry||d.industry===industry)&&(!price||d.price<=Number(price))&&q.toLowerCase().trim().split(/\s+/).every(w=>[d.title,d.area,d.area.endsWith(', TX')?'Texas':'',d.note,d.industry,d.url].join(' ').toLowerCase().includes(w)))
 if(order)items.sort((a,b)=>Number(order)*(a.price-b.price))
 $('#total').textContent=items.length+' '+(items.length===1?'opportunity':'opportunities')
 $('#results').innerHTML=items.map(d=>`<a class="deal" href="${d.url}" target="_blank" rel="noopener"><div><small>${d.industry} · ${d.area}</small><h3>${d.title}</h3><span>${d.note}</span></div><div><small>Asking price</small><strong>${money(d.price)}</strong></div><i>↗</i></a>`).join('')||'<p>No matches. Clear the filters or try another location.</p>'
}
filters.oninput=render;filters.onreset=()=>requestAnimationFrame(render);filters.onsubmit=e=>e.preventDefault();render()
