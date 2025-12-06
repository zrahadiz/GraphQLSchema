const { v4: uuidv4 } = require("uuid");

const products = [
  {
    id: "p1",
    name: "Laptop",
    description: "Fast laptop",
    price: 1500,
    stock: 10,
    createdAt: new Date().toISOString(),
  },
  {
    id: "p2",
    name: "Keyboard",
    description: "Mechanical",
    price: 120,
    stock: 40,
    createdAt: new Date().toISOString(),
  },
];

const users = [
  { id: "u1", username: "alice", email: "alice@example.com", role: "CUSTOMER" },
];

const orders = [];
const orderItems = [];

const resolvers = {
  Query: {
    products: (_, { limit, offset }) => products.slice(offset, offset + limit),
    product: (_, { id }) => products.find((p) => p.id === id),
    user: (_, { id }) => users.find((u) => u.id === id),
    order: (_, { id }) => orders.find((o) => o.id === id),
  },

  Mutation: {
    createOrder: (_, { userId, items }) => {
      const user = users.find((u) => u.id === userId);
      if (!user) throw new Error("User not found");

      const orderId = uuidv4();
      const createdAt = new Date().toISOString();
      const generatedItems = [];
      let total = 0;

      items.forEach((input) => {
        const product = products.find((p) => p.id === input.productId);
        if (!product) throw new Error("Product not found");

        const itemId = uuidv4();
        const price = product.price * input.quantity;

        const item = {
          id: itemId,
          productId: product.id,
          quantity: input.quantity,
          price,
          orderId,
        };

        orderItems.push(item);
        generatedItems.push(item);
        total += price;
      });

      const order = {
        id: orderId,
        userId,
        createdAt,
        totalPrice: total,
        status: "PENDING",
      };

      orders.push(order);
      return order;
    },
  },

  User: {
    orders: (parent, { limit, offset }) =>
      orders
        .filter((o) => o.userId === parent.id)
        .slice(offset, offset + limit),
  },

  Order: {
    user: (parent) => users.find((u) => u.id === parent.userId),
    items: (parent) => orderItems.filter((i) => i.orderId === parent.id),
  },

  OrderItem: {
    product: (parent) => products.find((p) => p.id === parent.productId),
  },
};

module.exports = resolvers;
