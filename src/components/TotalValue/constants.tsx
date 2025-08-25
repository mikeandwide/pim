export const totalRevenue = {
  current: 182240,
  previous: 156890,
  growth: 16.2,
  orders: 156,
  avgOrderValue: 1168
};

export const revenueByLocation = [
  { location: 'Mumbai', revenue: 52000, orders: 45, percentage: 28.5 },
  { location: 'Delhi', revenue: 41000, orders: 38, percentage: 22.5 },
  { location: 'Bangalore', revenue: 35000, orders: 32, percentage: 19.2 },
  { location: 'Chennai', revenue: 28000, orders: 25, percentage: 15.4 },
  { location: 'Kolkata', revenue: 16000, orders: 12, percentage: 8.8 },
  { location: 'Others', revenue: 10240, orders: 4, percentage: 5.6 }
];

export const revenueByCategory = [
  { category: 'Shirts', revenue: 68500, orders: 68, color: '#8884d8' },
  { category: 'Pants', revenue: 45200, orders: 42, color: '#82ca9d' },
  { category: 'Blazers', revenue: 38900, orders: 25, color: '#ffc658' },
  { category: 'Shoes', revenue: 18400, orders: 14, color: '#ff7c7c' },
  { category: 'Accessories', revenue: 8240, orders: 6, color: '#8dd1e1' },
  { category: 'Sweaters', revenue: 3000, orders: 1, color: '#d084d0' }
];

export const revenueByStyle = [
  { style: 'Formal', revenue: 89500, orders: 78, growth: 12.5 },
  { style: 'Casual', revenue: 56800, orders: 54, growth: 18.3 },
  { style: 'Business Casual', revenue: 23940, orders: 19, growth: 8.7 },
  { style: 'Smart Casual', revenue: 12000, orders: 5, growth: 25.1 }
];

export const revenueBySize = [
  { size: 'M', revenue: 52000, orders: 48, percentage: 28.5 },
  { size: 'L', revenue: 41000, orders: 39, percentage: 22.5 },
  { size: 'XL', revenue: 35000, orders: 32, percentage: 19.2 },
  { size: 'S', revenue: 28000, orders: 25, percentage: 15.4 },
  { size: 'XXL', revenue: 16000, orders: 12, percentage: 8.8 },
  { size: 'XS', revenue: 10240, orders: 4, percentage: 5.6 }
];

export const revenueByColor = [
  { color: 'Navy Blue', revenue: 42000, orders: 38, hex: '#1f2937' },
  { color: 'Black', revenue: 38500, orders: 35, hex: '#000000' },
  { color: 'White', revenue: 32000, orders: 28, hex: '#ffffff' },
  { color: 'Gray', revenue: 25000, orders: 22, hex: '#6b7280' },
  { color: 'Light Blue', revenue: 22000, orders: 18, hex: '#3b82f6' },
  { color: 'Charcoal', revenue: 12740, orders: 11, hex: '#374151' },
  { color: 'Brown', revenue: 10000, orders: 4, hex: '#92400e' }
];

export const monthlyTrend = [
  { month: 'Jan', revenue: 145000, orders: 132 },
  { month: 'Feb', revenue: 152000, orders: 141 },
  { month: 'Mar', revenue: 168000, orders: 159 },
  { month: 'Apr', revenue: 175000, orders: 168 },
  { month: 'May', revenue: 182240, orders: 178 },
  { month: 'Jun', revenue: 189000, orders: 185 }
];

export const topOrderDetails = [
  { orderId: 'ORD-2024-015', customerName: 'Rahul Sharma', location: 'Mumbai', items: 3, revenue: 8540, date: '2024-06-15' },
  { orderId: 'ORD-2024-014', customerName: 'Priya Patel', location: 'Delhi', items: 2, revenue: 6890, date: '2024-06-14' },
  { orderId: 'ORD-2024-013', customerName: 'Amit Kumar', location: 'Bangalore', items: 4, revenue: 5670, date: '2024-06-13' },
  { orderId: 'ORD-2024-012', customerName: 'Neha Singh', location: 'Chennai', items: 2, revenue: 4320, date: '2024-06-12' },
  { orderId: 'ORD-2024-011', customerName: 'Vikram Gupta', location: 'Mumbai', items: 1, revenue: 3890, date: '2024-06-11' }
];

export const chartConfig = {
  revenue: {
    label: "Revenue (₹)",
  },
  orders: {
    label: "Orders",
  }
};