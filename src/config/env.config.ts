export default () => {
  if (process.env.NODE_ENV == "local")
    return {
      port: 4200,
      database: {
        uri: process.env.MONGODB_URI
      },
      redis: {
        url: "redis://127.0.0.1:6379",
        retries: 5,
      },
      http: {
        timeout: 50000,
        maxRedirects: 5,
      },
      log_levels: ["error", "log", "warn", "debug", "verbose"],
      JWT_REFRESH_SECRET: "process.env.JWT_REFRESH_SECRET",
    };
  else
    return {
      port: parseInt(process.env.PORT) || 4000,
      database: {
        uri: process.env.MONGODB_URI,
      },
      http: {
        timeout: parseInt(process.env.HTTP_TIMEOUT) || 10000,
        maxRedirects: parseInt(process.env.HTTP_MAX_REDIRECTS) || 5,
      },
      redis: {
        url: process.env.REDIS_URI,
        retries: process.env.REDIS_RETRIES || 5,
      },
      log_levels: process.env.LOG_LEVELS?.split(",") || [
        "error",
        "log",
        "warn",
        "debug",
        "verbose",
      ],
    };
};
