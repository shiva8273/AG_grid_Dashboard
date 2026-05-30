import React, { useState, useCallback, useRef } from "react";
import {
  Users,
  TrendingUp,
  DollarSign,
  Briefcase,
  Search,
  Download,
  Filter,
  BarChart2,
} from "lucide-react";
import EmployeeGrid from "./components/EmployeeGrid";
import StatCard from "./components/StatCard";
import { employeeData } from "./data/employees";
import { useEmployeeStats } from "./hooks/useEmployeeStats";
import { formatCurrency } from "./utils/formatters";

export default function App() {
  const [quickFilter, setQuickFilter] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const gridApiRef = useRef(null);

  const departments = ["All", ...new Set(employeeData.map((e) => e.department))];

  const filteredData = deptFilter === "All"
    ? employeeData
    : employeeData.filter((e) => e.department === deptFilter);

  const stats = useEmployeeStats(filteredData);

  const onGridReady = useCallback((params) => {
    gridApiRef.current = params.api;
  }, []);

  const onSearchChange = (e) => {
    const val = e.target.value;
    setQuickFilter(val);
    if (gridApiRef.current) {
      gridApiRef.current.setGridOption("quickFilterText", val);
    }
  };

  const exportCSV = () => {
    if (gridApiRef.current) {
      gridApiRef.current.exportDataAsCsv({ fileName: "employees.csv" });
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#060d1a",
        fontFamily: "'Inter', -apple-system, sans-serif",
        color: "#e2e8f0",
        padding: "0 0 40px",
      }}
    >
      <header
        style={{
          borderBottom: "1px solid #1e293b",
          background: "#060d1a",
          position: "sticky",
          top: 0,
          zIndex: 100,
          backdropFilter: "blur(12px)",
        }}
      >
        <div
          style={{
            maxWidth: 1600,
            margin: "0 auto",
            padding: "0 32px",
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <BarChart2 size={16} color="#fff" />
            </div>
            <span
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: "#f1f5f9",
                letterSpacing: "-0.4px",
              }}
            >
              FactWise
            </span>
            <span
              style={{
                fontSize: 13,
                color: "#334155",
                marginLeft: 4,
              }}
            >
              / People Dashboard
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                fontSize: 12,
                color: "#475569",
                background: "#0f172a",
                border: "1px solid #1e293b",
                borderRadius: 8,
                padding: "4px 12px",
              }}
            >
              {new Date().toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </div>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 1600, margin: "0 auto", padding: "32px 32px 0" }}>

        <div style={{ marginBottom: 32 }}>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 800,
              color: "#f1f5f9",
              letterSpacing: "-0.8px",
              margin: 0,
            }}
          >
            Employee Overview
          </h1>
          <p style={{ fontSize: 14, color: "#475569", marginTop: 6 }}>
            Track performance, headcount, and workforce data across all departments.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 16,
            marginBottom: 24,
          }}
        >
          <StatCard
            icon={Users}
            label="Total Employees"
            value={stats.total}
            sub={`${stats.active} active · ${stats.inactive} inactive`}
            accent="#6366f1"
          />
          <StatCard
            icon={TrendingUp}
            label="Avg. Performance"
            value={stats.avgRating}
            sub="out of 5.0"
            accent="#10b981"
          />
          <StatCard
            icon={DollarSign}
            label="Avg. Salary"
            value={formatCurrency(stats.avgSalary)}
            sub="per employee"
            accent="#f59e0b"
          />
          <StatCard
            icon={Briefcase}
            label="Projects Completed"
            value={stats.totalProjects}
            sub="across all teams"
            accent="#a78bfa"
          />
        </div>

          <div
            style={{
              background: "#0f172a",
              border: "1px solid #1e293b",
              borderRadius: 16,
              padding: 24,
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "#64748b",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Filters & Actions
            </div>
            <div style={{ position: "relative" }}>
              <Search
                size={14}
                color="#475569"
                style={{
                  position: "absolute",
                  left: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                }}
              />
              <input
                value={quickFilter}
                onChange={onSearchChange}
                placeholder="Search across all fields…"
                style={{
                  width: "100%",
                  paddingLeft: 36,
                  paddingRight: 16,
                  paddingTop: 10,
                  paddingBottom: 10,
                  background: "#0a0f1e",
                  border: "1px solid #1e293b",
                  borderRadius: 10,
                  color: "#e2e8f0",
                  fontSize: 13,
                  outline: "none",
                  boxSizing: "border-box",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#6366f1")}
                onBlur={(e) => (e.target.style.borderColor = "#1e293b")}
              />
            </div>

            <div>
              <div
                style={{
                  fontSize: 12,
                  color: "#475569",
                  marginBottom: 8,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <Filter size={12} /> Department
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {departments.map((dept) => (
                  <button
                    key={dept}
                    onClick={() => setDeptFilter(dept)}
                    style={{
                      padding: "5px 14px",
                      borderRadius: 20,
                      border: "1px solid",
                      borderColor:
                        deptFilter === dept ? "#6366f1" : "#1e293b",
                      background:
                        deptFilter === dept ? "#1e1b4b" : "transparent",
                      color:
                        deptFilter === dept ? "#a5b4fc" : "#64748b",
                      fontSize: 12,
                      fontWeight: deptFilter === dept ? 600 : 400,
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={exportCSV}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 20px",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                border: "none",
                borderRadius: 10,
                color: "#fff",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                width: "fit-content",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              <Download size={14} />
              Export to CSV
            </button>
          </div>

        <div
          style={{
            background: "#0a0f1e",
            border: "1px solid #1e293b",
            borderRadius: 16,
            overflow: "hidden",
            height: 620,
          }}
        >
          <div
            style={{
              padding: "16px 20px",
              borderBottom: "1px solid #1e293b",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 600, color: "#64748b", letterSpacing: "0.05em" }}>
              EMPLOYEE RECORDS
            </span>
            <span
              style={{
                fontSize: 12,
                color: "#475569",
                fontFamily: "'DM Mono', monospace",
              }}
            >
              {filteredData.length} records
            </span>
          </div>
          <div style={{ height: "calc(100% - 53px)" }}>
            <EmployeeGrid rowData={filteredData} onGridReady={onGridReady} />
          </div>
        </div>
      </main>
    </div>
  );
}
