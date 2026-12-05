import 'dotenv/config';

export const dbConfig = {
  type: 'mysql' as const,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  // MySQL 8.4 uses caching_sha2_password; allow fetching the RSA key over the
  // internal Docker network (no TLS). Set DB_ALLOW_PUBLIC_KEY_RETRIEVAL=false
  // when connecting to a remote DB, and use TLS instead.
  // Set DB_SSL=true for cloud databases that require TLS.
  // DB_SSL_CA: PEM text of the provider's CA cert (literal "\n" allowed), used to verify the server.
  // DB_SSL_REJECT_UNAUTHORIZED=false skips verification (not recommended).
  ssl:
    process.env.DB_SSL === 'true'
      ? {
          rejectUnauthorized:
            process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false',
          ca: process.env.DB_SSL_CA
            ? process.env.DB_SSL_CA.replace(/\\n/g, '\n')
            : undefined,
        }
      : undefined,
  extra: {
    allowPublicKeyRetrieval:
      process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL !== 'false',
    enableKeepAlive: true,
    keepAliveInitialDelay: 10000,
    connectTimeout: 10000,
  },
};
