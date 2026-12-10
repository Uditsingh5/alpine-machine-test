export const GraceFullShutDown = (server) => {
  console.log("Server closing...");

  // db pool disconnect/ released

  console.log("Server closed!");
  // server.close(); i didn't remember
  process.exit();
}