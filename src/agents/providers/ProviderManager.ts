// Temporary simplified ProviderManager - full implementation coming with agent system
import { AgentProviderFactory } from './ProviderFactory';

export class ProviderManager {
  private static instance: ProviderManager;
  private factory: AgentProviderFactory;

  private constructor() {
    this.factory = AgentProviderFactory.getInstance();
  }

  static getInstance(): ProviderManager {
    if (!ProviderManager.instance) {
      ProviderManager.instance = new ProviderManager();
    }
    return ProviderManager.instance;
  }

  async initialize() {
    this.factory.configureFromEnvironment();
  }

  // Temporary placeholder methods
  async getProviderHealth() {
    return this.factory.checkProviderHealth();
  }

  getProviderStats() {
    return new Map();
  }
}

export const providerManager = ProviderManager.getInstance();
