import json,re,sys
d='/mnt/project-files/kurdiklass/qad/'
S=json.load(open(d+'sentences.json'));T=json.load(open(d+'tasks.json'))
def load(p):
    out={}
    for line in open(p,encoding='utf-8'):
        line=line.rstrip('\n')
        if not line: continue
        k,*v=line.split('\t'); assert len(v)==3,(k,v); out[k]=v
    return out
s=load('/home/user/kk/work/s.tsv'); t=load('/home/user/kk/work/t.tsv')
def fr(x):
    x=re.sub(r'\s*([?!;:])', '\u00a0\\1', x)  # nbsp before high punctuation
    x=x.replace('…\u00a0?','…\u00a0?')
    return x
for i,L in enumerate(['DE','FR','IT']):
    sent={};tasks={}
    for x in S:
        v=s[x['id']][i]; v=fr(v) if L=='FR' else v
        assert v.strip()
        assert v[-1]==x['ku'].strip()[-1], (L,x['id'],v,x['ku'])
        sent[x['id']]=v
    for x in T:
        v=t[x['key']][i]; v=fr(v) if L=='FR' else v
        assert v.strip(); tasks[x['key']]=v
    assert len(sent)==292 and len(tasks)==21
    json.dump({'sentences':sent,'tasks':tasks},open(d+L+'.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
    print(L,len(sent),len(tasks))
print(set(s)-{x['id'] for x in S}, set(t)-{x['key'] for x in T})
