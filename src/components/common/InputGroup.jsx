// CORE style guide "Input Group" (corepptstyleguide #/components#input-group):
// a text input with a prefix ($) or suffix (%) addon that shares one border.
// Hover, focus ring, error and disabled states follow .cds-input-group.
// `id`, `aria-invalid` and `aria-describedby` are forwarded to the input so it
// works inside <Field>, which injects them via cloneElement.
export default function InputGroup({ prefix, suffix, className = '', ...inputProps }) {
  return (
    <div className={`cds-input-group${className ? ` ${className}` : ''}`}>
      {prefix && (
        <span className="cds-input-group-addon" aria-hidden="true">
          {prefix}
        </span>
      )}
      <input type="text" inputMode="decimal" className="cds-input" {...inputProps} />
      {suffix && (
        <span className="cds-input-group-addon" aria-hidden="true">
          {suffix}
        </span>
      )}
    </div>
  )
}
