import '../load-env.js';
import { disconnectPrisma } from '@ai-pass/db';
import { bootstrapAgentTemplates } from './agent-templates.js';

function argument(name: string): string {
  const index = process.argv.indexOf(name);
  const value = index >= 0 ? process.argv[index + 1] : undefined;
  if (!value || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)) {
    throw new Error(`expected ${name} followed by a UUID`);
  }
  return value;
}

try {
  const organizationId = argument('--organization-id');
  const workspaceId = argument('--workspace-id');
  const createdById = argument('--created-by');
  const results = await bootstrapAgentTemplates(organizationId, workspaceId, createdById);
  for (const result of results) {
    console.log(`${result.created ? 'created' : 'exists '}  ${result.agent.slug}  (${result.agent.id})`);
  }
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await disconnectPrisma();
}
