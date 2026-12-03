// CORE style guide Toggle Group (packages/core ToggleInputs.tsx): a
// single-select segmented control. Same markup/classes as the style guide.
export default function ToggleGroup({ value, onChange, options, size = 'sm', disabled, label, className = '' }) {
  return (
    <div
      className={`cds-toggle-group cds-toggle-group--${size}${disabled ? ' cds-toggle-group--disabled' : ''}${className ? ` ${className}` : ''}`}
      role="group"
      aria-label={label}
    >
      {options.map((o) => {
        const selected = value === o.value
        return (
          <button
            key={o.value}
            type="button"
            className={`cds-toggle-group__item cds-toggle-group__item--${size}`}
            aria-pressed={selected}
            aria-label={o.ariaLabel}
            disabled={disabled || o.disabled}
            onClick={() => !(disabled || o.disabled) && !selected && onChange(o.value)}
          >
            <span className="cds-toggle-group__label">{o.label}</span>
          </button>
        )
      })}
    </div>
  )
}
