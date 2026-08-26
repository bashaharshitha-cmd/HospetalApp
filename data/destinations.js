export const destinations = [
    {
        
  id: "kerala",
  name: "Kerala",
  country: "India",
 image:" https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZmo6Zq0gIThSzyCuD2bxIbYdLBJWP_7nxJt2f8APh-w&s=10",
   discription: "Snow-capped peaks, pine forests, and charming hill stations await.",
  price: 24999,
  category: "india",

    },
    {
        id: "himachal",
        name: "Himachal Pradesh",
        country: "India",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZmo6Zq0gIThSzyCuD2bxIbYdLBJWP_7nxJt2f8APh-w&s=10",
        description: "Snow-capped peaks, pine forests, and charming hill stations await.",
        price: 18999,
        category: "india",
    },
    {
        id: "ladakh",
        name: "Ladakh",
        country: "India",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
        description: "High-altitude desert, ancient monasteries, and breathtaking mountain passes.",
        price: 32999,
        category: "india",
    },
    {
        id: "andaman",
        name: "Andaman",
        country: "India",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
        description: "Crystal-clear waters, coral reefs, and pristine tropical beaches.",
        price: 27999,
        category: "india",
    },
    {
        id: "goa",
        name: "Goa",
        country: "India",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
        description: "Golden beaches, Portuguese heritage, and vibrant coastal culture.",
        price: 15999,
        category: "india",
    },
    {
        id: "kenya",
        name: "Kenya",
        country: "Kenya",
        image: "https://images.unsplash.com/photo-1516426122078-c23e76378201?w=800&q=80",
        description: "Spot the Big Five at dawn in the Masai Mara — Africa's greatest wildlife spectacle.",
        price: 89999,
        category: "international",
    },
    {
        id: "vietnam",
        name: "Vietnam",
        country: "Vietnam",
        image: "https://images.unsplash.com/photo-1559592413-7cec266d2f85?w=800&q=80",
        description: "Cruise Ha Long Bay at sunset, explore ancient towns and vibrant street food.",
        price: 54999,
        category: "international",
    },
    {
        id: "tanzania",
        name: "Tanzania",
        country: "Tanzania",
        image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80",
        description: "The Serengeti migration, Ngorongoro Crater, and Kilimanjaro adventures.",
        price: 94999,
        category: "international",
    },
    {
        id: "iceland",
        name: "Iceland",
        country: "Iceland",
        image: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=800&q=80",
        description: "Northern Lights, dramatic waterfalls, and otherworldly volcanic landscapes.",
        price: 124999,
        category: "international",
    },
    {
        id: "sri-lanka",
        name: "Sri Lanka",
        country: "Sri Lanka",
        image: "https://images.unsplash.com/photo-1584272434942-0c3324722472?w=800&q=80",
        description: "Tea plantations, ancient temples, and wildlife-rich national parks.",
        price: 44999,
        category: "international",
    },
];
export const indiaDestinations = destinations.filter((d) => d.category === "india");
export const internationalDestinations = destinations.filter((d) => d.category === "international");
export function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(price);
}
