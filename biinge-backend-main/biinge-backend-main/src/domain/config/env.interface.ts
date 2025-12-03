export enum Environment {
  Development = 'development',
  Production = 'production',
  Staging = 'staging',
}

export interface EnvironmentConfig {
  getEnvironment(): Environment;
  getAppName(): string;
  getPort(): number;
  getApiKey(): string;
}
