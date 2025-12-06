const { ApolloServer } = require("apollo-server");
const typeDefs = require("./schemas/ecommerceSchema");
const resolvers = require("./resolvers/ecommerceResolver");

async function start() {
  const server = new ApolloServer({ typeDefs, resolvers });
  const { url } = await server.listen(4005);
  console.log(`🚀 Server ready at ${url}`);
}

start();
