export function Portions({ valeur, onChange, pas = 1, min = pas, max, unite, label = 'Portions' }) {
  return (
    <div className="portions" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(Math.max(min, valeur - pas))} disabled={valeur <= min} aria-label={`Diminuer : ${label}`}>−</button>
      <output>{valeur}{unite && ` ${unite}`}</output>
      <button type="button" onClick={() => onChange(Math.min(max, valeur + pas))} disabled={valeur >= max} aria-label={`Augmenter : ${label}`}>+</button>
    </div>
  )
}

export function Liste({ label, valeur, onChange, options }) {
  return (
    <label className="champ">
      <span>{label}</span>
      <select value={valeur} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o.id} value={o.id}>{o.nom}</option>)}
      </select>
    </label>
  )
}

/** Cases à cocher présentées comme des pastilles. */
export function Pastilles({ legende, options, valeurs, onChange }) {
  const basculer = (id) => onChange(valeurs.includes(id) ? valeurs.filter((v) => v !== id) : [...valeurs, id])
  return (
    <fieldset>
      <legend>{legende}</legend>
      <div className="pastilles">
        {options.map((o) => (
          <label key={o.id}>
            <input type="checkbox" checked={valeurs.includes(o.id)} onChange={() => basculer(o.id)} />
            <span>{o.nom}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function Case({ coche, onChange, children, detail }) {
  return (
    <label className={coche ? 'case fait' : 'case'}>
      <input type="checkbox" checked={coche} onChange={onChange} />
      <span>{children}</span>
      {detail && <b>{detail}</b>}
    </label>
  )
}

export function Avis({ niveau = 'info', titre, children }) {
  return (
    <div className={`avis ${niveau}`}>
      <strong>{titre}</strong>
      {children && <div>{children}</div>}
    </div>
  )
}
