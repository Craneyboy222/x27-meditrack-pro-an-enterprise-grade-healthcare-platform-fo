/* Common types */

/**
 * Type representing an optional value.
 */
export type Optional<T> = T | null;

/**
 * Interface for an audit log entry.
 */
export interface AuditLog {
  userId: string;
  action: string;
  timestamp: Date;
}

/**
 * Interface for encryption metadata.
 */
export interface EncryptionMetadata {
  algorithm: string;
  keyId: string;
  iv: string;
}