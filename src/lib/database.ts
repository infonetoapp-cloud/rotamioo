import { neon } from "@neondatabase/serverless";
import { env } from "@/lib/env";

type SqlClient = ReturnType<typeof neon>;

function createSqlClient(): SqlClient {
  return neon(env.DATABASE_URL);
}

const sqlProxyTarget = (() => undefined) as unknown as SqlClient;

export const sql = new Proxy(sqlProxyTarget, {
  apply(_target, thisArg, argArray) {
    return Reflect.apply(
      createSqlClient() as unknown as (...args: unknown[]) => unknown,
      thisArg,
      argArray,
    );
  },
  get(_target, property, receiver) {
    const client = createSqlClient() as unknown as Record<PropertyKey, unknown>;
    const value = Reflect.get(client, property, receiver);
    return typeof value === "function" ? value.bind(client) : value;
  },
}) as SqlClient;
