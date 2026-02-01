export interface Listing {
  _id:string,
  title: string;
  propertyType: "single" | "shared" | "1bhk" | "2bhk";
  furnished: boolean;
  description: string;

  city: string;
  area: string;
  address: string;
  images:string[];

  rent: number;
  deposit: number;
  availableFrom: Date;

  amenities: string[];

  preferredTenants: ("students" | "professionals" | "couples" | "families")[];
  houseRules: string[];

  contact: {
    name: string;
    phone: string;
    email: string;
  };
  ownerId?: string;   // backend field
  views?: number;     // backend field
  __v?: number;       // mongoose internal

  createdBy?: string; // ownerId (future)
  createdAt?: Date;
  updatedAt?: Date;
}
