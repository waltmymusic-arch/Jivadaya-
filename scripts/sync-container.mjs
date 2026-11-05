import fs from 'node:fs';

console.log('=================== DEPLOYMENT DOC ===================');

try {
  const doc = fs.readFileSync('/opt/platform/project-docs/src/docs/vps-management-panel/infra/deployment.md', 'utf8');
  console.log(doc);
} catch (e) {
  console.log('Err:', e.message);
}

try {
  const dec = fs.readFileSync('/opt/platform/project-docs/src/docs/vps-management-panel/architecture/decisions/0001-deploy-model-per-tech-stack.md', 'utf8');
  console.log('\n--- 0001-deploy-model-per-tech-stack.md ---');
  console.log(dec);
} catch (e) {
  console.log('Err:', e.message);
}

console.log('======================================================');
