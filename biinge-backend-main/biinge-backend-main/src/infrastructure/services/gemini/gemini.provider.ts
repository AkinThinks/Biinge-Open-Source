import { VertexAI } from '@google-cloud/vertexai';
import { EnvironmentConfigService } from 'src/infrastructure/config';

export const VERTEXAI_API_PROVIDER = Symbol('OpenAPI');

export const VertextAIAPIProvider = {
  provide: VERTEXAI_API_PROVIDER,
  useFactory: (env: EnvironmentConfigService) => {
    const vertexai = new VertexAI({
      project: env.getGCPProjectId(),
      googleAuthOptions: {
        apiKey: env.getGCPApiKey(),
        projectId: env.getGCPProjectId(),
      },
    });
    return vertexai;
  },
  inject: [EnvironmentConfigService],
};
