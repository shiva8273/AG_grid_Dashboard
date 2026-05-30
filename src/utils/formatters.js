

export const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

export const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export const getTenure = (hireDate) => {
  const hired = new Date(hireDate);
  const now = new Date();
  const years = Math.floor((now - hired) / (1000 * 60 * 60 * 24 * 365));
  if (years < 1) {
    const months = Math.floor((now - hired) / (1000 * 60 * 60 * 24 * 30));
    return `${months}mo`;
  }
  return `${years}yr`;
};

export const getRatingColor = (rating) => {
  if (rating >= 4.5) return "#10b981";
  if (rating >= 4.0) return "#3b82f6";
  if (rating >= 3.5) return "#f59e0b";
  return "#ef4444";
};
