/**
 * SWAPPABLE DATABASE CONNECTION ADAPTER LAYER
 * 
 * Abstract connection architecture allowing seamless database swapping.
 * You can switch the target database engine below (e.g., PostgreSQL, Firestore, SQLite, Prisma, MongoDB)
 * by changing the `currentAdapterType` or replacing the database driver configuration.
 */

export type DatabaseProviderType = 'memory' | 'postgres' | 'firestore' | 'prisma' | 'sqlite' | 'mongodb';

export interface DatabaseConnectionConfig {
  provider: DatabaseProviderType;
  connectionString?: string;
  isProd?: boolean;
}

// Default environment configuration (defaults to 'memory' adapter with swappable hooks)
export const activeDbConfig: DatabaseConnectionConfig = {
  provider: (process.env.DATABASE_PROVIDER as DatabaseProviderType) || 'memory',
  connectionString: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/tsl_db',
  isProd: process.env.NODE_ENV === 'production',
};

export class DatabaseAdapter {
  private config: DatabaseConnectionConfig;
  private isConnected: boolean = false;

  constructor(config: DatabaseConnectionConfig) {
    this.config = config;
  }

  /**
   * Initializes connection to the configured database engine.
   * Replace/extend this method when connecting to a production DB (Postgres, Firestore, Prisma, etc.).
   */
  public async connect(): Promise<boolean> {
    if (this.isConnected) return true;

    switch (this.config.provider) {
      case 'postgres':
        console.log(`[DB Adapter] Connecting to PostgreSQL at ${this.config.connectionString}...`);
        break;
      case 'firestore':
        console.log(`[DB Adapter] Initializing Cloud Firestore instance...`);
        break;
      case 'prisma':
        console.log(`[DB Adapter] Initializing Prisma Client instance...`);
        break;
      case 'sqlite':
        console.log(`[DB Adapter] Connecting to SQLite local database...`);
        break;
      case 'memory':
      default:
        console.log(`[DB Adapter] Operating with active in-memory repository instance.`);
        break;
    }

    this.isConnected = true;
    return true;
  }

  public getProvider(): DatabaseProviderType {
    return this.config.provider;
  }
}

// Export singleton database adapter instance
export const dbAdapter = new DatabaseAdapter(activeDbConfig);
