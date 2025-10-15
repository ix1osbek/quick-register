import { initRegister } from "./index.js";

await initRegister({
  email: "test@gmail.com",
  password: "123456",
  databaseURI: "mongodb+srv://user:pass@cluster.mongodb.net/testdb"
});

