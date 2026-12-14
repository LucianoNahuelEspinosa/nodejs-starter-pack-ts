declare global {
  namespace NodeJS {
    interface ProcessEnv {
      PORT: string | number;
      NODE_ENV: "development" | "test" | "production";
    }
  }
}

export {};