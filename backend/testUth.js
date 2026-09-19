// const bcrypt = require("bcryptjs");
import bcrypt from "bcryptjs";

const testPassword = async () => {
  const password = "MyPassword123";

  const hashedPassword = await bcrypt.hash(password, 10);

  console.log("Original password:", password);
  console.log("Hashed password:", hashedPassword);

  const isMatch = await bcrypt.compare(
    password,
    hashedPassword
  );

  console.log("Password matches:", isMatch);
};

testPassword();