/* Connection pool configuration */
export const CONNECTION_POOL_CONFIG = {
  max: 20, // maximum number of connections
  min: 4, // minimum number of connections
  idleTimeoutMillis: 30000, // how long a client is allowed to remain idle before being closed
  connectionTimeoutMillis: 2000 // return an error after this many milliseconds if a connection cannot be established
};