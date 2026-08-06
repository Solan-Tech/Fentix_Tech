/* =========================================================
   PRODUCT DATA
   Array of Objects — single source of truth for all products.
   categories: "all" | "on-sale" | "sofa" | "hanging-light"
   ========================================================= */

const PRODUCTS = [
  {
    id: "p1",
    name: "Urban Lux High Chair",
    price: 2668.15,
    oldPrice: null,
    rating: 5,
    image: "assets/images/chair.png",
    categories: ["all"],
    onSale: false,
  },
  {
    id: "p2",
    name: "Mordern Black Hanging Light",
    price: 1595.6,
    oldPrice: 1895.0,
    rating: 5,
    image: "assets/images/light.png",
    categories: ["all", "hanging-light", "on-sale"],
    onSale: true,
  },
  {
    id: "p3",
    name: "Metro Fusion Table",
    price: 2238.3,
    oldPrice: null,
    rating: 5,
    image: "assets/images/table.png",
    categories: ["all"],
    onSale: false,
  },
  {
    id: "p4",
    name: "Lumin Desk Lamp",
    price: 1477.8,
    oldPrice: null,
    rating: 5,
    image: "assets/images/lamp.png",
    categories: ["all", "on-sale"],
    onSale: true,
  },
  {
    id: "p5",
    name: "Timeless Edge Hanging Clock",
    price: 1071.6,
    oldPrice: null,
    rating: 5,
    image: "assets/images/clock.png",
    categories: ["all"],
    onSale: false,
  },
  {
    id: "p6",
    name: "Zenith Pendant Light",
    price: 2069.59,
    oldPrice: 2399.0,
    rating: 5,
    image: "assets/images/pendant-light.png",
    categories: ["all", "hanging-light", "on-sale"],
    onSale: true,
  },
  {
    id: "p7",
    name: "Velora Modulus Sofa",
    price: 3299.0,
    oldPrice: null,
    rating: 5,
    image: "assets/images/designed-sofa.png",
    categories: ["all", "sofa"],
    onSale: false,
  },
  {
    id: "p8",
    name: "Nova Dining Chair",
    price: 1899.0,
    oldPrice: null,
    rating: 5,
    image: "assets/images/nova-chair.png",
    categories: ["all"],
    onSale: false,
  },
  {
    id: "p9",
    name: "Cascade Twin Hanging Light",
    price: 1749.0,
    oldPrice: null,
    rating: 5,
    image: "assets/images/hanging-light.png",
    categories: ["all", "hanging-light"],
    onSale: false,
  },
];

/* =========================================================
   BLOG DATA
   ========================================================= */
const BLOG_POSTS = [
  {
    id: "b1",
    image: "assets/images/blog1.png",
    date: "20.04.2021",
    time: "14:45",
    title: "The Evolving Landscape of Furniture Design: Latest Trends and Innovations.",
    excerpt: "Furniture design has come a long way in recent years, with new trends and innovations constantly emerging to push the boundaries of what's possible. From sustainable materials to...",
    tags: ["Living", "Furniture Design", "Smart home"],
  },
  {
    id: "b2",
    image: "assets/images/blog2.png",
    date: "20.04.2021",
    time: "14:45",
    title: "Upgrade Your Home or Office with the Latest in Sleek and Stylish Designs.",
    excerpt: "One of the key features of modern furniture is its versatility. Today's furniture is designed to serve multiple purposes, whether it's a sofa bed that transforms into a comfortable...",
    tags: ["Innovative", "Comfort", "Multi Purpose"],
  },
  {
    id: "b3",
    image: "assets/images/blog3.png",
    date: "20.04.2021",
    time: "14:45",
    title: "Functionality Meets Style\" - The Perfect Combination for Today's Homes and Offices.",
    excerpt: "Modern furniture is a reflection of our evolving tastes and needs, combining both form and function to create pieces that are both aesthetically pleasing and practical. With its sleek...",
    tags: ["Convenient", "Sleek Design", "Mordern"],
  },
];

/* =========================================================
   REVIEW DATA
   ========================================================= */
const REVIEWS = [
  {
    id: "r1",
    text: "This mid-century modern armchair! The leather upholstery is incredibly soft, and it can be easily incorporated into any modern or eclectic style home.",
    author: "Sarah Miller",
  },
  {
    id: "r2",
    text: "The sofa is not only incredibly stylish, but also very comfortable to lounge on. The clean lines and minimalist design make it a perfect fit for my modern living room, and the neutral color scheme allows me to easily incorporate other accent pieces. The sofa is also very sturdy and well-constructed, so I know it will last me for years to come.",
    author: "Larry Jonhson",
  },
  {
    id: "r3",
    text: "Vintage feel that is sure to impress, with ample space for family meals and quality materials used in its construction, this dining table checks every box.",
    author: "Emily Carter",
  },
];
