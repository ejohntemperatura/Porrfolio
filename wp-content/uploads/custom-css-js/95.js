<!-- start Simple Custom CSS and JS -->
<script>
document.addEventListener("DOMContentLoaded", function() {

    // =============================================
    // IMAGE FLOAT MODAL
    // =============================================
    var modal = document.createElement("div");
    modal.id = "imgModal";
    modal.style.cssText = "display:none;position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.88);align-items:center;justify-content:center;cursor:zoom-out;backdrop-filter:blur(4px);";
    modal.innerHTML = '<img id="imgModal-img" style="max-width:90vw;max-height:90vh;object-fit:contain;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,0.7);animation:floatIn 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards;" alt="Preview"><span style="position:fixed;top:18px;right:26px;color:#fff;font-size:38px;font-weight:300;cursor:pointer;opacity:0.8;user-select:none;" id="imgModal-close">&times;</span>';
    document.body.appendChild(modal);

    var floatStyle = document.createElement("style");
    floatStyle.textContent = "@keyframes floatIn{from{transform:scale(0.5) translateY(30px);opacity:0}to{transform:scale(1) translateY(0);opacity:1}}";
    document.head.appendChild(floatStyle);

    var modalImg = document.getElementById("imgModal-img");

    function openModal(src) {
        modalImg.src = src;
        modal.style.display = "flex";
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        modal.style.display = "none";
        document.body.style.overflow = "";
        modalImg.src = "";
    }

    modal.addEventListener("click", function(e) {
        if (e.target === modal || e.target.id === "imgModal-close") closeModal();
    });
    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape") closeModal();
    });

    // Wire ALL cover images in moving columns
    document.querySelectorAll(".moving-column .wp-block-cover").forEach(function(block) {
        block.style.cursor = "zoom-in";
        block.addEventListener("click", function() {
            var img = block.querySelector("img");
            if (img) openModal(img.src);
        });
    });

    // =============================================
    // FEATURED PROJECTS OVERLAY
    // =============================================
    var overlay = document.createElement("div");
    overlay.id = "projOverlay";
    overlay.style.cssText = "display:none;position:fixed;inset:0;z-index:9998;background:rgba(5,10,25,0.93);backdrop-filter:blur(8px);align-items:flex-start;justify-content:center;overflow-y:auto;padding:60px 20px 40px;";

    function card(c1,c2,c3,title,desc,tags,github) {
        var t = tags.map(function(x){return '<span style="font-size:0.65rem;padding:3px 10px;border-radius:3px;background:rgba(0,200,255,0.08);color:#00c8ff;border:1px solid rgba(0,200,255,0.3);font-family:monospace;letter-spacing:0.05em;">'+x+'</span>';}).join("");
        var g = github
            ? '<a href="'+github+'" target="_blank" rel="noopener" style="font-size:0.72rem;color:#00c8ff;text-decoration:none;font-family:monospace;letter-spacing:0.08em;display:inline-flex;align-items:center;gap:5px;padding:5px 12px;border:1px solid rgba(0,200,255,0.4);border-radius:4px;transition:all 0.25s;animation:linkPulse 2.5s ease-in-out infinite;" onmouseover="this.style.background=\'rgba(0,200,255,0.15)\';this.style.boxShadow=\'0 0 12px rgba(0,200,255,0.4)\';this.style.borderColor=\'#00c8ff\'" onmouseout="this.style.background=\'transparent\';this.style.boxShadow=\'none\';this.style.borderColor=\'rgba(0,200,255,0.4)\'">&#128279; View Code</a>'
            : '<a href="#" style="font-size:0.72rem;color:#00c8ff;text-decoration:none;font-family:monospace;letter-spacing:0.08em;display:inline-flex;align-items:center;gap:5px;padding:5px 12px;border:1px solid rgba(0,200,255,0.4);border-radius:4px;">&#128279; View Code</a>';
        return '<div style="background:linear-gradient(135deg,#0d1f3c,#0a1628);border:1px solid rgba(0,200,255,0.2);border-radius:10px;overflow:hidden;display:flex;flex-direction:column;transition:transform 0.3s,box-shadow 0.3s,border-color 0.3s;position:relative;" onmouseover="this.style.transform=\'translateY(-6px)\';this.style.boxShadow=\'0 12px 40px rgba(0,200,255,0.15)\';this.style.borderColor=\'rgba(0,200,255,0.5)\'" onmouseout="this.style.transform=\'none\';this.style.boxShadow=\'none\';this.style.borderColor=\'rgba(0,200,255,0.2)\'">'
            // top glow line
            +'<div style="position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#00c8ff,transparent);z-index:2;"></div>'
            // banner with scan-line animation
            +'<div style="height:130px;background:'+c1+';position:relative;overflow:hidden;">'
            +'<div style="position:absolute;top:-20px;left:-20px;width:200px;height:200px;background:'+c2+';clip-path:polygon(0 0,70% 0,100% 100%,0 100%);opacity:0.7;"></div>'
            +'<div style="position:absolute;top:10px;left:30px;width:140px;height:140px;background:'+c3+';clip-path:polygon(20% 0%,100% 0%,80% 100%,0% 100%);opacity:0.6;"></div>'
            +'<div style="position:absolute;inset:0;background:repeating-linear-gradient(to bottom,transparent 0px,transparent 3px,rgba(0,0,0,0.08) 3px,rgba(0,0,0,0.08) 4px);pointer-events:none;"></div>'
            +'<div style="position:absolute;top:-100%;left:0;right:0;height:40%;background:linear-gradient(to bottom,transparent,rgba(0,200,255,0.08),transparent);animation:scanLine 3s linear infinite;pointer-events:none;"></div>'
            +'<div style="position:absolute;bottom:10px;right:14px;font-size:1.4rem;opacity:0.25;">&#128193;</div>'
            +'</div>'
            // body
            +'<div style="padding:16px 18px;display:flex;flex-direction:column;gap:8px;flex:1;">'
            +'<div style="font-family:\'Courier New\',monospace;font-size:0.82rem;font-weight:700;color:#00c8ff;text-transform:uppercase;letter-spacing:0.1em;text-shadow:0 0 8px rgba(0,200,255,0.4);">'+title+'</div>'
            +'<div style="font-family:\'Courier New\',monospace;font-size:0.72rem;color:rgba(180,230,255,0.7);line-height:1.6;">'+desc+'</div>'
            +'<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:2px;">'+t+'</div>'
            +'<div style="margin-top:10px;padding-top:10px;border-top:1px solid rgba(0,200,255,0.1);">'+g+'</div>'
            +'</div></div>';
    }

    overlay.innerHTML = '<span style="position:fixed;top:18px;right:26px;color:#fff;font-size:38px;font-weight:300;cursor:pointer;opacity:0.8;z-index:9999;user-select:none;" id="projClose">&times;</span>'
        +'<div style="width:100%;max-width:1000px;">'
        +'<h2 style="text-align:center;font-family:sans-serif;font-size:2rem;font-weight:700;color:#fff;margin-bottom:36px;">Featured <span style="color:#a855f7;">Projects</span></h2>'
        +'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;">'
        + card("#1a3a6b","#2176ae","#38b6ff","To-Do List App","A clean and intuitive task management app with add, complete, and delete functionality. Built for productivity.",["JavaScript","HTML","CSS"],"https://github.com/ejohntemperatura/todolist")
        + card("#0d2b45","#1565c0","#42a5f5","WordPuz","A word puzzle game with dynamic board generation, score tracking, and timed challenges.",["React","Node.js","MongoDB"],"https://github.com/ejohntemperatura/wordPuz")
        + card("#1b2a4a","#283593","#5c6bc0","Portfolio Website","Responsive personal portfolio with animated sections and dark theme.",["WordPress","CSS","JS"])
        + card("#0a1f3c","#0077b6","#00b4d8","Auth System","Secure login with JWT tokens, role-based access control, and OAuth2.",["PHP","JWT","OAuth2"],"https://github.com/ejohntemperatura/authorization-app")
        + card("#162032","#1976d2","#64b5f6","Score Recorder","A score tracking app for games and competitions with player management and history logs.",["Vue.js","Chart.js","REST API"],"https://github.com/ejohntemperatura/scorerecorder")
        + card("#0f1e35","#1565c0","#29b6f6","Chat Application","Real-time messaging with WebSocket, group rooms, and file sharing.",["Socket.io","Node.js","React"],"https://github.com/ejohntemperatura/chat-app")
        +'</div></div>';
    document.body.appendChild(overlay);

    // Add animation keyframes
    var animStyle = document.createElement("style");
    animStyle.textContent = ""
        + "@keyframes overlayFadeIn{from{opacity:0}to{opacity:1}}"
        + "@keyframes cardDrop{from{opacity:0;transform:translateY(-60px) scale(0.8) rotate(-3deg)}to{opacity:1;transform:translateY(0) scale(1) rotate(0deg)}}"
        + "@keyframes scanLine{0%{top:-40%}100%{top:140%}}"
        + "@keyframes linkPulse{0%,100%{box-shadow:0 0 4px rgba(0,200,255,0.2)}50%{box-shadow:0 0 12px rgba(0,200,255,0.5)}}"
        + "#projOverlay{animation:overlayFadeIn 0.3s ease forwards;}";
    document.head.appendChild(animStyle);

    function openOverlay() {
        overlay.style.display = "flex";
        document.body.style.overflow = "hidden";
        // Stagger each card
        var cards = overlay.querySelectorAll("div[style*='border-radius:12px']");
        cards.forEach(function(c, i) {
            c.style.opacity = "0";
            c.style.animation = "none";
            setTimeout(function() {
                c.style.animation = "cardDrop 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards";
                c.style.animationDelay = "0s";
            }, i * 100);
        });
    }

    overlay.addEventListener("click", function(e) {
        if (e.target === overlay || e.target.id === "projClose") {
            overlay.style.display = "none";
            document.body.style.overflow = "";
        }
    });
    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape" && overlay.style.display !== "none") {
            overlay.style.display = "none";
            document.body.style.overflow = "";
        }
    });

    // Wire "Featured Projects" button
    setTimeout(function() {
        document.querySelectorAll(".wp-block-button__link, .wp-element-button").forEach(function(el) {
            if (el.textContent.trim().toLowerCase().replace(/\s+/g,"") === "featuredprojects") {
                el.addEventListener("click", function(e) {
                    e.preventDefault();
                    openOverlay();
                });
            }
        });
    }, 300);

    // =============================================
    // FLOATING CONTACT ICONS
    // =============================================
    var contactFloat = document.createElement("div");
    contactFloat.id = "contact-float";
    contactFloat.innerHTML =
        '<a class="contact-icon" href="mailto:ejohntem@gmail.com" data-tip="ejohntem@gmail.com" aria-label="Email">'
        +'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00c8ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/></svg>'
        +'</a>'
        +'<a class="contact-icon" href="https://github.com/ejohntemperatura" target="_blank" rel="noopener" data-tip="GitHub" aria-label="GitHub">'
        +'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="#00c8ff"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>'
        +'</a>';
    document.body.appendChild(contactFloat);

    // =============================================
    // DECORATIVE PEEKING ROBOT
    // =============================================
    var robotEl = document.createElement("div");
    robotEl.id = "peeking-robot";
    robotEl.innerHTML = '<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;">'
        +'<line x1="50" y1="10" x2="50" y2="22" stroke="#00c8ff" stroke-width="3" stroke-linecap="round"/>'
        +'<circle cx="50" cy="8" r="4" fill="#00c8ff"/>'
        +'<rect x="20" y="22" width="60" height="48" rx="10" fill="#0d1f3c" stroke="#00c8ff" stroke-width="2"/>'
        +'<circle cx="37" cy="42" r="8" fill="#001a2e"/><circle cx="63" cy="42" r="8" fill="#001a2e"/>'
        +'<circle cx="37" cy="42" r="5" fill="#00c8ff" opacity="0.9"/><circle cx="63" cy="42" r="5" fill="#00c8ff" opacity="0.9"/>'
        +'<circle cx="39" cy="40" r="2" fill="#fff" opacity="0.6"/><circle cx="65" cy="40" r="2" fill="#fff" opacity="0.6"/>'
        +'<rect x="33" y="58" width="34" height="6" rx="3" fill="#00c8ff" opacity="0.7"/>'
        +'<rect x="37" y="59" width="6" height="4" rx="1" fill="#001a2e"/>'
        +'<rect x="47" y="59" width="6" height="4" rx="1" fill="#001a2e"/>'
        +'<rect x="57" y="59" width="6" height="4" rx="1" fill="#001a2e"/>'
        +'<rect x="42" y="70" width="16" height="10" rx="3" fill="#0d1f3c" stroke="#00c8ff" stroke-width="1.5"/>'
        +'<rect x="15" y="80" width="70" height="55" rx="10" fill="#0a1628" stroke="#00c8ff" stroke-width="2"/>'
        +'<circle cx="50" cy="100" r="8" fill="#00c8ff" opacity="0.15"/>'
        +'<circle cx="50" cy="100" r="4" fill="#00c8ff" opacity="0.6"/>'
        +'<circle cx="22" cy="95" r="3" fill="#00c8ff" opacity="0.5"/>'
        +'<circle cx="78" cy="95" r="3" fill="#00c8ff" opacity="0.5"/>'
        +'<rect x="0" y="85" width="18" height="10" rx="5" fill="#0d1f3c" stroke="#00c8ff" stroke-width="1.5"/>'
        +'<rect x="82" y="85" width="18" height="10" rx="5" fill="#0d1f3c" stroke="#00c8ff" stroke-width="1.5"/>'
        +'</svg>';
    document.body.appendChild(robotEl);

    // =============================================
    // HERO: typing cursor + floating tech icons
    // =============================================
    var heading = document.querySelector(".wp-block-column.hero .wp-block-heading");
    if (heading) {
        var cur = document.createElement("span");
        cur.textContent = "_";
        cur.style.cssText = "display:inline-block;margin-left:4px;color:#00c8ff;animation:blink 1s step-end infinite;";
        var bs = document.createElement("style");
        bs.textContent = "@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}";
        document.head.appendChild(bs);
        heading.appendChild(cur);
    }

    var hero = document.querySelector(".wp-block-column.hero");
    if (hero) {
        var pc = document.createElement("canvas");
        pc.style.cssText = "position:absolute;top:0;left:0;width:100%;height:100%;z-index:1;pointer-events:none;";
        hero.prepend(pc);
        var ctx2 = pc.getContext("2d");
        function rp() { pc.width = hero.offsetWidth; pc.height = hero.offsetHeight; }
        rp(); window.addEventListener("resize", rp);
        var defs = [{l:"JS",c:"#f7df1e",b:"#323330"},{l:"TS",c:"#3178c6",b:"#fff"},{l:"PY",c:"#3572A5",b:"#ffd343"},
            {l:"PHP",c:"#8892be",b:"#232531"},{l:"CSS",c:"#264de4",b:"#fff"},{l:"HTML",c:"#e34c26",b:"#fff"},
            {l:"REACT",c:"#61dafb",b:"#20232a"},{l:"VUE",c:"#42b883",b:"#35495e"},{l:"NODE",c:"#68a063",b:"#fff"},
            {l:"GIT",c:"#f05032",b:"#fff"},{l:"SQL",c:"#00758f",b:"#f29111"},{l:"DOCKER",c:"#2496ed",b:"#fff"}];
        var sz = 44;
        var imgs = defs.map(function(d) {
            var o = document.createElement("canvas"); o.width = o.height = sz;
            var x = o.getContext("2d"), r = 8;
            x.beginPath(); x.moveTo(r,0); x.lineTo(sz-r,0); x.quadraticCurveTo(sz,0,sz,r);
            x.lineTo(sz,sz-r); x.quadraticCurveTo(sz,sz,sz-r,sz); x.lineTo(r,sz);
            x.quadraticCurveTo(0,sz,0,sz-r); x.lineTo(0,r); x.quadraticCurveTo(0,0,r,0); x.closePath();
            x.fillStyle=d.b; x.fill();
            var fs = d.l.length>3?9:d.l.length>2?11:14;
            x.font="bold "+fs+"px monospace"; x.fillStyle=d.c; x.textAlign="center"; x.textBaseline="middle";
            x.fillText(d.l,sz/2,sz/2); return o;
        });
        var icons = Array.from({length:24},function(){
            var i=Math.floor(Math.random()*imgs.length), a=Math.random()*Math.PI*2, sp=0.2+Math.random()*0.4;
            return {img:imgs[i],x:Math.random()*pc.width,y:Math.random()*pc.height,dx:Math.cos(a)*sp,dy:Math.sin(a)*sp,
                size:sz*(0.5+Math.random()*0.7),alpha:0.1+Math.random()*0.2,rot:Math.random()*Math.PI*2,drot:(Math.random()-0.5)*0.007};
        });
        function di() {
            ctx2.clearRect(0,0,pc.width,pc.height);
            icons.forEach(function(ic){
                ctx2.save(); ctx2.globalAlpha=ic.alpha;
                ctx2.translate(ic.x+ic.size/2,ic.y+ic.size/2); ctx2.rotate(ic.rot);
                ctx2.drawImage(ic.img,-ic.size/2,-ic.size/2,ic.size,ic.size); ctx2.restore();
                ic.x+=ic.dx; ic.y+=ic.dy; ic.rot+=ic.drot;
                if(ic.x>pc.width+ic.size) ic.x=-ic.size;
                if(ic.x<-ic.size) ic.x=pc.width+ic.size;
                if(ic.y>pc.height+ic.size) ic.y=-ic.size;
                if(ic.y<-ic.size) ic.y=pc.height+ic.size;
            });
            requestAnimationFrame(di);
        }
        di();
    }

});
</script>
<!-- end Simple Custom CSS and JS -->
