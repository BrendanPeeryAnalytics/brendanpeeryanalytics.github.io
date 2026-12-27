const $=id=>document.getElementById(id);
const github="https://github.com/BrendanPeeryAnalytics/";
const studies=[
["housing","Housing","Survey sampling · R","Student housing in Provo","Of 135 students who rated their housing, 68.9% were satisfied or very satisfied.","provo-student-housing-analysis","housing.png","We randomly selected 20 complexes and up to two buildings per complex. Our team collected 144 responses, including 136 from current students. One student skipped the overall question.","Location earned the strongest ratings. Only 120 students rated maintenance, so I used that number as its denominator. Incomplete door coverage and voluntary participation limit how far these results generalize. Original research with Whitney Tippets and Taran Stout."],
["wnba","Sports","R · Tableau · Sampling","The rise of the WNBA three","The share of attempts taken from three rose from 22.6% in 2002 to 34.8% in 2025. Accuracy was near 34% at both endpoints.","wnba-shot-selection","trend.png","I compared 734,664 recorded attempts over 24 seasons. I checked the two exports for matching plays before combining their columns to avoid counting each attempt twice.","A random sample of 12 seasons estimated an average annual share of 25.98%. The full 24-season average was 25.67%. Giving each shot equal weight instead produces 25.85% because some seasons had more attempts."],
["mlb","Sports","Linear regression · R","Did better-hitting MLB teams spend more?","For teams batting .270 versus .260, the estimated payroll gap fell from $5.36M to $3.14M after adjusting for season.","mlb-payroll-batting-average","payroll.png","I checked 250 team-seasons from 1990–1999, excluding 1994. After finding inconsistencies between payroll ranks and amounts, I rebuilt payroll totals from Lahman player salaries.","The season-adjusted estimate has a 95% interval of $0.90M to $5.37M with errors clustered by franchise. Payroll covers pitching and defense too. The association does not establish what spending more would do to batting average."],
["hospital","Healthcare","SQL · R · Database joins","What drives hospital stay lengths?","Stays over ten days made up 7.7% of bed records but accounted for 32.1% of recorded days.","hospital-management-sql","stays.png","I used SQL and R to summarize stay durations and surgery frequencies. The portfolio edition reconstructs aggregate counts from my original report. The 1,000 bed records had a median stay of three days and a mean of 5.13 days.","A patient can return for another visit. The project uses fictional admissions to show why joining surgery and bed records on patient ID alone can link a procedure to the wrong stay."],
["cap","Sports","Scenario analysis · ggplot2","An MLB salary cap and floor","Applying the November 2026 proposal to 30 teams put eight above the cap and twelve below the full floor.","mlb-salary-cap-analysis","infographic.png","I compared October 2026 tax payrolls with a proposed $258.2M cap and $180.2M floor for 2028. Each team outside the range moves only to the nearest boundary.","Using the one-year minimum of 90% of the floor reduces the combined shortfall by $216.24M. The proposal also included a three-year requirement. This snapshot cannot predict future payrolls."]
];
const data=[22.604279, 22.580967, 21.022603, 20.554667, 23.314991, 24.650344, 23.950654, 24.688615, 25.151495, 23.951709, 26.246164, 21.273038, 21.086986, 22.290133, 23.266733, 25.346839, 27.6704, 28.450844, 30.345589, 29.584715, 30.711417, 30.252591, 32.155692, 34.811462];
const points=data.map((v,i)=>[37+i*17.6,140-(v-20)*7.9]);
const line=points.map(p=>p.join(",")).join(" ");
$("graph").innerHTML=`<svg viewBox="0 0 465 176" role="img" aria-label="WNBA three-point attempt share from 2002 to 2025"><defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="#ffad76" stop-opacity=".28"/><stop offset="1" stop-color="#ffad76" stop-opacity="0"/></linearGradient></defs>
${[20,25,30,35].map(v=>`<g transform="translate(0 ${140-(v-20)*7.9})"><path d="M37 0H442" stroke="#456079" stroke-dasharray="3 4"/><text fill="#bbd2e2" y="4" font-size="12">${v}%</text></g>`).join("")}
<polygon points="37,148 ${line} 442,148" fill="url(#fade)"/><polyline points="${line}" fill="none" stroke="#ffab77" stroke-linejoin="round" stroke-width="3"/>
${[0,6,12,18,23].map(i=>`<text x="${points[i][0]}" y="168" fill="#c4daea" font-size="13" text-anchor="middle">${2002+i}</text>`).join("")}
<path id="guide" stroke="#fff" stroke-dasharray="3 4"/><circle id="dot" r="6" fill="#ffab77" stroke="#fff" stroke-width="2"/></svg>`;
function displaySeason(){
 const i=+$("season").value-2002,[x,y]=points[i];
 $("year").textContent=$("out").value=2002+i;
 $("rate").textContent=data[i].toFixed(1)+"%";
 $("dot").setAttribute("cx",x);$("dot").setAttribute("cy",y);
 $("guide").setAttribute("d",`M${x} ${y}V145`);
 $("season").setAttribute("aria-valuetext",(i+2002)+", "+$("rate").textContent);
}
$("season").oninput=displaySeason;displaySeason();
$("graph").onclick=e=>{const box=$("graph").querySelector("svg").getBoundingClientRect();$("season").value=2002+Math.round(((e.clientX-box.left)*465/box.width-37)/17.6);displaySeason()};
const visuals=[
[83,69.9,63.7,63.6,63.2,54.4,51.7].map((v,i)=>`<rect x="27" y="${12+i*13}" height="8" width="${v*2.25}" fill="#197367"/>`).join(""),
`<polyline points="${points.map(([x,y])=>[x/2,4+y*.66].join(",")).join(" ")}" stroke="#fdac72" fill="none" stroke-width="4"/>`,
[5.36,3.14,2.43].map((v,i)=>`<path d="M28 ${23+i*31}h${v*32}" stroke="#bb5027" stroke-width="4"/><circle cx="${28+v*32}" cy="${23+i*31}" r="8" fill="#152f46"/>`).join(""),
[77.6,44.5,14.7,23.4,7.7,32.1].map((v,i)=>`<rect x="24" y="${8+Math.floor(i/2)*34+i%2*12}" height="10" width="${v*2.4}" fill="${i%2?"#cd5728":"#136865"}"/>`).join(""),
'<rect x="10" y="52" width="220" height="19" fill="#d2c2a9"/>'+[433.1, 359.5, 341.9, 322.2, 315.8, 271.2, 269.2, 264.6, 257.5, 234.9, 234.4, 234.3, 225.9, 217.7, 215.1, 205.7, 194.8, 187.3, 154.7, 150.7, 144.6, 137.9, 137.8, 134.2, 123.2, 117.6, 114.2, 108.8, 92.6, 84.4].map((v,i)=>`<circle cx="${15+7.25*i}" cy="${114-v*.24}" r="3.3" fill="${v>258.2?"#b23e22":"#143551"}"/>`).join("")];
$("list").innerHTML=studies.map(([id,topic,method,title,summary,repo],i)=>`<article class="row" data-topic="${topic}"><div class="thumb" aria-hidden="true" style="--bg:${["#dcedea","#112f4c","#f2e6d8","#dfebf4","#f5ecdf"][i]}"><svg viewBox="0 0 240 110">${visuals[i]}</svg></div><div><div class="meta">0${i+1} &nbsp; / &nbsp; ${method}</div><h3><a href="#${id}">${title}</a></h3><p>${summary}</p><a class="check-link" style="position:relative;z-index:1;display:inline-block;margin-top:10px" href="${github+repo}/actions/workflows/reproduce.yml" aria-label="View automated checks for ${title}"><img style="max-width:100%;height:20px" src="${github+repo}/actions/workflows/reproduce.yml/badge.svg?branch=main" alt="View automated checks"></a></div><span class="arrow">↗</span></article>`).join("");
document.querySelectorAll(".filters button").forEach(button=>button.onclick=()=>{
 document.querySelectorAll(".filters button").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
 document.querySelectorAll(".row").forEach(row=>row.hidden=button.textContent!=="All"&&button.textContent!==row.dataset.topic);
});
const dialog=document.querySelector("dialog");
function openDetail(html){$("detail").innerHTML=html;dialog.showModal();dialog.scrollTop=0}
function route(){
 const study=studies.find(s=>s[0]===location.hash.slice(1));
 if(!study){if(dialog.open)dialog.close();return}
 const [id,topic,methods,title,summary,repo,img,method,discussion]=study;
 const dataNote={
  housing:"The analysis uses published rating counts. The sampling and cleaning example uses synthetic responses to protect participants.",
  hospital:"The analysis uses published counts. The SQLite demo uses fictional records to illustrate joins.",
  wnba:"The analysis starts with season and shot-zone totals, so you can run it without the two original play-by-play exports.",
  mlb:"The script compares the archived course data with payroll totals rebuilt from the Lahman R package.",
  cap:"The script applies both scenarios to the same 30-team payroll snapshot and rebuilds the charts."
 }[id];
 openDetail(`<div class="meta">${methods}</div><h2 id="title">${title}</h2><p>${summary}</p><a href="${img}" target="_blank" rel="noopener"><img src="${img}" alt="${title} chart. Open full size"></a><h3>How I approached it</h3><p>${method}</p><p>${discussion}</p><h3>Reproduce the results</h3><p>${dataNote}</p><p>Download the repository, install R 4.5.3 and Quarto${id==="hospital"?" plus the SQLite command-line tool":""}, then run this command from the project folder.</p><p><code style="display:block;padding:12px 14px;background:#eef5f3;color:#123c38;border-radius:6px;overflow-wrap:anywhere;font-size:0.9em">Rscript --vanilla run_all.R</code></p><p>The script restores package versions from <a class="textlink" href="${github+repo}/blob/main/renv.lock">renv.lock</a>, rebuilds the reports and checks the published figures. <a class="textlink" href="${github+repo}/actions/workflows/reproduce.yml">View GitHub Actions runs ↗</a></p><div class="actions"><a class="btn" href="${github+repo}">View on GitHub ↗</a><a class="textlink" href="${github+repo}/blob/main/${({housing:"full-study.qmd",wnba:"sampling-study.qmd",mlb:"course-study.qmd",hospital:"demo-study.qmd",cap:"logo-chart.R"})[id]}">Full workflow ↗</a>${id==="wnba"?'<a href="https://public.tableau.com/views/WNBA_Project_Brendan_17762887695870/Story1">Tableau story ↗</a>':""}</div>`)
}
window.addEventListener("hashchange",route);route();
document.querySelector(".close").onclick=()=>dialog.close();
dialog.onclose=()=>{if(studies.some(s=>"#"+s[0]===location.hash))history.replaceState(null,"",location.pathname+location.search)};
$("resume").onclick=()=>{
 openDetail(`<div class="meta">Applied Statistics &amp; Analytics</div><h2 id="title">Brendan R. Peery</h2><a class="textlink" href="${github}">github.com/BrendanPeeryAnalytics</a><p><a href="mailto:brendanpeery1@gmail.com">brendanpeery1@gmail.com</a></p><h3>Education</h3><p><b>Brigham Young University</b> · B.S. Statistics, in progress<br>Applied Statistics &amp; Analytics emphasis · 2024–present<br><b>Salt Lake Community College</b> · Associate of Science, 2022</p><h3>Experience</h3><p><b>BYU Life Sciences IT · Service Desk Technician</b><br>Support faculty and students with hardware, software and network issues. Coordinate security updates and maintain equipment records.</p><h3>Reproducible research</h3><p>I use renv to pin R package versions and GitHub Actions to check nine reports across five projects.</p><h3>Selected analysis</h3>${studies.slice(0,4).map(s=>`<p><b>${s[3]}</b> · ${s[4]}</p>`).join("")}<h3>Technical skills</h3><p>R, SQL, MySQL, SQLite, Tableau, ggplot2, Quarto, renv, Git, Docker, Linux fundamentals, GitHub Actions, continuous integration (CI), regression, survey sampling and experimental design</p><button class="btn" id="print">Print or save PDF</button>`);
 $("print").onclick=()=>window.print()
};
