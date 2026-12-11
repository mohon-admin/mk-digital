// আপনার আসল পণ্য নিচের [ ] এর ভেতরে যোগ করুন। উদাহরণ (// ছাড়া কপি করুন):
// { id: "p1", name: "পণ্যের নাম", brand: "ব্র্যান্ড", model: "মডেল", category: "IP Camera",
//   price: 0, discountPrice: 0, inStock: true, images: ["/products/p1.jpg"],
//   short: "ছোট বিবরণ", description: "বিস্তারিত", specs: { "Resolution": "..." }, warranty: "..." },
export type Product = {
  id: string; name: string; brand: string; model: string; category: string;
  price: number; discountPrice?: number; inStock: boolean; images: string[];
  short: string; description: string; specs: Record<string, string>; warranty: string;
};
export const categories = ["IP Camera", "WiFi Camera", "HD Analog Camera", "Dome Camera", "Bullet Camera", "PTZ Camera", "DVR", "NVR", "Hard Drive", "Accessories", "Power Supply", "Network Equipment", "CCTV Cable", "CCTV Package"];
export const products: Product[] = [
];
