const sqlite3 = require('/usr/local/lib/node_modules/n8n/node_modules/sqlite3');
const db = new sqlite3.Database('/home/node/.n8n/database.sqlite');

const workflowId = 'TEacGId7sviZfnXl';

db.all('SELECT nodes FROM workflow_entity WHERE id = ?', [workflowId], (err, rows) => {
  if (err || !rows || rows.length === 0) {
    console.error(err || 'Workflow not found');
    process.exit(1);
  }
  const nodes = JSON.parse(rows[0].nodes);
  console.log('Nodes and Positions:');
  nodes.forEach(n => {
    console.log(`- Name: "${n.name}", Type: "${n.type}", Position: [${n.position}]`);
  });
  process.exit(0);
});
