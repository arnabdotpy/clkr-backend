import { HttpException } from "@nestjs/common";

const allowedOrigins = [
  "http://localhost:4000/",
  "http://localhost:8080",
  "http://localhost:8100",
];

export default () => {
  return {
    origin: (origin, callback) => {
      if (allowedOrigins.includes(origin) || !origin) {
        callback(null, true);
      } else {
        callback(new HttpException("Origin not allowed by CORS", 403));
      }
    },
    credentials: true,
  };
};
