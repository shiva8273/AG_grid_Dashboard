// src/components/EmployeeGrid.jsx
import React, { useRef, useCallback } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { columnDefs } from "./columnDefs";

const defaultColDef = {
  resizable: true,
  sortable: true,
  filter: true,
  // floatingFilter: true,
  suppressMovable: false,
};

export default function EmployeeGrid({ rowData, onGridReady: onGridReadyExternal }) {
  const gridRef = useRef(null);

  const onGridReady = useCallback(
    (params) => {
      if (onGridReadyExternal) onGridReadyExternal(params);
    },
    [onGridReadyExternal]
  );

  return (
    <div
      className="ag-theme-alpine-dark"
      style={{
        width: "100%",
        height: "100%",
        "--ag-background-color": "#0a0f1e",
        "--ag-header-background-color": "#0d1526",
        "--ag-odd-row-background-color": "#0c1220",
        "--ag-row-hover-color": "#162035",
        "--ag-border-color": "#1e293b",
        "--ag-header-foreground-color": "#64748b",
        "--ag-foreground-color": "#94a3b8",
        "--ag-font-size": "13px",
        "--ag-row-height": "56px",
        "--ag-header-height": "44px",
        "--ag-floating-filter-height": "40px",
        "--ag-input-focus-border-color": "#6366f1",
        "--ag-range-selection-border-color": "#6366f1",
        "--ag-selected-row-background-color": "#1e293b",
        "--ag-checkbox-checked-color": "#6366f1",
        "--ag-input-border-color": "#1e293b",
        "--ag-input-background-color": "#0f172a",
      }}
    >
      <AgGridReact
        ref={gridRef}
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        onGridReady={onGridReady}
        animateRows={true}
        rowSelection="multiple"
        suppressRowClickSelection={true}
        enableCellTextSelection={true}
        pagination={true}
        paginationPageSize={10}
        paginationPageSizeSelector={[10, 20]}
        domLayout="normal"
        suppressColumnVirtualisation={false}
        suppressMenuHide={false}
        tooltipShowDelay={300}
      />
    </div>
  );
}
