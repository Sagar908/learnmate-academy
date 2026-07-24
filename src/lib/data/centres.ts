/** Learning centre directory (dummy data). */

export interface Centre {
  id: string;
  name: string;
  city: string;
  state: string;
  pincode: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  courses: string[];
  rating: number;
}

export const centres: Centre[] = [
  {
    id: "blr-indiranagar",
    name: "LearnMate Indiranagar",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560038",
    address: "12, 100 Feet Road, Indiranagar, Bengaluru",
    phoneDisplay: "+91 12345 67891",
    phoneHref: "tel:+911234567891",
    courses: ["maths", "english"],
    rating: 4.9,
  },
  {
    id: "blr-whitefield",
    name: "LearnMate Whitefield",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560066",
    address: "Prestige Shantiniketan, Whitefield, Bengaluru",
    phoneDisplay: "+91 12345 67892",
    phoneHref: "tel:+911234567892",
    courses: ["maths", "english"],
    rating: 4.8,
  },
  {
    id: "mum-andheri",
    name: "LearnMate Andheri West",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400053",
    address: "Link Road, Andheri West, Mumbai",
    phoneDisplay: "+91 12345 67893",
    phoneHref: "tel:+911234567893",
    courses: ["maths"],
    rating: 4.7,
  },
  {
    id: "del-saket",
    name: "LearnMate Saket",
    city: "New Delhi",
    state: "Delhi",
    pincode: "110017",
    address: "Select Citywalk Avenue, Saket, New Delhi",
    phoneDisplay: "+91 12345 67894",
    phoneHref: "tel:+911234567894",
    courses: ["maths", "english"],
    rating: 4.9,
  },
  {
    id: "hyd-gachibowli",
    name: "LearnMate Gachibowli",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500032",
    address: "DLF Cyber City, Gachibowli, Hyderabad",
    phoneDisplay: "+91 12345 67895",
    phoneHref: "tel:+911234567895",
    courses: ["english"],
    rating: 4.6,
  },
  {
    id: "pun-kothrud",
    name: "LearnMate Kothrud",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411038",
    address: "Paud Road, Kothrud, Pune",
    phoneDisplay: "+91 12345 67896",
    phoneHref: "tel:+911234567896",
    courses: ["maths", "english"],
    rating: 4.8,
  },
  {
    id: "che-adyar",
    name: "LearnMate Adyar",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600020",
    address: "Sardar Patel Road, Adyar, Chennai",
    phoneDisplay: "+91 12345 67897",
    phoneHref: "tel:+911234567897",
    courses: ["maths", "english"],
    rating: 4.7,
  },
  {
    id: "kol-salt-lake",
    name: "LearnMate Salt Lake",
    city: "Kolkata",
    state: "West Bengal",
    pincode: "700091",
    address: "Sector V, Salt Lake City, Kolkata",
    phoneDisplay: "+91 12345 67898",
    phoneHref: "tel:+911234567898",
    courses: ["english"],
    rating: 4.5,
  },
];

export function searchCentres(query: string): Centre[] {
  const q = query.trim().toLowerCase();
  if (!q) return centres;
  return centres.filter((c) =>
    [c.name, c.city, c.state, c.pincode, c.address]
      .join(" ")
      .toLowerCase()
      .includes(q),
  );
}
