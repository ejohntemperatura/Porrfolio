<script>
document.addEventListener("DOMContentLoaded", function() {
    const modal = document.getElementById("myModal");
    const modalImg = document.getElementById("myModal-content");

    // --- Typing cursor on hero heading ---
    const heading = document.querySelector(".wp-block-column.hero .wp-block-heading");
    if (heading) {
        const cursor = document.createElement("span");
        cursor.textContent = "_";
        cursor.style.cssText = "display:inline-block;margin-left:4px;color:#00c8ff;animation:blink 1s step-end infinite;";
        const style = document.createElement("style");
        style.textContent = "@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}";
        document.head.appendChild(style);
        heading.appendChild(cursor);
    }

    // --- Featured Projects button — injected right after the hero paragraph ---
    const heroPara = document.querySelector(".wp-block-column.hero p");
    if (heroPara) {
        const folderBtn = document.createElement("button");
        folderBtn.id = "featured-folder-btn";
        folderBtn.innerHTML = '<span class="folder-icon">📁</span><span class="folder-label">Featured Projects</span>';
        heroPara.parentNode.insertBefore(folderBtn, heroPara.nextSibling);

        const overlay = document.getElementById("projects-overlay");

        folderBtn.addEventListener("click", function() {
            overlay.classList.add("is-open");
            document.body.style.overflow = "hidden";
        });

        document.getElementById("projects-close").addEventListener("click", function() {
            overlay.classList.remove("is-open");
            document.body.style.overflow = "";
        });

        overlay.addEventListener("click", function(e) {
            if (e.target === overlay) {
                overlay.classList.remove("is-open");
                document.body.style.overflow = "";
            }
        });

        document.addEventListener("keydown", function(e) {
            if (e.key === "Escape" && overlay.classList.contains("is-open")) {
                overlay.classList.remove("is-open");
                document.body.style.overflow = "";
            }
        });
    }

    // --- Floating tech icons in hero panel ---
    const hero = document.querySelector(".wp-block-column.hero");
    if (hero) {
        const pCanvas = document.createElement("canvas");
        pCanvas.style.cssText = "position:absolute;top:0;left:0;width:100%;height:100%;z-index:1;pointer-events:none;";
        hero.prepend(pCanvas);
        const pc = pCanvas.getContext("2d");

        function resizeP() { pCanvas.width = hero.offsetWidth; pCanvas.height = hero.offsetHeight; }
        resizeP();
        window.addEventListener("resize", resizeP);

        const iconDefs = [
            { label: "JS",    color: "#f7df1e", bg: "#323330" },
            { label: "TS",    color: "#3178c6", bg: "#fff"    },
            { label: "PY",    color: "#3572A5", bg: "#ffd343" },
            { label: "PHP",   color: "#8892be", bg: "#232531" },
            { label: "CSS",   color: "#264de4", bg: "#fff"    },
            { label: "HTML",  color: "#e34c26", bg: "#fff"    },
            { label: "SQL",   color: "#00758f", bg: "#f29111" },
            { label: "JAVA",  color: "#f89820", bg: "#5382a1" },
            { label: "C++",   color: "#00599c", bg: "#fff"    },
            { label: "C#",    color: "#9b4f96", bg: "#fff"    },
            { label: "GO",    color: "#00acd7", bg: "#fff"    },
            { label: "RUST",  color: "#ce422b", bg: "#fff"    },
            { label: "RUBY",  color: "#cc342d", bg: "#fff"    },
            { label: "SWIFT", color: "#f05138", bg: "#fff"    },
            { label: "BASH",  color: "#4eaa25", bg: "#1a1a1a" },
            { label: "VUE",   color: "#42b883", bg: "#35495e" },
            { label: "REACT", color: "#61dafb", bg: "#20232a" },
            { label: "NODE",  color: "#68a063", bg: "#fff"    },
            { label: "GIT",   color: "#f05032", bg: "#fff"    },
            { label: "DOCKER",color: "#2496ed", bg: "#fff"    },
        ];

        const iconSize = 44;
        const iconImgs = iconDefs.map(function(def) {
            const oc = document.createElement("canvas");
            oc.width = oc.height = iconSize;
            const ox = oc.getContext("2d");
            const r = 8;
            ox.beginPath();
            ox.moveTo(r, 0); ox.lineTo(iconSize - r, 0);
            ox.quadraticCurveTo(iconSize, 0, iconSize, r);
            ox.lineTo(iconSize, iconSize - r);
            ox.quadraticCurveTo(iconSize, iconSize, iconSize - r, iconSize);
            ox.lineTo(r, iconSize);
            ox.quadraticCurveTo(0, iconSize, 0, iconSize - r);
            ox.lineTo(0, r);
            ox.quadraticCurveTo(0, 0, r, 0);
            ox.closePath();
            ox.fillStyle = def.bg;
            ox.fill();
            const fs = def.label.length > 3 ? 9 : def.label.length > 2 ? 11 : 14;
            ox.font = "bold " + fs + "px 'Courier New', monospace";
            ox.fillStyle = def.color;
            ox.textAlign = "center";
            ox.textBaseline = "middle";
            ox.fillText(def.label, iconSize / 2, iconSize / 2);
            return oc;
        });

        const icons = Array.from({length: 28}, function() {
            const idx = Math.floor(Math.random() * iconImgs.length);
            const speed = 0.25 + Math.random() * 0.45;
            const angle = Math.random() * Math.PI * 2;
            return {
                img:   iconImgs[idx],
                x:     Math.random() * pCanvas.width,
                y:     Math.random() * pCanvas.height,
                dx:    Math.cos(angle) * speed,
                dy:    Math.sin(angle) * speed,
                size:  iconSize * (0.55 + Math.random() * 0.7),
                alpha: 0.12 + Math.random() * 0.22,
                rot:   Math.random() * Math.PI * 2,
                drot:  (Math.random() - 0.5) * 0.008
            };
        });

        function drawIcons() {
            pc.clearRect(0, 0, pCanvas.width, pCanvas.height);
            icons.forEach(function(ic) {
                pc.save();
                pc.globalAlpha = ic.alpha;
                pc.translate(ic.x + ic.size / 2, ic.y + ic.size / 2);
                pc.rotate(ic.rot);
                pc.drawImage(ic.img, -ic.size / 2, -ic.size / 2, ic.size, ic.size);
                pc.restore();
                ic.x += ic.dx; ic.y += ic.dy; ic.rot += ic.drot;
                if (ic.x > pCanvas.width  + ic.size) ic.x = -ic.size;
                if (ic.x < -ic.size)                  ic.x = pCanvas.width + ic.size;
                if (ic.y > pCanvas.height + ic.size)  ic.y = -ic.size;
                if (ic.y < -ic.size)                  ic.y = pCanvas.height + ic.size;
            });
            requestAnimationFrame(drawIcons);
        }
        drawIcons();
    }

    // --- Matrix rain canvas background ---
    const wrapper = document.querySelector(".vertical-marquee-wrapper");
    if (wrapper) {
        const canvas = document.createElement("canvas");
        canvas.style.cssText = "position:absolute;top:0;left:0;width:100%;height:100%;z-index:0;opacity:0.18;pointer-events:none;";
        wrapper.prepend(canvas);

        const ctx = canvas.getContext("2d");
        function resize() { canvas.width = wrapper.offsetWidth; canvas.height = wrapper.offsetHeight; }
        resize();
        window.addEventListener("resize", resize);

        const chars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノ{}[]<>/\\|;:".split("");
        const fontSize = 13;
        let cols = Math.floor(canvas.width / fontSize);
        let drops = Array(cols).fill(1);

        function draw() {
            ctx.fillStyle = "rgba(10, 15, 30, 0.18)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "#00ffb4";
            ctx.font = fontSize + "px monospace";
            cols = Math.floor(canvas.width / fontSize);
            if (drops.length !== cols) drops = Array(cols).fill(1);
            drops.forEach(function(y, i) {
                const char = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillText(char, i * fontSize, y * fontSize);
                if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
                drops[i]++;
            });
        }
        setInterval(draw, 50);
    }

    // --- Infinite loop: clone each moving column's content ---
    document.querySelectorAll(".moving-column").forEach(function(col) {
        const clone = col.innerHTML;
        col.innerHTML = clone + clone;
    });

    // --- Make ALL cover images in moving columns clickable ---
    document.querySelectorAll(".moving-column .wp-block-cover").forEach(function(block) {
        block.style.cursor = "zoom-in";
        block.addEventListener("click", function() {
            const img = block.querySelector(".wp-block-cover__image-background");
            if (img) {
                modalImg.src = img.src;
                modalImg.alt = img.alt || "";
                modal.classList.add("is-visible");
                document.body.style.overflow = "hidden";
            }
        });
    });

    // --- Close image modal ---
    modal.addEventListener("click", function(e) {
        if (e.target === modal || e.target.id === "myModal-close") closeModal();
    });

    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape") closeModal();
    });

    function closeModal() {
        modal.classList.remove("is-visible");
        document.body.style.overflow = "";
        setTimeout(function() { modalImg.src = ""; }, 300);
    }
});
</script>
