const RetellImport = () => import('retell-sdk/dist/index.js');

let client: any = null;

export const initializeVoiceBot = async () => {
  try {
    const Retell = (await RetellImport()).default;
    client = new Retell({
      apiKey: 'Bearer key_077c60081c8e3227abd2131a23ba',
    });

    const params = {
      agent_id: 'agent_5dc0b033a67a3efa81bdaccd38',
      response_engine: {
        llm_id: 'llm_9d5c72f44c6b922c9e0555ab48a8',
        type: 'retell-llm'
      },
      voice_id: 'openai-Sage'
    };

    const agentResponse = await client.agent.create(params);
    return agentResponse;
  } catch (error) {
    console.error('Failed to initialize voice bot:', error);
    throw error;
  }
};

export const getRetellClient = async () => {
  if (!client) {
    const Retell = (await RetellImport()).default;
    client = new Retell({
      apiKey: 'Bearer key_077c60081c8e3227abd2131a23ba',
    });
  }
  return client;
};