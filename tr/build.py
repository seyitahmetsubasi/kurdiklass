import json,sys
d='/mnt/project-files/kurdiklass/qad/'
S=json.load(open(d+'sentences.json'));T=json.load(open(d+'tasks.json'))
def rd(p):
    out={}
    for l in open(p,encoding='utf-8'):
        l=l.rstrip('\n')
        if not l: continue
        k,a,f=l.split('\t'); assert k not in out,k; out[k]=(a,f)
    return out
s=rd('/home/user/kk/tr/s.tsv'); t=rd('/home/user/kk/tr/t.tsv')
ids=[x['id'] for x in S]; keys=[x['key'] for x in T]
assert set(ids)==set(s),(set(ids)^set(s)); assert set(keys)==set(t),(set(keys)^set(t))
for i,name in ((0,'AR'),(1,'FA')):
    o={"sentences":{k:s[k][i] for k in ids},"tasks":{k:t[k][i] for k in keys}}
    assert all(v.strip() for v in list(o['sentences'].values())+list(o['tasks'].values()))
    json.dump(o,open(d+name+'.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
for name in ('AR','FA'):
    o=json.load(open(d+name+'.json',encoding='utf-8')); print(name,len(o['sentences']),len(o['tasks']))
# punctuation check
for x in S:
    e=x['ku'][-1]
    for i in (0,1):
        v=s[x['id']][i][-1]; m={'.':'.','?':'؟','!':'!'}.get(e)
        if m and v!=m: print('punct',x['id'],i,e,v)
