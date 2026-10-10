// Git's internal credential protocol only. Credential is supplied in the child environment.
// Nothing is written to disk, source, remote URLs, or log files.
if(process.argv[2]==='get'&&process.env.CANVAS_GITHUB_TOKEN){
 process.stdout.write('username='+process.env.CANVAS_GITHUB_USERNAME+'\npassword='+process.env.CANVAS_GITHUB_TOKEN+'\n');
}
