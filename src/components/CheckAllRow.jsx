import { useEffect, useRef } from "react";

const CheckAllRow = ({ allChecked, someChecked, onToggleAll }) => {
  const checkboxRef = useRef(null);

  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate = !allChecked && someChecked;
    }
  }, [allChecked, someChecked]);

  return (
    <div className="row row--header">
      <span className="row-label">All pages</span>
      <label className="checkbox-wrapper">
        <input
          ref={checkboxRef}
          type="checkbox"
          checked={allChecked}
          onChange={onToggleAll}
        />
      </label>
    </div>
  );
}

export default CheckAllRow;
