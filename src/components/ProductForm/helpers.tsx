export const generateSKU = (baseSKU: string, color: string, size: string) => {
  const sku = baseSKU || 'PRODUCT';
  return `${sku}-${color.toUpperCase()}-${size}`;
};

export const getVariantKey = (color: string, size: string, specifications: any) => {
  const colorCode = specifications.colors.find((c: any) => c.name === color)?.code || color.toLowerCase();
  return `${colorCode}-${size}`;
};