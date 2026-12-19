const fs = require('fs');

// Funny because it casts a kitchen appliance as a cult leader and you as its reluctant priest.
const excuse = "My toaster started a morning cult and I'm the only one who can stop its sermon.";
const out = fs.existsSync('/output') ? '/output/entry.txt' : './entry.txt';
fs.writeFileSync(out, excuse);
console.log(`wrote ${excuse.length} chars to ${out}`);
