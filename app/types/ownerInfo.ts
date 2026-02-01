export interface OwnerInfo {
  _id: string;
  name: string;
  email: string;
  role: "owner" | "user" | "admin";
  phone: string;
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
  __v: number;
}
