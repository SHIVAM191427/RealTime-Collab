import jwt from "jsonwebtoken";

const generateToken = (user) => {
  // payload includes id and email; keep it minimal
  return jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: "1h"
  });
};

export default generateToken;
