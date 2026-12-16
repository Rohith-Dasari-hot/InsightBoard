import { useState } from 'react'
import Modal from './Modal.jsx'
import Button from './Button.jsx'

// fields: [{ name, label, type: 'text'|'email'|'number'|'select', options, required, min }]
export default function FormModal({ title, fields, initial, onSubmit, onClose, submitLabel = 'Save' }) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    fields.forEach((f) => {
      const v = values[f.name]
      if (f.required && (v === '' || v === undefined || v === null)) e[f.name] = `${f.label} is required`
      else if (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) e[f.name] = 'Enter a valid email address'
      else if (f.type === 'number' && (Number.isNaN(Number(v)) || Number(v) < (f.min ?? 0))) e[f.name] = `${f.label} must be ${f.min ?? 0} or more`
    })
    setErrors(e)
    return !Object.keys(e).length
  }

  const submit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    const out = { ...values }
    fields.forEach((f) => { if (f.type === 'number') out[f.name] = Number(out[f.name]) })
    onSubmit(out)
    onClose()
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={submit} noValidate className="space-y-4">
        {fields.map((f) => (
          <div key={f.name}>
            <label className="label" htmlFor={f.name}>{f.label}</label>
            {f.type === 'select' ? (
              <select id={f.name} className="input" value={values[f.name]} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input id={f.name} className="input" type={f.type} min={f.min} value={values[f.name]} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })} />
            )}
            {errors[f.name] && <p className="mt-1 text-xs text-red-600">{errors[f.name]}</p>}
          </div>
        ))}
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">{submitLabel}</Button>
        </div>
      </form>
    </Modal>
  )
}
