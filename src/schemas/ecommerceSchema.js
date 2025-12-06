const { gql } = require("apollo-server");

const typeDefs = gql`
  enum OrderStatus {
    PENDING
    PAID
    SHIPPED
    COMPLETED
    CANCELED
  }

  type Product {
    id: ID!
    name: String!
    description: String
    price: Float!
    stock: Int!
    createdAt: String
  }

  type User {
    id: ID!
    username: String!
    email: String!
    role: String!
    orders(limit: Int = 10, offset: Int = 0): [Order!]!
  }

  type OrderItem {
    id: ID!
    product: Product!
    quantity: Int!
    price: Float!
  }

  type Order {
    id: ID!
    user: User!
    items: [OrderItem!]!
    totalPrice: Float!
    status: OrderStatus!
    createdAt: String!
  }

  input OrderItemInput {
    productId: ID!
    quantity: Int!
  }

  type Query {
    products(limit: Int = 20, offset: Int = 0): [Product!]!
    product(id: ID!): Product
    user(id: ID!): User
    order(id: ID!): Order
  }

  type Mutation {
    createOrder(userId: ID!, items: [OrderItemInput!]!): Order!
  }
`;

module.exports = typeDefs;
