import { useMemo } from "react";

export function useEmployeeStats(data) {
  return useMemo(() => {
    if (!data || data.length === 0) return {};

    const active = data.filter((e) => e.isActive);
    const totalSalary = data.reduce((sum, e) => sum + e.salary, 0);
    const avgRating =
      data.reduce((sum, e) => sum + e.performanceRating, 0) / data.length;
    const totalProjects = data.reduce((sum, e) => sum + e.projectsCompleted, 0);

    const byDept = data.reduce((acc, e) => {
      acc[e.department] = (acc[e.department] || 0) + 1;
      return acc;
    }, {});

    const topPerformer = [...data].sort(
      (a, b) => b.performanceRating - a.performanceRating
    )[0];

    return {
      total: data.length,
      active: active.length,
      inactive: data.length - active.length,
      avgSalary: Math.round(totalSalary / data.length),
      avgRating: avgRating.toFixed(1),
      totalProjects,
      byDept,
      topPerformer,
    };
  }, [data]);
}
