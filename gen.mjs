// LoadExport freight-config.json → açıq dataset (CSV+JSON). İşlət: node gen.mjs (app qovluğundan import edir)
import fs from 'fs'; import path from 'path';
const APP='/root/loadexport/app';
const { loadCities } = await import(APP+'/geo.mjs'); const { loadFreight } = await import(APP+'/seo.mjs');
const GEO = loadCities(APP); const F = loadFreight(APP, GEO); const C = GEO.C;
const vt='tent', w=F.CFG.vehicles[vt].full_t;
const rows = F.ROUTES.map(r => { const e = F.estimate(r.o, r.d, w, vt);
  return { slug:r.slug, from:C[r.o].name, from_country:C[r.o].cc, to:C[r.d].name, to_country:C[r.d].cc, road_km:e.road, sea_km:e.sea, caspian_ferry:e.ferry, border_crossings:e.borders, border_points:r.borders.join('; '), transit_days_min:e.days[0], transit_days_max:e.days[1], price_eur_min:e.price[0], price_eur_max:e.price[1], vehicle:'tent truck, full load '+w+' t', url:'https://loadexport.com/routes/'+r.slug }; });
const out = path.dirname(new URL(import.meta.url).pathname);
fs.writeFileSync(out+'/routes.json', JSON.stringify({ name:'Middle Corridor & Caucasus truck freight estimates', updated:F.CFG.updated, currency:'EUR', license:'CC BY 4.0', attribution:'LoadExport (loadexport.com), UltraTechAI OÜ', note:'Indicative planning estimates from public market rates, not quotes. Real prices come from carriers.', sources:F.CFG.sources, routes:rows }, null, 2));
const H = Object.keys(rows[0]); const q = v => /[",;\n]/.test(String(v)) ? '"'+String(v).replace(/"/g,'""')+'"' : v;
fs.writeFileSync(out+'/routes.csv', [H.join(','), ...rows.map(r => H.map(h => q(r[h])).join(','))].join('\n')+'\n');
console.log(rows.length, 'route');
