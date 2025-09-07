export default function CustomInput({
  label,
  type = "text",
  value,
  onChange,
  placeholder = "",
  disabled = false,
  required = false,
  ...props
}) {
  return (
    <div className="custom-input">
      {label && <label>{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        {...props}
        className="custom-input-field"
      />
    </div>
  );
}
