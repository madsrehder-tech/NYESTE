
const HF_URL = "https://huggingface.co/datasets/UrvishAhir1/Electric-Vehicle-Specs-Dataset-2025/resolve/main/Electric%20Vehicle%20Specs.csv";
let rows = [];

async function load(){
  const res = await fetch(HF_URL);
  const txt = await res.text();
  const lines = txt.split(/
/);
  const headers = lines[0].split(',');
  rows = lines.slice(1).map(line => {
    const c = line.split(',');
    let obj = {};
    headers.forEach((h,i)=> obj[h] = c[i]);
    return obj;
  });
}

function card(d){
  return `
  <h2>${d.brand || ''} ${d.model || ''}</h2>
  <img src='https://picsum.photos/seed/${encodeURIComponent(d.model)}/600/300'>
  <p>WLTP/Range: ${d.range_km || '?'} km</p>
  <p>Karrosseri: ${d.car_body_type || '?'}</p>
  <p>AC: ${d.charge_power || '?'} kW</p>
  <p>DC: ${d.fast_charging_power_kw_dc || '?'} kW</p>
  <p>Pris: —</p>
  <p>Vægt: ${d.weight_kg || '?'} kg</p>
  `;
}

async function pick(){
  if(!rows.length) await load();
  const d = rows[Math.floor(Math.random()*rows.length)];
  document.getElementById('card').innerHTML = card(d);
}

window.onload = pick;
document.getElementById('newBtn').onclick = pick;
