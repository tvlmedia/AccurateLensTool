'use strict';
const D=require('../optical-dna/data'),fs=require('node:fs'),path=require('node:path');
const files=['recipes','planner','evaluate','profile','scheduler','index','schema','identity','transport-node','worker-node','browser-host','coordinator','worker-browser','storage'];let value;
module.exports=()=>value||(value={version:'optical-dna-maker/1.0.0',sourceHash:D.hash(files.map(n=>({file:n+'.js',sha256:D.sha(fs.readFileSync(path.join(__dirname,n+'.js'),'utf8'))})))});
