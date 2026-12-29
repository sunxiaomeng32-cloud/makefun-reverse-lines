import{readFileSync}from"fs";let s=readFileSync(process.argv[2],"utf8");if(s){let l=s.split("\n");if(l[l.length-1]==="")l.pop();process.stdout.write(l.reverse().join("\n")+"\n")}
