

const PageRow = ({ label, checked, onToggle }) => {
  return (
    <div className="row">
      <span className="row-label">{label}</span>
      <label className="checkbox-wrapper">
        <input
          type="checkbox"
          checked={checked}
          onChange={onToggle}
        />
      </label>
    </div>
  );
}

export default PageRow;
