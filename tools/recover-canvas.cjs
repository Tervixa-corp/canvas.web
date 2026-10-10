// Offline recovery. Never requires service credentials or a network connection.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const [, ,keyFile,source,output]=process.argv;
if(!keyFile||!source||!output){console.error('Usage: node recover-canvas.cjs <recovery-key.txt> <file.canvasenc> <new-output-file>');process.exit(1);}
const key=Buffer.from(fs.readFileSync(keyFile,'utf8').trim(),'base64'),bytes=fs.readFileSync(source);
if(key.length!==32||bytes.subarray(0,8).toString()!=='CANVAS2\0')throw new Error('Invalid recovery key or encrypted file.');
if(fs.existsSync(output))throw new Error('Choose a new output file; existing files are never overwritten.');
const decipher=crypto.createDecipheriv('aes-256-gcm',key,bytes.subarray(8,20));decipher.setAuthTag(bytes.subarray(-16));
const plain=Buffer.concat([decipher.update(bytes.subarray(20,-16)),decipher.final()]);
fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});fs.writeFileSync(output,plain,{flag:'wx'});console.log('Recovery file saved.');
