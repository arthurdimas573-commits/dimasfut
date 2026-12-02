const express=require("express");
const path=require("path");
const app=express();
const PORT=process.env.PORT||3000;
app.use(express.static(path.join(__dirname,"public")));
app.get("/health",(_req,res)=>res.json({ok:true,service:"DIMASFUT"}));
function need(name){if(!process.env[name])throw new Error(`Configure ${name} nas variáveis de ambiente do servidor`);return process.env[name];}
app.get("/api/matches",async(_req,res)=>{try{
const token=need("FOOTBALL_DATA_TOKEN");
const competitions=(process.env.FOOTBALL_COMPETITIONS||"PL,PD,SA,BL1,FL1,CL,BSA").split(",").map(x=>x.trim()).filter(Boolean);
const today=new Date(),dateFrom=today.toISOString().slice(0,10),dateTo=new Date(today.getTime()+7*86400000).toISOString().slice(0,10);
const responses=await Promise.all(competitions.map(async code=>{const r=await fetch(`https://api.football-data.org/v4/competitions/${encodeURIComponent(code)}/matches?dateFrom=${dateFrom}&dateTo=${dateTo}`,{headers:{"X-Auth-Token":token}});if(!r.ok)return[];const d=await r.json();return(d.matches||[]).map(m=>({home:m.homeTeam?.name||"Time a definir",away:m.awayTeam?.name||"Time a definir",competition:m.competition?.name||code,utcDate:m.utcDate,status:m.status}));}));
const matches=responses.flat().sort((a,b)=>new Date(a.utcDate)-new Date(b.utcDate));res.json({matches});
}catch(e){res.status(503).json({error:e.message});}});
app.get("/api/search",async(req,res)=>{try{
const home=String(req.query.home||"").trim(),away=String(req.query.away||"").trim();
if(!home||!away)return res.status(400).json({error:"Informe os dois times."});
if(home.length>100||away.length>100)return res.status(400).json({error:"Nome de time muito longo."});
const key=need("TAVILY_API_KEY"),query=`"${home}" "${away}" transmissão oficial ao vivo onde assistir`;
const r=await fetch("https://api.tavily.com/search",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({api_key:key,query,search_depth:"basic",topic:"general",max_results:10,include_answer:false})});
if(!r.ok)throw new Error(`Serviço de pesquisa retornou ${r.status}`);
const d=await r.json(),results=(d.results||[]).map(x=>({title:x.title,url:x.url,description:x.content,domain:(()=>{try{return new URL(x.url).hostname}catch{return""}})()})).filter(x=>/^https?:\/\//i.test(x.url||""));
res.json({results,notice:"Resultados de pesquisa não são confirmação de direitos de transmissão."});
}catch(e){res.status(503).json({error:e.message});}});
app.listen(PORT,"0.0.0.0",()=>console.log(`DIMASFUT rodando na porta ${PORT}`));
