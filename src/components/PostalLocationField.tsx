import { useEffect, useMemo, useState } from 'react';

const COUNTRY_CODES = ['AW','AF','AO','AI','AX','AL','AD','AE','AR','AM','AS','AQ','TF','AG','AU','AT','AZ','BI','BE','BJ','BQ','BF','BD','BG','BH','BS','BA','BL','BY','BZ','BM','BO','BR','BB','BN','BT','BV','BW','CF','CA','CC','CH','CL','CN','CI','CM','CD','CG','CK','CO','KM','CV','CR','CU','CW','CX','KY','CY','CZ','DE','DJ','DM','DK','DO','DZ','EC','EG','ER','EH','ES','EE','ET','FI','FJ','FK','FR','FO','FM','GA','GB','GE','GG','GH','GI','GN','GP','GM','GW','GQ','GR','GD','GL','GT','GF','GU','GY','HK','HM','HN','HR','HT','HU','ID','IM','IN','IO','IE','IR','IQ','IS','IL','IT','JM','JE','JO','JP','KZ','KE','KG','KH','KI','KN','KR','KW','LA','LB','LR','LY','LC','LI','LK','LS','LT','LU','LV','MO','MF','MA','MC','MD','MG','MV','MX','MH','MK','ML','MT','MM','ME','MN','MP','MZ','MR','MS','MQ','MU','MW','MY','YT','NA','NC','NE','NF','NG','NI','NU','NL','NO','NP','NR','NZ','OM','PK','PA','PN','PE','PH','PW','PG','PL','PR','KP','PT','PY','PS','PF','QA','RE','RO','RU','RW','SA','SD','SN','SG','GS','SH','SJ','SB','SL','SV','SM','SO','PM','RS','SS','ST','SR','SK','SI','SE','SZ','SX','SC','SY','TC','TD','TG','TH','TJ','TK','TM','TL','TO','TT','TN','TR','TV','TW','TZ','UG','UA','UM','UY','US','UZ','VA','VC','VE','VG','VI','VN','VU','WF','WS','YE','ZA','ZM','ZW'] as const;
const displayNames = new Intl.DisplayNames(['es'], { type: 'region' });
type Region = { name: string };
type Props = { value: string; onChange: (value: string) => void; country: string; onCountryChange: (value: string) => void; postalCode?: string; onPostalCodeChange?: (value: string) => void; label?: string; error?: string };

export function PostalLocationField({ onChange, country, onCountryChange, label = 'Ubicación', error }: Props) {
  const [regions, setRegions] = useState<Region[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [region, setRegion] = useState('');
  const [city, setCity] = useState('');
  const [loadingRegions, setLoadingRegions] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const countryName = useMemo(() => country ? displayNames.of(country) ?? country : '', [country]);

  useEffect(() => {
    setRegions([]); setCities([]); setRegion(''); setCity(''); setLookupError(''); onChange('');
    if (!country) return;
    let cancelled = false;
    setLoadingRegions(true);
    fetch('https://countriesnow.space/api/v0.1/countries/states', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ iso2: country }) })
      .then(r => r.json()).then(data => {
        if (cancelled) return;
        const list = (data?.data?.states ?? []).map((item: { name?: string }) => item.name).filter(Boolean) as string[];
        setRegions(list.map(name => ({ name })));
        if (!list.length) setLookupError('Este país no publica divisiones administrativas en el catálogo. Puedes escribirlas manualmente.');
      }).catch(() => { if (!cancelled) setLookupError('No se pudo cargar el catálogo regional. Puedes escribir la región y el municipio.'); })
      .finally(() => { if (!cancelled) setLoadingRegions(false); });
    return () => { cancelled = true; };
  }, [country]);

  useEffect(() => {
    setCities([]); setCity('');
    if (!country || !region) return;
    let cancelled = false;
    setLoadingCities(true);
    fetch('https://countriesnow.space/api/v0.1/countries/state/cities', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ iso2: country, state: region }) })
      .then(r => r.json()).then(data => { if (!cancelled) setCities((data?.data ?? []).filter((item: unknown): item is string => typeof item === 'string')); })
      .catch(() => { if (!cancelled) setLookupError('No se pudo cargar el listado de municipios. Puedes escribirlo manualmente.'); })
      .finally(() => { if (!cancelled) setLoadingCities(false); });
    return () => { cancelled = true; };
  }, [country, region]);

  const updateLocation = (nextCity: string, nextRegion = region) => {
    setCity(nextCity);
    onChange([nextCity, nextRegion, countryName].filter(Boolean).join(', '));
  };

  return <div className="form-field">
    <label className="form-label">{label} *</label>
    <div className="form-row">
      <div className="form-field">
        <label className="small muted">País</label>
        <select className="select" value={country} onChange={e => onCountryChange(e.target.value)} required>
          <option value="">Selecciona un país</option>
          {COUNTRY_CODES.map(code => <option key={code} value={code}>{displayNames.of(code) ?? code}</option>)}
        </select>
      </div>
      <div className="form-field">
        <label className="small muted">Estado / provincia / región</label>
        {regions.length ? <select className="select" value={region} onChange={e => { setRegion(e.target.value); setCity(''); onChange(''); }} required disabled={!country || loadingRegions}><option value="">{loadingRegions ? 'Cargando regiones…' : 'Selecciona una región'}</option>{regions.map(item => <option key={item.name} value={item.name}>{item.name}</option>)}</select> : <input className="input" value={region} onChange={e => { setRegion(e.target.value); setCity(''); onChange(''); }} placeholder="Escribe tu región" required disabled={!country || loadingRegions} />}
      </div>
    </div>
    <div className="form-field">
      <label className="small muted">Municipio / ciudad / condado</label>
      {cities.length ? <select className="select" value={city} onChange={e => updateLocation(e.target.value)} required disabled={!region || loadingCities}><option value="">{loadingCities ? 'Cargando municipios…' : 'Selecciona una localidad'}</option>{cities.map(item => <option key={item} value={item}>{item}</option>)}</select> : <input className="input" value={city} onChange={e => updateLocation(e.target.value)} placeholder="Escribe tu municipio o ciudad" required disabled={!region} />}
    </div>
    {lookupError && <span className="small muted" role="status">{lookupError}</span>}
    {error && <span className="field-error" role="alert">{error}</span>}
    <p className="small muted">No necesitas código postal. Elige el país, la región y tu localidad.</p>
  </div>;
}
