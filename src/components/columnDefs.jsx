
import React from "react";
import { formatCurrency, formatDate, getTenure, getRatingColor } from "../utils/formatters";

const pillStyle = (bg, color = "#fff") => ({
  display: "inline-flex",
  alignItems: "center",
  padding: "2px 10px",
  borderRadius: 20,
  fontSize: 11,
  fontWeight: 600,
  background: bg,
  color,
  letterSpacing: "0.02em",
  whiteSpace: "nowrap",
  flexShrink: 0,
});

const cell = (extra = {}) => ({
  display: "flex",
  alignItems: "center",
  height: "100%",
  overflow: "hidden",
  ...extra,
});

export const columnDefs = [
  {
    headerName: "#",
    field: "id",
    width: 58,
    pinned: "left",
    cellStyle: { color: "#475569", fontSize: 12, fontFamily: "'DM Mono', monospace" },
  },
  {
    headerName: "Employee",
    field: "firstName",
    pinned: "left",
    width: 210,
    sortable: true,
    filter: "agTextColumnFilter",
    valueGetter: (p) => `${p.data.firstName} ${p.data.lastName}`,
    cellRenderer: (p) => {
      const initials = `${p.data.firstName[0]}${p.data.lastName[0]}`;
      return (
        <div style={cell({ gap: 10 })}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "#000",
              border: "1px solid #000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 11,
              fontWeight: 700,
              color: "#b9c3d1",
              flexShrink: 0,
            }}
          >
            {initials}
          </div>
          <div style={{ minWidth: 0, overflow: "hidden" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#b9c3d1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {p.data.firstName} {p.data.lastName}
            </div>
            <div style={{ fontSize: 11, color: "#64748b", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {p.data.email}
            </div>
          </div>
        </div>
      );
    },
  },
  {
    headerName: "Department",
    field: "department",
    width: 140,
    sortable: true,
    filter: "agSetColumnFilter",
    cellStyle: { color: "#b9c3d1" },
  },
  {
    headerName: "Position",
    field: "position",
    width: 190,
    sortable: true,
    filter: "agTextColumnFilter",
    cellStyle: { color: "#b9c3d1", fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  },
  {
    headerName: "Salary",
    field: "salary",
    width: 120,
    sortable: true,
    filter: "agNumberColumnFilter",
    valueFormatter: (p) => formatCurrency(p.value),
    cellStyle: { color: "#10b981", fontFamily: "'DM Mono', monospace", fontSize: 13, fontWeight: 600 },
  },
  {
    headerName: "Rating",
    field: "performanceRating",
    width: 120,
    sortable: true,
    filter: "agNumberColumnFilter",
    cellRenderer: (p) => (
      <div style={cell({ gap: 8 })}>
        <span style={{ fontSize: 13, fontWeight: 700, color: getRatingColor(p.value), fontFamily: "'DM Mono', monospace" }}>
          {p.value}
        </span>
      </div>
    ),
  },
  {
    headerName: "Projects",
    field: "projectsCompleted",
    width: 100,
    sortable: true,
    filter: "agNumberColumnFilter",
    cellStyle: { color: "#b9c3d1", fontFamily: "'DM Mono', monospace", fontSize: 12, fontWeight: 600 },
  },
  {
    headerName: "Location",
    field: "location",
    width: 130,
    sortable: true,
    filter: "agSetColumnFilter",
    cellStyle: { color: "#b9c3d1", fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  },
  {
    headerName: "Hired",
    field: "hireDate",
    width: 140,
    sortable: true,
    filter: "agDateColumnFilter",
    cellRenderer: (p) => (
      <div style={cell({ gap: 6 })}>
        <span style={{ fontSize: 12, color: "#b9c3d1", whiteSpace: "nowrap" }}>
          {formatDate(p.value)}
        </span>
        <span style={{ fontSize: 10, color: "#475569", background: "#1e293b", padding: "1px 6px", borderRadius: 8, whiteSpace: "nowrap", flexShrink: 0 }}>
          {getTenure(p.value)}
        </span>
      </div>
    ),
  },
  {
    headerName: "Age",
    field: "age",
    width: 72,
    sortable: true,
    filter: "agNumberColumnFilter",
    cellStyle: { color: "#64748b", fontFamily: "'DM Mono', monospace", fontSize: 13 },
  },
  {
    headerName: "Skills",
    field: "skills",
    width: 230,
    sortable: false,
    filter: "agTextColumnFilter",
    valueGetter: (p) => p.data.skills.join(", "),
    cellStyle: { color: "#b9c3d1", fontSize: 12 },
  },
  {
    headerName: "Manager",
    field: "manager",
    width: 155,
    sortable: true,
    filter: "agTextColumnFilter",
    cellRenderer: (p) => (
      <div style={cell()}>
        {p.value
          ? <span style={{ fontSize: 13, color: "#b9c3d1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.value}</span>
          : <span style={pillStyle("#16213e", "#6366f1")}>C-Level</span>
        }
      </div>
    ),
  },
  {
    headerName: "Status",
    field: "isActive",
    width: 100,
    sortable: true,
    filter: "agSetColumnFilter",
    filterValueGetter: (p) => (p.data.isActive ? "Active" : "Inactive"),
    cellRenderer: (p) => (
      <div style={cell()}>
        <span style={p.value ? pillStyle("#052e16", "#10b981") : pillStyle("#1c1917", "#78716c")}>
          <span style={{ width: 5, height: 5, borderRadius: "50%", background: p.value ? "#10b981" : "#78716c", marginRight: 5, display: "inline-block", flexShrink: 0 }} />
          {p.value ? "Active" : "Inactive"}
        </span>
      </div>
    ),
  },
];
