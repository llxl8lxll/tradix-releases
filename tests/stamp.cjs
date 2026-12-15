const fs=require('fs'),cp=require('child_process');
let commit=process.env.GITHUB_SHA;
if(!commit){
 try{const ref=fs.readFileSync('.git/HEAD','utf8').trim();commit=ref.startsWith('ref: ')?fs.readFileSync('.git/'+ref.slice(5),'utf8').trim():ref}
 catch{try{commit=cp.execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim()}catch{}}
}
if(!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(commit||''))commit='unversioned';
fs.writeFileSync('build-info.js','window.TRADIX_BUILD='+JSON.stringify({version:require('../package.json').version,commit})+';');
