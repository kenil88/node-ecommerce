use("ecommerce");

db.admins.insertOne({
  email: "admin@example.com",
  password: "123456",
  role: "admin",
});
