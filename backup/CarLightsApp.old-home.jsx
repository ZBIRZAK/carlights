import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Car, Circle, CloudFog, Lightbulb, Package, Search, ShieldCheck, Sun } from 'lucide-react';
import './CarLightsApp.css';
import './VehicleFilter.css';
import './RightBrandRail.css';
import './SelectionFlow.css';
import './AssetMedia.css';
import './LightProductPage.css';
import './SimpleProductCatalog.css';
import heroImage from './assets/web/hero-headlight-pexels.jpg';
import headlampImage from './assets/web/headlamp-pexels.jpg';
import taillightImage from './assets/web/taillight-pexels.jpg';
import rainLightImage from './assets/web/rain-light-pexels.jpg';
import audiLogo from './images/audi.png';
import bmwLogo from './images/bmw.png';
import hyundaiLogo from './images/hyundai.png';
import mercedesLogo from './images/mercedes.png';
import nissanLogo from './images/nissan.png';
import renaultLogo from './images/renault.png';
import toyotaLogo from './images/toyota.png';
import volkswagenLogo from './images/volkswagen.png';

const brands = ['Audi', 'BMW', 'Dacia', 'Hyundai', 'Mercedes', 'Nissan', 'Renault', 'Toyota', 'Volkswagen'];
const brandLogos = { Audi: audiLogo, BMW: bmwLogo, Hyundai: hyundaiLogo, Mercedes: mercedesLogo, Nissan: nissanLogo, Renault: renaultLogo, Toyota: toyotaLogo, Volkswagen: volkswagenLogo };
const models = { Audi: ['A3', 'A4', 'Q3', 'Q5'], BMW: ['Serie 3', 'Serie 5', 'X3', 'X5'], Dacia: ['Duster', 'Sandero', 'Logan', 'Jogger'], Hyundai: ['i20', 'i30', 'Tucson', 'Kona'], Mercedes: ['Classe A', 'Classe C', 'GLA', 'GLC'], Nissan: ['Juke', 'Qashqai', 'X-Trail'], Renault: ['Clio', 'Megane', 'Captur', 'Kangoo'], Toyota: ['Yaris', 'Corolla', 'RAV4'], Volkswagen: ['Golf', 'Polo', 'Tiguan', 'Passat'] };
const categories = [
  { id: 'headlamp', label: 'Phare avant', note: 'Halogene, Xenon ou LED', icon: 'headlamp' },
  { id: 'rear', label: 'Feu arriere', note: 'Position, stop et recul', icon: 'rear' },
  { id: 'fog', label: 'Antibrouillard', note: 'Avant et arriere', icon: 'fog' },
  { id: 'signal', label: 'Clignotant', note: 'Standard ou dynamique', icon: 'signal' },
];
const categoryImages = { headlamp: headlampImage, rear: taillightImage, fog: rainLightImage, signal: heroImage };

function Icon({ name, size = 24 }) {
  const icons = { search: Search, car: Car, headlamp: Sun, rear: Circle, fog: CloudFog, signal: ArrowRight, shield: ShieldCheck, box: Package, light: Lightbulb };
  const Component = icons[name] || Lightbulb;
  return <Component size={size} strokeWidth={1.7} aria-hidden="true" />;
}

function SelectionFlow({ view, brand, model, year, category, setCategory, onModel, onYear, onProduct, onBack, onHome }) {
  const activeCategory = categories.find(item => item.id === category) || categories[0];
  const [side, setSide] = useState('Conducteur');
  const [technology, setTechnology] = useState('LED');
  const [temperature, setTemperature] = useState('6000K');
  const [previewImage, setPreviewImage] = useState(categoryImages[category] || headlampImage);
  useEffect(() => { setPreviewImage(categoryImages[category] || headlampImage); }, [category]);
  const step = view === 'models' ? 1 : view === 'years' ? 2 : 3;
  return (
    <main className="selection-page">
      <div className="selection-topline">
        <button type="button" onClick={onBack}>← Retour</button>
        <div className="selection-progress"><span className={step >= 1 ? 'done' : ''}>1</span><i/><span className={step >= 2 ? 'done' : ''}>2</span><i/><span className={step >= 3 ? 'done' : ''}>3</span></div>
        <button type="button" onClick={onHome}>Accueil</button>
      </div>
      <header className="selection-heading">
        <div className="selection-brand-mark">{brandLogos[brand] ? <img src={brandLogos[brand]} alt={brand} /> : <span>{brand.slice(0, 2).toUpperCase()}</span>}</div>
        <h1>{view === 'models' ? 'Modele' : view === 'years' ? 'Annee' : view === 'catalog' ? 'Produit' : activeCategory.label}</h1>
      </header>

      {view === 'models' && <div className="model-choice-grid">{(models[brand] || []).map((item,index) => <button key={item} onClick={() => onModel(item)}><span>{String(index + 1).padStart(2, '0')}</span><Icon name="car" size={29}/><b>{item}</b><i>→</i></button>)}</div>}

      {view === 'years' && <div className="year-choice-grid">{Array.from({length:18},(_,i)=>2026-i).map(item => <button key={item} onClick={() => onYear(String(item))}><span>{item}</span><small>{item >= 2021 ? 'Generation recente' : item >= 2015 ? 'Generation precedente' : 'Ancienne generation'}</small><i>→</i></button>)}</div>}

      {view === 'catalog' && <div className="simple-product-catalog">{categories.map((item,index) => <button type="button" key={item.id} onClick={() => onProduct(item)}><div className="catalog-product-image"><img src={categoryImages[item.id]} alt={item.label}/><span>0{index + 1}</span></div><div className="catalog-product-copy"><span><b>{item.label}</b><small>{item.note}</small></span><em>Ouvrir →</em></div></button>)}</div>}

      {view === 'product' && <div className="light-product-layout">
        <aside className="light-preview-panel">
          <div className="light-preview-main"><img src={previewImage} alt={`${activeCategory.label} pour ${brand} ${model}`}/><button type="button" aria-label="Agrandir l'image">↗</button><span>PHOTO PRODUIT</span></div>
          <div className="light-thumbnails">{Object.entries(categoryImages).map(([key,image]) => <button type="button" key={key} className={previewImage===image?'active':''} onClick={()=>setPreviewImage(image)}><img src={image} alt=""/></button>)}</div>
          <div className="preview-vehicle"><div className="selection-brand-mark">{brandLogos[brand] ? <img src={brandLogos[brand]} alt={brand}/> : <span>{brand.slice(0,2).toUpperCase()}</span>}</div><div><small>VEHICULE SELECTIONNE</small><b>{brand} {model}</b><span>{year}</span></div></div>
        </aside>

        <section className="light-config-panel">
          <div className="config-title"><p>CONFIGURATION PRODUIT</p><h2>{activeCategory.label}</h2><span>{activeCategory.note}</span></div>
          <div className="light-config-group"><div className="config-group-heading"><span>01</span><div><h3>Position sur le vehicule</h3><p>Selectionnez le cote concerne.</p></div></div><div className="light-option-grid three">{['Conducteur','Passager','Les deux'].map(item => <button type="button" key={item} className={side===item?'active':''} onClick={()=>setSide(item)}><Icon name="car" size={25}/><b>{item}</b><small>{item==='Les deux'?'Paire complete':'Une seule piece'}</small></button>)}</div></div>
          <div className="light-config-group"><div className="config-group-heading"><span>02</span><div><h3>Technologie</h3><p>Choisissez la technologie de votre montage actuel.</p></div></div><div className="light-option-grid three">{['Halogene','LED','Xenon'].map(item => <button type="button" key={item} className={technology===item?'active':''} onClick={()=>setTechnology(item)}><Icon name="light" size={25}/><b>{item}</b><small>{item==='LED'?'Faible consommation':item==='Xenon'?'Haute intensite':'Montage standard'}</small></button>)}</div></div>
          <div className="light-config-group"><div className="config-group-heading"><span>03</span><div><h3>Temperature de couleur</h3><p>Aspect de la lumiere emise.</p></div></div><div className="temperature-options">{['4300K','5000K','6000K'].map(item => <button type="button" key={item} className={temperature===item?'active':''} onClick={()=>setTemperature(item)}><span className={`temperature-dot temp-${item}`}/><b>{item}</b></button>)}</div></div>
          <div className="light-product-actions"><div><small>VOTRE CONFIGURATION</small><b>{activeCategory.label} · {side} · {technology} · {temperature}</b><span>{brand} {model} ({year})</span></div><button type="button" className="secondary-product-action">Continuer mes achats</button><button type="button" className="primary-product-action">Demander le prix <span>→</span></button></div>
        </section>
      </div>}
    </main>
  );
}

function App() {
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [category, setCategory] = useState('headlamp');
  const [sent, setSent] = useState(false);
  const [view, setView] = useState('home');
  const availableModels = useMemo(() => models[brand] || [], [brand]);
  const ready = brand && model && year;

  const startFinder = () => document.querySelector('#finder')?.scrollIntoView({ behavior: 'smooth' });
  const selectBrand = (item) => {
    setBrand(item);
    setModel('');
    setYear('');
    setSent(false);
    setView('models');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const goHome = () => { setView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const submit = (event) => { event.preventDefault(); if (ready) setSent(true); };

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand-lockup" href="#top" onClick={goHome} aria-label="Car Lights accueil"><span className="brand-beam"><i/><i/><i/></span><span><b>CAR</b>LIGHTS<small>PIECES D'ECLAIRAGE AUTO</small></span></a>
        <nav aria-label="Navigation principale"><a href="#finder">Trouver une piece</a><a href="#families">Nos produits</a><a href="#service">Pourquoi nous</a></nav>
      </header>

      <aside className="brand-rail" aria-label="Selection rapide par marque">
        <div className="brand-rail-label"><span>MARQUES</span><b>{brands.length.toString().padStart(2, '0')}</b></div>
        <div className="brand-rail-scroll">
          {brands.map((item) => (
            <button
              key={item}
              type="button"
              className={brand === item ? 'rail-brand active' : 'rail-brand'}
              onClick={() => selectBrand(item)}
              aria-label={`Choisir ${item}`}
              title={item}
            >
              {brandLogos[item] ? <img src={brandLogos[item]} alt="" aria-hidden="true" /> : <span>{item.slice(0, 2).toUpperCase()}</span>}
              <small>{item}</small>
            </button>
          ))}
        </div>
        <button className="rail-search" type="button" onClick={startFinder} aria-label="Ouvrir le filtre"><Icon name="search" size={19}/></button>
      </aside>

      {view !== 'home' ? <SelectionFlow view={view} brand={brand} model={model} year={year} category={category} setCategory={setCategory} onModel={(item) => { setModel(item); setYear(''); setView('years'); window.scrollTo(0, 0); }} onYear={(item) => { setYear(item); setView('catalog'); window.scrollTo(0, 0); }} onProduct={(item) => { setCategory(item.id); setView('product'); window.scrollTo(0, 0); }} onBack={() => { if (view === 'product') setView('catalog'); else if (view === 'catalog') setView('years'); else if (view === 'years') setView('models'); else goHome(); }} onHome={goHome} /> : <main id="top">
        <section className="hero">
          <img className="hero-image" src={heroImage} alt="Phare LED allume sur une voiture moderne en studio" />
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow"><span/>ECLAIRAGE AUTOMOBILE</p>
            <h1>La bonne lumiere.<br/>Pour la bonne voiture.</h1>
            <p className="hero-lead">Identifiez vos phares et feux compatibles en moins d'une minute. Une selection claire, sans reference technique compliquee.</p>
            <div className="hero-actions"><button className="button button-primary" onClick={startFinder}>Trouver ma piece <span>→</span></button><a className="text-link" href="#families">Voir les categories</a></div>
            <dl className="hero-proof"><div><dt>9</dt><dd>marques populaires</dd></div><div><dt>4</dt><dd>familles d'eclairage</dd></div><div><dt>100%</dt><dd>demo statique</dd></div></dl>
          </div>
          <div className="hero-index" aria-hidden="true">01 / LIGHT SYSTEM</div>
        </section>

        <section className="finder" id="finder">
          <div className="section-intro"><p className="eyebrow dark"><span/>COMPATIBILITE</p><h2>Quel vehicule conduisez-vous&nbsp;?</h2><p>Trois informations suffisent pour preparer une selection adaptee.</p></div>
          <form className="vehicle-filter" onSubmit={submit}>
            <div className="filter-step brand-step">
              <div className="filter-step-head"><span>01</span><div><b>Marque</b><small>Depuis le selecteur vertical</small></div></div>
              {brand ? (
                <div className="selected-brand"><span>{brand.slice(0, 2).toUpperCase()}</span><div><small>MARQUE SELECTIONNEE</small><b>{brand}</b></div><button type="button" onClick={() => { setBrand(''); setModel(''); setYear(''); }}>Changer</button></div>
              ) : (
                <button className="empty-brand" type="button" onClick={() => document.querySelector('.brand-rail-scroll button')?.focus()}><Icon name="car"/><span><b>Choisissez une marque</b><small>Utilisez le rail a droite de l'ecran</small></span><i>→</i></button>
              )}
            </div>

            <div className="filter-step model-step">
              <div className="filter-step-head"><span>02</span><div><b>Modele</b><small>{brand ? `Modeles ${brand}` : 'Apres la marque'}</small></div></div>
              <label className="model-select" htmlFor="model"><Icon name="car" size={20}/><select id="model" value={model} disabled={!brand} onChange={e => { setModel(e.target.value); setYear(''); setSent(false); }}><option value="">{brand ? 'Selectionner le modele' : 'Marque requise'}</option>{availableModels.map(item => <option key={item}>{item}</option>)}</select><span>⌄</span></label>
            </div>

            <div className="filter-step year-step">
              <div className="filter-step-head"><span>03</span><div><b>Annee</b><small>{model ? `Mise en circulation de votre ${model}` : 'Apres le modele'}</small></div></div>
              <div className="year-grid" aria-label="Choisir l'annee">
                {Array.from({length:18},(_,i)=>2026-i).map(item => <button type="button" key={item} disabled={!model} className={Number(year)===item?'active':''} onClick={() => { setYear(String(item)); setSent(false); }}>{item}</button>)}
              </div>
            </div>

            <div className="filter-footer"><div><span className={brand?'done':''}>1</span><i/><span className={model?'done':''}>2</span><i/><span className={year?'done':''}>3</span></div><p>{ready ? `${brand} ${model} · ${year}` : 'Completez les 3 etapes'}</p><button className="finder-submit" disabled={!ready}><Icon name="search" size={19}/>Verifier la compatibilite</button></div>
          </form>
          {sent && <div className="result-strip" role="status"><span><Icon name="shield" size={21}/></span><div><b>Selection prete pour {brand} {model} ({year})</b><p>Choisissez maintenant le type d'eclairage ci-dessous. Cette demonstration n'envoie aucune donnee.</p></div><a href="#families">Continuer <span>→</span></a></div>}
        </section>

        <section className="families" id="families">
          <div className="families-heading"><div><p className="eyebrow dark"><span/>CATALOGUE</p><h2>Choisissez la zone a remplacer</h2></div><p>Une gamme structuree par fonction, pas par jargon. Selectionnez une famille pour afficher son usage.</p></div>
          <div className="category-layout">
            <div className="category-list">{categories.map((item,index)=><button key={item.id} className={category===item.id?'category-row active':'category-row'} onClick={()=>setCategory(item.id)}><span className="category-number">0{index+1}</span><span className="category-icon"><Icon name={item.icon} size={31}/></span><span className="category-name"><b>{item.label}</b><small>{item.note}</small></span><span className="category-arrow">↗</span></button>)}</div>
            <aside className="category-detail">
              <div className="category-photo"><img src={categoryImages[category]} alt={categories.find(x=>x.id===category)?.label}/><span><Icon name={categories.find(x=>x.id===category)?.icon} size={34}/></span></div>
              <p>SELECTION ACTIVE</p><h3>{categories.find(x=>x.id===category)?.label}</h3><p>{categories.find(x=>x.id===category)?.note}. Disponible selon la finition et l'annee du vehicule.</p><button className="button button-light" onClick={startFinder}>Configurer cette piece <span>→</span></button>
            </aside>
          </div>
        </section>

        <section className="service" id="service">
          <div className="service-title"><p className="eyebrow dark"><span/>NOTRE METHODE</p><h2>De la visibilite,<br/>sans zone d'ombre.</h2></div>
          <div className="service-points"><article><Icon name="shield"/><b>Compatibilite d'abord</b><p>Le vehicule, l'annee et la position guident chaque selection.</p></article><article><Icon name="light"/><b>Technologie lisible</b><p>LED, Xenon et halogene expliques avec des mots simples.</p></article><article><Icon name="box"/><b>Demonstration honnete</b><p>Donnees locales uniquement, sans compte ni base de donnees.</p></article></div>
        </section>
      </main>}
      <footer><a className="brand-lockup inverse" href="#top"><span className="brand-beam"><i/><i/><i/></span><span><b>CAR</b>LIGHTS</span></a><p>Prototype statique pour validation client · Casablanca</p><a href="#top">Retour en haut ↑</a></footer>
    </div>
  );
}

export default App;
