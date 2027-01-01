export type Bindings = {
  DATABASE_URL: string;
  JWT_SECRET: string;
  CORS_ORIGIN?: string;
  HYPERDRIVE?: Hyperdrive;
};

export type Variables = {
  adminUser?: {
    sub: string;
    email: string;
    name: string;
  };
};

export type AppEnv = {
  Bindings: Bindings;
  Variables: Variables;
};
