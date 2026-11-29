const path = require("path");

require("dotenv").config({ path: path.join(__dirname, ".env") });

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./model/User");
const Product = require("./model/Product");
const Order = require("./model/Order");

const products = [
  {
    name: "Classic Cotton T-Shirt",
    description: "Soft everyday cotton T-shirt with a comfortable regular fit.",
    price: 599,
    category: "Clothing",
    stock: 40,
    imageUrl:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    numReviews: 18,
  },
  {
    name: "Everyday Canvas Backpack",
    description: "A lightweight canvas backpack with room for daily essentials.",
    price: 1299,
    category: "Accessories",
    stock: 22,
    imageUrl:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    rating: 4.3,
    numReviews: 11,
  },
  {
    name: "Wireless Bluetooth Headphones",
    description: "Comfortable wireless headphones with clear sound and a long-lasting battery.",
    price: 2499,
    category: "Electronics",
    stock: 16,
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    numReviews: 26,
  },
  {
    name: "Ceramic Coffee Mug Set",
    description: "Set of two durable ceramic mugs for coffee, tea, or hot chocolate.",
    price: 799,
    category: "Home",
    stock: 30,
    imageUrl:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
    rating: 4.2,
    numReviews: 9,
  },
  {
    name: "Stainless Steel Water Bottle",
    description: "Reusable insulated bottle to keep drinks at the right temperature.",
    price: 999,
    category: "Accessories",
    stock: 35,
    imageUrl:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    numReviews: 14,
  },
  {
    name: "Minimal Desk Lamp",
    description: "Compact modern desk lamp for reading, studying, or working from home.",
    price: 1599,
    category: "Home",
    stock: 12,
    imageUrl:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    rating: 4.4,
    numReviews: 7,
  },
];

const dummyCatalog = [
  ["Premium Cotton Shirt", "Clothing", 899, "https://images.unsplash.com/photo-1596755094514-f87e34085b2c"],
  ["Classic Denim Jacket", "Clothing", 2499, "https://images.unsplash.com/photo-1551537482-f2075a1d41f2"],
  ["Running Sneakers", "Footwear", 2199, "https://images.unsplash.com/photo-1542291026-7eec264c27ff"],
  ["Leather Loafers", "Footwear", 2799, "https://images.unsplash.com/photo-1614252369475-531eba835eb1"],
  ["Analog Wrist Watch", "Accessories", 1899, "https://images.unsplash.com/photo-1523275335684-37898b6baf30"],
  ["Polarized Sunglasses", "Accessories", 1499, "https://images.unsplash.com/photo-1511499767150-a48a237f0083"],
  ["Portable Bluetooth Speaker", "Electronics", 1799, "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1"],
  ["Smart Fitness Band", "Electronics", 2999, "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6"],
  ["Mechanical Keyboard", "Electronics", 3499, "https://images.unsplash.com/photo-1587829741301-dc798b83add3"],
  ["Wireless Mouse", "Electronics", 1299, "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46"],
  ["Laptop Stand", "Electronics", 1599, "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46"],
  ["Table Lamp", "Home", 1199, "https://images.unsplash.com/photo-1507473885765-e6ed057f782c"],
  ["Wall Clock", "Home", 899, "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c"],
  ["Decorative Cushion", "Home", 699, "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2"],
  ["Scented Candle", "Home", 549, "https://images.unsplash.com/photo-1603006905003-be475563bc59"],
  ["Cookware Set", "Kitchen", 3299, "https://images.unsplash.com/photo-1583778176476-4a8b02a64c01"],
  ["Electric Kettle", "Kitchen", 1499, "https://images.unsplash.com/photo-1594213114663-d94db9b17125"],
  ["Cutlery Set", "Kitchen", 799, "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4"],
  ["Travel Organizer", "Accessories", 649, "https://images.unsplash.com/photo-1553062407-98eeb64c6a62"],
  ["Yoga Mat", "Fitness", 999, "https://images.unsplash.com/photo-1592432678016-e910b452f9a2"],
  ["Resistance Band Set", "Fitness", 749, "https://images.unsplash.com/photo-1598289431512-b97b0917affc"],
  ["Sports Bottle", "Fitness", 499, "https://images.unsplash.com/photo-1602143407151-7111542de6e8"],
];

const adjectiveVariants = [
  "Essential",
  "Classic",
  "Urban",
  "Premium",
  "Everyday",
];

while (products.length < 100) {
  const templateIndex = (products.length - 6) % dummyCatalog.length;
  const variantIndex = Math.floor((products.length - 6) / dummyCatalog.length);
  const [baseName, category, basePrice, imageUrl] =
    dummyCatalog[templateIndex];
  const variant =
    adjectiveVariants[variantIndex % adjectiveVariants.length];

  products.push({
    name: `${variant} ${baseName}`,
    description: `A reliable ${baseName.toLowerCase()} from the ShopNest ${variant.toLowerCase()} collection, designed for comfort and everyday use.`,
    price: basePrice + ((products.length - 6) % 5) * 100,
    category,
    stock: 8 + ((products.length * 7) % 38),
    imageUrl: `${imageUrl}?auto=format&fit=crop&w=800&q=80`,
    rating: Number((4 + ((products.length * 3) % 9) / 10).toFixed(1)),
    numReviews: 5 + ((products.length * 11) % 46),
  });
}

const demoUsers = [
  {
    name: "ShopNest Admin",
    email: "admin@shopnest.test",
    password: "Admin@12345",
    role: "admin",
  },
  {
    name: "Aarav Sharma",
    email: "aarav@example.com",
    password: "ShopNest@123",
    role: "user",
  },
  {
    name: "Mira Patel",
    email: "mira@example.com",
    password: "ShopNest@123",
    role: "user",
  },
];

const demoOrders = [
  {
    paymentId: "seed-order-001",
    email: "aarav@example.com",
    status: "shipped",
    address: {
      fullName: "Aarav Sharma",
      street: "12 MG Road",
      city: "Pune",
      postalCode: "411001",
      country: "India",
    },
    items: [
      { productName: "Classic Cotton T-Shirt", qty: 2 },
      { productName: "Everyday Canvas Backpack", qty: 1 },
    ],
  },
  {
    paymentId: "seed-order-002",
    email: "mira@example.com",
    status: "delivered",
    address: {
      fullName: "Mira Patel",
      street: "24 Park Street",
      city: "Mumbai",
      postalCode: "400001",
      country: "India",
    },
    items: [
      { productName: "Wireless Bluetooth Headphones", qty: 1 },
      { productName: "Ceramic Coffee Mug Set", qty: 2 },
    ],
  },
];

async function seedDatabase() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not set. Add it to your backend .env file.");
    }

    await mongoose.connect(process.env.MONGO_URI);

    const userPasswordHash = await bcrypt.hash("ShopNest@123", 10);
    const adminPasswordHash = await bcrypt.hash("Admin@12345", 10);
    const userOperations = demoUsers.map((user) => {
      const { password, ...userData } = user;

      return {
        updateOne: {
          filter: { email: user.email },
          update: {
            $setOnInsert: {
              ...userData,
              password:
                user.role === "admin" ? adminPasswordHash : userPasswordHash,
              verified: true,
            },
          },
          upsert: true,
        },
      };
    });
    const userResult = await User.bulkWrite(userOperations);

    const productOperations = products.map((product) => ({
      updateOne: {
        filter: { name: product.name },
        update: { $setOnInsert: product },
        upsert: true,
      },
    }));
    const productResult = await Product.bulkWrite(productOperations);

    const [users, seededProducts] = await Promise.all([
      User.find({ email: { $in: demoUsers.map((user) => user.email) } }),
      Product.find({ name: { $in: products.map((product) => product.name) } }),
    ]);
    const usersByEmail = new Map(users.map((user) => [user.email, user]));
    const productsByName = new Map(
      seededProducts.map((product) => [product.name, product]),
    );

    const orderOperations = demoOrders.map((order) => {
      const user = usersByEmail.get(order.email);
      if (!user) {
        throw new Error(`Could not find demo user ${order.email} for an order.`);
      }

      const items = order.items.map((item) => {
        const product = productsByName.get(item.productName);
        if (!product) {
          throw new Error(`Could not find demo product "${item.productName}".`);
        }

        return {
          productId: product._id,
          qty: item.qty,
          price: product.price,
        };
      });

      return {
        updateOne: {
          filter: { paymentId: order.paymentId },
          update: {
            $setOnInsert: {
              user: user._id,
              items,
              totalAmount: items.reduce(
                (total, item) => total + item.price * item.qty,
                0,
              ),
              address: order.address,
              paymentId: order.paymentId,
              status: order.status,
            },
          },
          upsert: true,
        },
      };
    });
    const orderResult = await Order.bulkWrite(orderOperations);

    console.log(
      [
        "Seed completed:",
        `${userResult.upsertedCount} users added,`,
        `${productResult.upsertedCount} products added,`,
        `${orderResult.upsertedCount} orders added.`,
        "Existing demo records were left unchanged.",
      ].join(" "),
    );
    console.log("Demo admin: admin@shopnest.test / Admin@12345");
    console.log("Demo customer: aarav@example.com / ShopNest@123");
  } catch (error) {
    console.error("Failed to seed database:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();