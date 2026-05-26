/* ==========================================================================
   DEFAULT CAFETERIA DATA
   ========================================================================== */
const DEFAULT_UNIVERSITIES = {
    "한국대학교": {
        cafeterias: ["학생회관 식당", "기숙사 식당", "교직원 식당"],
        menus: [
            { id: "h-1", name: "제육볶음 정식", price: 5500, category: "한식", cafeteria: "학생회관 식당", time: "lunch", emoji: "🍱" },
            { id: "h-2", name: "뚝배기 불고기", price: 6500, category: "한식", cafeteria: "학생회관 식당", time: "lunch", emoji: "🍲" },
            { id: "h-3", name: "순두부찌개", price: 5000, category: "한식", cafeteria: "학생회관 식당", time: "all", emoji: "🥣" },
            { id: "h-4", name: "치즈 돈까스", price: 6500, category: "양식", cafeteria: "학생회관 식당", time: "all", emoji: "🥩" },
            { id: "h-5", name: "봉골레 파스타", price: 7500, category: "양식", cafeteria: "교직원 식당", time: "lunch", emoji: "🍝" },
            { id: "h-6", name: "해물 짬뽕", price: 6000, category: "중식", cafeteria: "학생회관 식당", time: "dinner", emoji: "🍜" },
            { id: "h-7", name: "연어 아보카도 덮밥", price: 9000, category: "일식", cafeteria: "교직원 식당", time: "lunch", emoji: "🍣" },
            { id: "h-8", name: "소고기 쌀국수", price: 6500, category: "아시안", cafeteria: "기숙사 식당", time: "dinner", emoji: "🍜" },
            { id: "h-9", name: "참치마요 김밥 & 라면", price: 4500, category: "분식", cafeteria: "학생회관 식당", time: "all", emoji: "🍙" },
            { id: "h-10", name: "싸이버거 세트", price: 6800, category: "패스트푸드", cafeteria: "학생회관 식당", time: "all", emoji: "🍔" },
            { id: "h-11", name: "리코타 치즈 샐러드", price: 5500, category: "샐러드/비건", cafeteria: "기숙사 식당", time: "breakfast", emoji: "🥗" },
            { id: "h-12", name: "아메리칸 블랙퍼스트", price: 4000, category: "양식", cafeteria: "기숙사 식당", time: "breakfast", emoji: "🍳" }
        ]
    },
    "서울대학교": {
        cafeterias: ["학생회관 식당", "자하연 식당", "전망대 식당", "기숙사 식당"],
        menus: [
            { id: "s-1", name: "김치찌개", price: 4500, category: "한식", cafeteria: "학생회관 식당", time: "all", emoji: "🥘" },
            { id: "s-2", name: "자하연 와플", price: 2500, category: "분식", cafeteria: "자하연 식당", time: "all", emoji: "🧇" },
            { id: "s-3", name: "등심 돈까스", price: 6000, category: "양식", cafeteria: "학생회관 식당", time: "lunch", emoji: "🍛" },
            { id: "s-4", name: "마파두부 덮밥", price: 5500, category: "중식", cafeteria: "자하연 식당", time: "lunch", emoji: "🍛" },
            { id: "s-5", name: "연어 덮밥", price: 8500, category: "일식", cafeteria: "전망대 식당", time: "lunch", emoji: "🍣" },
            { id: "s-6", name: "두부 샐러드 보울", price: 5000, category: "샐러드/비건", cafeteria: "기숙사 식당", time: "breakfast", emoji: "🥗" },
            { id: "s-7", name: "육개장", price: 6000, category: "한식", cafeteria: "전망대 식당", time: "dinner", emoji: "🍲" },
            { id: "s-8", name: "카레라이스", price: 4000, category: "일식", cafeteria: "기숙사 식당", time: "dinner", emoji: "🍛" }
        ]
    },
    "미래융합대학교": {
        cafeterias: ["중앙관 식당", "IT공학관 식당"],
        menus: [
            { id: "m-1", name: "치킨마요 덮밥", price: 4800, category: "한식", cafeteria: "중앙관 식당", time: "all", emoji: "🍗" },
            { id: "m-2", name: "돌솥 비빔밥", price: 5500, category: "한식", cafeteria: "중앙관 식당", time: "lunch", emoji: "🍚" },
            { id: "m-3", name: "수제 고구마 돈까스", price: 7000, category: "양식", cafeteria: "IT공학관 식당", time: "lunch", emoji: "🥩" },
            { id: "m-4", name: "새우 튀김 우동", price: 5000, category: "일식", cafeteria: "중앙관 식당", time: "dinner", emoji: "🍥" },
            { id: "m-5", name: "짜장면 & 만두", price: 5000, category: "중식", cafeteria: "IT공학관 식당", time: "lunch", emoji: "🍜" },
            { id: "m-6", name: "아보카도 샐러드", price: 6000, category: "샐러드/비건", cafeteria: "IT공학관 식당", time: "breakfast", emoji: "🥗" }
        ]
    }
};

/* ==========================================================================
   WEB AUDIO API SYNTHESIZER
   ========================================================================== */
class SoundEngine {
    constructor() {
        this.ctx = null;
        this.enabled = true;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx.state === "suspended") {
            this.ctx.resume();
        }
    }

    toggle(state) {
        this.enabled = state;
    }

    playClick() {
        if (!this.enabled) return;
        this.init();
        
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = "sine";
        osc.frequency.setValueAtTime(800, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.05);
        
        gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start();
        osc.stop(this.ctx.currentTime + 0.05);
    }

    playTick() {
        if (!this.enabled) return;
        this.init();

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = "triangle";
        osc.frequency.setValueAtTime(440, this.ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(220, this.ctx.currentTime + 0.03);
        
        gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.03);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start();
        osc.stop(this.ctx.currentTime + 0.03);
    }

    playSuccess() {
        if (!this.enabled) return;
        this.init();

        const now = this.ctx.currentTime;
        const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5 (Arpeggio)
        
        notes.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + idx * 0.1);
            
            gain.gain.setValueAtTime(0, now + idx * 0.1);
            gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.1 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.35);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.start(now + idx * 0.1);
            osc.stop(now + idx * 0.1 + 0.4);
        });
    }

    playTriumph() {
        if (!this.enabled) return;
        this.init();

        const now = this.ctx.currentTime;
        const notes = [349.23, 440.00, 523.25, 698.46, 523.25, 698.46]; // F4, A4, C5, F5, C5, F5
        const timing = [0, 0.08, 0.16, 0.24, 0.38, 0.48];
        const durations = [0.15, 0.15, 0.15, 0.2, 0.15, 0.45];
        
        notes.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = "triangle";
            osc.frequency.setValueAtTime(freq, now + timing[idx]);
            
            gain.gain.setValueAtTime(0, now + timing[idx]);
            gain.gain.linearRampToValueAtTime(0.1, now + timing[idx] + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + timing[idx] + durations[idx]);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.start(now + timing[idx]);
            osc.stop(now + timing[idx] + durations[idx]);
        });
    }
}

const sound = new SoundEngine();

/* ==========================================================================
   APP STATE MANAGEMENT
   ========================================================================== */
class AppState {
    constructor() {
        // Load data from LocalStorage or initialize with defaults
        const storedUnivs = localStorage.getItem("haksik_univs");
        if (storedUnivs) {
            try {
                this.universities = JSON.parse(storedUnivs);
            } catch (e) {
                this.universities = DEFAULT_UNIVERSITIES;
            }
        } else {
            this.universities = DEFAULT_UNIVERSITIES;
            this.saveUniversities();
        }

        // Set initial university
        const storedCurrentUniv = localStorage.getItem("haksik_current_univ");
        this.currentUniv = (storedCurrentUniv && this.universities[storedCurrentUniv]) 
            ? storedCurrentUniv 
            : Object.keys(this.universities)[0] || "";

        // Load History
        const storedHistory = localStorage.getItem("haksik_history");
        if (storedHistory) {
            try {
                this.history = JSON.parse(storedHistory);
            } catch (e) {
                this.history = [];
            }
        } else {
            this.history = [];
        }

        // Load Settings
        const storedSound = localStorage.getItem("haksik_sound_enabled");
        this.soundEnabled = storedSound !== "false";
        sound.toggle(this.soundEnabled);

        const storedTheme = localStorage.getItem("haksik_theme");
        this.theme = storedTheme || "dark";

        // Current UI states
        this.activeFilters = {
            cafeterias: [],
            categories: [],
            maxPrice: 15000,
            mealTime: "all"
        };
        this.currentRecommendation = null;
    }

    saveUniversities() {
        localStorage.setItem("haksik_univs", JSON.stringify(this.universities));
    }

    saveHistory() {
        localStorage.setItem("haksik_history", JSON.stringify(this.history));
    }

    saveSettings() {
        localStorage.setItem("haksik_sound_enabled", this.soundEnabled);
        localStorage.setItem("haksik_theme", this.theme);
        localStorage.setItem("haksik_current_univ", this.currentUniv);
    }

    getCurrentMenus() {
        if (!this.currentUniv || !this.universities[this.currentUniv]) return [];
        return this.universities[this.currentUniv].menus;
    }

    getCurrentCafeterias() {
        if (!this.currentUniv || !this.universities[this.currentUniv]) return [];
        return this.universities[this.currentUniv].cafeterias;
    }

    getFilteredMenus() {
        const allMenus = this.getCurrentMenus();
        return allMenus.filter(menu => {
            // Filter by Cafeteria
            if (this.activeFilters.cafeterias.length > 0 && !this.activeFilters.cafeterias.includes(menu.cafeteria)) {
                return false;
            }
            // Filter by Category
            if (this.activeFilters.categories.length > 0 && !this.activeFilters.categories.includes(menu.category)) {
                return false;
            }
            // Filter by Price
            if (menu.price > this.activeFilters.maxPrice) {
                return false;
            }
            // Filter by Meal Time
            if (this.activeFilters.mealTime !== "all" && menu.time !== "all" && menu.time !== this.activeFilters.mealTime) {
                return false;
            }
            return true;
        });
    }

    addUniversity(name) {
        if (!name || this.universities[name]) return false;
        this.universities[name] = {
            cafeterias: [],
            menus: []
        };
        this.saveUniversities();
        return true;
    }

    deleteUniversity(name) {
        if (!this.universities[name]) return false;
        delete this.universities[name];
        this.saveUniversities();
        
        // Adjust current selection if deleted
        if (this.currentUniv === name) {
            this.currentUniv = Object.keys(this.universities)[0] || "";
            this.saveSettings();
        }
        return true;
    }

    addMenu(univName, menuObj) {
        if (!this.universities[univName]) return false;
        
        // Add cafeteria if not exists
        if (!this.universities[univName].cafeterias.includes(menuObj.cafeteria)) {
            this.universities[univName].cafeterias.push(menuObj.cafeteria);
        }

        const newMenu = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
            ...menuObj,
            price: parseInt(menuObj.price, 10)
        };

        this.universities[univName].menus.push(newMenu);
        this.saveUniversities();
        return true;
    }

    deleteMenu(univName, menuId) {
        if (!this.universities[univName]) return false;
        
        const menuIndex = this.universities[univName].menus.findIndex(m => m.id === menuId);
        if (menuIndex === -1) return false;

        const deletedMenu = this.universities[univName].menus[menuIndex];
        this.universities[univName].menus.splice(menuIndex, 1);

        // Clean up cafeteria if no menus left in it
        const remainingCafeterias = new Set(this.universities[univName].menus.map(m => m.cafeteria));
        this.universities[univName].cafeterias = this.universities[univName].cafeterias.filter(c => remainingCafeterias.has(c) || c === deletedMenu.cafeteria); // Keep at least the empty category if wanted, or prune it. Let's prune.
        this.universities[univName].cafeterias = Array.from(remainingCafeterias);

        this.saveUniversities();
        return true;
    }

    addHistoryRecord(menu) {
        const record = {
            id: Date.now().toString(),
            menuName: menu.name,
            cafeteria: menu.cafeteria,
            price: menu.price,
            category: menu.category,
            emoji: menu.emoji || "🍱",
            timestamp: new Date().toISOString()
        };
        this.history.unshift(record); // Prepend to history
        this.saveHistory();
        return record;
    }

    clearHistory() {
        this.history = [];
        this.saveHistory();
    }
}

const state = new AppState();

/* ==========================================================================
   ROULETTE CANVAS RENDERER
   ========================================================================== */
class RouletteRenderer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext("2d");
        this.currentAngle = 0;
        this.isSpinning = false;
        
        // Colors palette for slices
        this.sliceColors = [
            "#ff7675", "#fdcb6e", "#00b894", "#0984e3", 
            "#6c5ce7", "#e84393", "#00cec9", "#ffeaa7", 
            "#fab1a0", "#ff7675", "#fd79a8", "#a29bfe"
        ];
    }

    draw(menus) {
        const ctx = this.ctx;
        const width = this.canvas.width;
        const height = this.canvas.height;
        const radius = width / 2;
        
        ctx.clearRect(0, 0, width, height);

        if (!menus || menus.length === 0) {
            // Draw empty state roulette
            ctx.save();
            ctx.translate(radius, radius);
            
            // Draw circle background
            ctx.beginPath();
            ctx.arc(0, 0, radius - 10, 0, 2 * Math.PI);
            ctx.fillStyle = state.theme === "dark" ? "#1e1e2f" : "#e4e6eb";
            ctx.fill();
            ctx.lineWidth = 4;
            ctx.strokeStyle = state.theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)";
            ctx.stroke();

            // Text
            ctx.fillStyle = state.theme === "dark" ? "#6b7280" : "#9ca3af";
            ctx.font = "bold 16px 'Noto Sans KR'";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("추천받을 메뉴가 없습니다", 0, 0);
            ctx.restore();
            return;
        }

        const numSlices = menus.length;
        const arc = (2 * Math.PI) / numSlices;

        ctx.save();
        ctx.translate(radius, radius);
        ctx.rotate(this.currentAngle);

        for (let i = 0; i < numSlices; i++) {
            const angle = i * arc;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.arc(0, 0, radius - 10, angle, angle + arc);
            ctx.closePath();
            
            // Slice fill color
            ctx.fillStyle = this.sliceColors[i % this.sliceColors.length];
            ctx.fill();
            
            // Slice border
            ctx.strokeStyle = state.theme === "dark" ? "#141423" : "#ffffff";
            ctx.lineWidth = 2;
            ctx.stroke();

            // Draw text & emoji inside slice
            ctx.save();
            ctx.rotate(angle + arc / 2);
            ctx.textAlign = "right";
            ctx.textBaseline = "middle";
            
            // Text color based on slice brightness (defaulting to white/dark for contrast)
            ctx.fillStyle = "#ffffff";
            ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
            ctx.shadowBlur = 4;
            
            // Draw name and emoji
            const maxTextLength = 12;
            let displayName = menus[i].name;
            if (displayName.length > maxTextLength) {
                displayName = displayName.substring(0, maxTextLength) + "...";
            }
            
            ctx.font = "bold 13px 'Noto Sans KR'";
            ctx.fillText(`${menus[i].emoji || "🍱"} ${displayName}`, radius - 35, 0);
            ctx.restore();
        }

        ctx.restore();
    }

    spinTo(menus, targetIndex, callback) {
        if (this.isSpinning) return;
        this.isSpinning = true;

        const numSlices = menus.length;
        const arc = (2 * Math.PI) / numSlices;
        
        // Calculation of landing angle
        // Canvas rotation is clockwise. Pointer is at 12 o'clock (-Math.PI/2 relative to canvas 0)
        // Angle at pointer = -Math.PI / 2
        // We want targetIndex to align with pointer, which means:
        // center angle of targetIndex slice + totalRotation = -Math.PI / 2 (mod 2*PI)
        const sliceCenterAngle = targetIndex * arc + arc / 2;
        
        // Spin multiple times for velocity effect (5 to 8 rotations)
        const baseRotations = 5 + Math.floor(Math.random() * 3);
        const finalAngle = -sliceCenterAngle - Math.PI / 2;
        const destinationAngle = baseRotations * (2 * Math.PI) + finalAngle;
        
        const startAngle = this.currentAngle % (2 * Math.PI);
        const deltaAngle = destinationAngle - startAngle;
        
        const duration = 5000; // 5 seconds spin animation
        const startTime = performance.now();
        
        let lastTickAngle = startAngle;
        const tickIntervalRad = arc; // Play sound at every slice cross

        const animate = (timestamp) => {
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function: Cubic Out (fast spin start, smooth slow down)
            const easeOutCubic = 1 - Math.pow(1 - progress, 3);
            this.currentAngle = startAngle + deltaAngle * easeOutCubic;
            
            // Play tick sound when passing slices
            if (Math.abs(this.currentAngle - lastTickAngle) >= tickIntervalRad) {
                sound.playTick();
                lastTickAngle = this.currentAngle;
            }

            this.draw(menus);

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                this.isSpinning = false;
                this.currentAngle = this.currentAngle % (2 * Math.PI);
                callback();
            }
        };

        requestAnimationFrame(animate);
    }
}

let roulette;

/* ==========================================================================
   TOAST NOTIFICATION ENGINE
   ========================================================================== */
function showToast(message, type = "success") {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    const iconName = type === "success" ? "check-circle" : "alert-circle";
    toast.innerHTML = `
        <i data-lucide="${iconName}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    lucide.createIcons();
    
    // Animate out and remove
    setTimeout(() => {
        toast.style.transition = "opacity 0.5s ease, transform 0.5s ease";
        toast.style.opacity = "0";
        toast.style.transform = "translateY(-10px) scale(0.9)";
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

/* ==========================================================================
   UI CONTROLLER & EVENT LISTENERS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    // Initialize UI elements
    roulette = new RouletteRenderer("rouletteCanvas");
    
    applyTheme(state.theme);
    initUniversityDropdown();
    renderFilters();
    renderHistoryAndStats();
    updateRouletteWheel();
    
    // Register global event listeners
    initEventListeners();
    lucide.createIcons();
});

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const themeIcon = document.getElementById("themeIcon");
    if (theme === "light") {
        themeIcon.setAttribute("data-lucide", "moon");
    } else {
        themeIcon.setAttribute("data-lucide", "sun");
    }
    lucide.createIcons();
}

function initUniversityDropdown() {
    const dropdown = document.getElementById("universitySelect");
    dropdown.innerHTML = "";
    
    Object.keys(state.universities).forEach(univ => {
        const option = document.createElement("option");
        option.value = univ;
        option.textContent = univ;
        if (univ === state.currentUniv) {
            option.selected = true;
        }
        dropdown.appendChild(option);
    });

    if (!state.currentUniv && Object.keys(state.universities).length > 0) {
        state.currentUniv = Object.keys(state.universities)[0];
        state.saveSettings();
    }
    
    updateCurrentUnivTitleInManager();
}

function updateCurrentUnivTitleInManager() {
    const title = document.getElementById("currentEditingUnivName");
    if (title) {
        title.textContent = state.currentUniv ? `${state.currentUniv} 학식 편집` : "선택된 대학교 없음";
    }
}

function renderFilters() {
    const cafeterias = state.getCurrentCafeterias();
    
    // Render Cafeteria Checkboxes
    const cafContainer = document.getElementById("cafeteriaFilterContainer");
    cafContainer.innerHTML = "";
    if (cafeterias.length === 0) {
        cafContainer.innerHTML = `<span class="empty-text">등록된 식당이 없습니다.</span>`;
    } else {
        cafeterias.forEach(caf => {
            const label = document.createElement("label");
            label.className = "checkbox-label";
            
            const isChecked = state.activeFilters.cafeterias.includes(caf);
            label.innerHTML = `
                <input type="checkbox" name="cafeteriaFilter" value="${caf}" ${isChecked ? "checked" : ""}>
                <span>${caf}</span>
            `;
            cafContainer.appendChild(label);
        });
    }

    // Render Categories Checkboxes
    const menus = state.getCurrentMenus();
    const categories = Array.from(new Set(menus.map(m => m.category)));
    const catContainer = document.getElementById("categoryFilterContainer");
    catContainer.innerHTML = "";
    if (categories.length === 0) {
        catContainer.innerHTML = `<span class="empty-text">등록된 메뉴 카테고리가 없습니다.</span>`;
    } else {
        categories.forEach(cat => {
            const label = document.createElement("label");
            label.className = "checkbox-label";
            
            const isChecked = state.activeFilters.categories.includes(cat);
            label.innerHTML = `
                <input type="checkbox" name="categoryFilter" value="${cat}" ${isChecked ? "checked" : ""}>
                <span>${cat}</span>
            `;
            catContainer.appendChild(label);
        });
    }

    // Rebind check events
    document.querySelectorAll('input[name="cafeteriaFilter"]').forEach(el => {
        el.addEventListener("change", (e) => {
            sound.playClick();
            if (e.target.checked) {
                state.activeFilters.cafeterias.push(e.target.value);
            } else {
                state.activeFilters.cafeterias = state.activeFilters.cafeterias.filter(c => c !== e.target.value);
            }
            updateRouletteWheel();
        });
    });

    document.querySelectorAll('input[name="categoryFilter"]').forEach(el => {
        el.addEventListener("change", (e) => {
            sound.playClick();
            if (e.target.checked) {
                state.activeFilters.categories.push(e.target.value);
            } else {
                state.activeFilters.categories = state.activeFilters.categories.filter(c => c !== e.target.value);
            }
            updateRouletteWheel();
        });
    });
}

function updateRouletteWheel() {
    const filteredMenus = state.getFilteredMenus();
    roulette.draw(filteredMenus);
    
    const spinBtn = document.getElementById("spinBtn");
    if (filteredMenus.length === 0) {
        spinBtn.disabled = true;
        spinBtn.classList.add("disabled");
    } else {
        spinBtn.disabled = false;
        spinBtn.classList.remove("disabled");
    }
}

function renderHistoryAndStats() {
    // 1. History Tab
    const historyList = document.getElementById("historyList");
    const historyEmpty = document.getElementById("historyEmpty");
    historyList.innerHTML = "";

    // Show logs from today
    const todayStr = new Date().toDateString();
    const todayLogs = state.history.filter(item => new Date(item.timestamp).toDateString() === todayStr);

    if (todayLogs.length === 0) {
        historyEmpty.style.display = "flex";
        historyList.style.display = "none";
    } else {
        historyEmpty.style.display = "none";
        historyList.style.display = "flex";

        todayLogs.forEach(item => {
            const time = new Date(item.timestamp).toLocaleTimeString("ko-KR", { hour: '2-digit', minute: '2-digit' });
            const li = document.createElement("li");
            li.className = "history-item";
            li.innerHTML = `
                <div class="history-item-emoji">${item.emoji || "🍱"}</div>
                <div class="history-item-details">
                    <div class="history-item-name">${item.menuName}</div>
                    <div class="history-item-meta">${item.cafeteria} • ${time}</div>
                </div>
                <div class="history-item-price">${item.price.toLocaleString()}원</div>
            `;
            historyList.appendChild(li);
        });
    }

    // 2. Stats Tab
    // Total count & budget
    const totalMealsEl = document.getElementById("totalMeals");
    const totalSpendEl = document.getElementById("totalSpend");
    
    totalMealsEl.textContent = `${state.history.length}회`;
    const totalSpend = state.history.reduce((sum, item) => sum + item.price, 0);
    totalSpendEl.textContent = `${totalSpend.toLocaleString()}원`;

    // Category chart
    const categoryChart = document.getElementById("categoryChart");
    categoryChart.innerHTML = "";

    if (state.history.length === 0) {
        categoryChart.innerHTML = `<div class="empty-state"><p>기록이 누적되면 차트가 표시됩니다.</p></div>`;
    } else {
        const catCounts = {};
        state.history.forEach(item => {
            catCounts[item.category] = (catCounts[item.category] || 0) + 1;
        });

        // Sort categories by frequency
        const sortedCats = Object.entries(catCounts).sort((a, b) => b[1] - a[1]);
        const maxCount = sortedCats[0][1];

        sortedCats.forEach(([catName, count]) => {
            const pct = Math.round((count / state.history.length) * 100);
            
            const row = document.createElement("div");
            row.className = "chart-bar-wrapper";
            row.innerHTML = `
                <span class="chart-bar-label">${catName}</span>
                <div class="chart-bar-track">
                    <div class="chart-bar-fill" style="width: 0%"></div>
                </div>
                <span class="chart-bar-value">${count}회 (${pct}%)</span>
            `;
            categoryChart.appendChild(row);
            
            // Trigger animation
            setTimeout(() => {
                const fill = row.querySelector(".chart-bar-fill");
                if (fill) fill.style.width = `${(count / maxCount) * 100}%`;
            }, 50);
        });
    }
}

function initEventListeners() {
    // 1. School Select Change
    const univSelect = document.getElementById("universitySelect");
    univSelect.addEventListener("change", (e) => {
        sound.playClick();
        state.currentUniv = e.target.value;
        state.saveSettings();
        
        // Reset active filters
        state.activeFilters.cafeterias = [];
        state.activeFilters.categories = [];
        state.activeFilters.maxPrice = 15000;
        state.activeFilters.mealTime = "all";
        
        // Reset Filter inputs
        document.getElementById("priceRange").value = 15000;
        document.getElementById("priceValue").textContent = "전체";
        document.querySelector('input[name="mealTime"][value="all"]').checked = true;
        
        // Reload UI
        renderFilters();
        updateRouletteWheel();
        updateCurrentUnivTitleInManager();
        renderManagerMenuTable();
        showToast(`${state.currentUniv} 학식 정보로 변경되었습니다.`);
    });

    // 2. Sound Toggle Click
    const soundToggleBtn = document.getElementById("soundToggleBtn");
    const soundIcon = document.getElementById("soundIcon");
    soundToggleBtn.addEventListener("click", () => {
        state.soundEnabled = !state.soundEnabled;
        state.saveSettings();
        sound.toggle(state.soundEnabled);
        
        if (state.soundEnabled) {
            soundIcon.setAttribute("data-lucide", "volume-2");
            sound.playClick();
            showToast("효과음이 켜졌습니다.");
        } else {
            soundIcon.setAttribute("data-lucide", "volume-x");
            showToast("효과음이 꺼졌습니다.");
        }
        lucide.createIcons();
    });

    // 3. Theme Toggle Click
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    themeToggleBtn.addEventListener("click", () => {
        sound.playClick();
        state.theme = state.theme === "dark" ? "light" : "dark";
        state.saveSettings();
        applyTheme(state.theme);
        updateRouletteWheel();
    });

    // 4. Reset Filters Button
    const resetFiltersBtn = document.getElementById("resetFiltersBtn");
    resetFiltersBtn.addEventListener("click", () => {
        sound.playClick();
        state.activeFilters.cafeterias = [];
        state.activeFilters.categories = [];
        state.activeFilters.maxPrice = 15000;
        state.activeFilters.mealTime = "all";

        document.getElementById("priceRange").value = 15000;
        document.getElementById("priceValue").textContent = "전체";
        document.querySelector('input[name="mealTime"][value="all"]').checked = true;

        renderFilters();
        updateRouletteWheel();
        showToast("필터가 초기화되었습니다.");
    });

    // 5. Price Range Slider
    const priceRange = document.getElementById("priceRange");
    const priceValue = document.getElementById("priceValue");
    priceRange.addEventListener("input", (e) => {
        const val = parseInt(e.target.value, 10);
        if (val >= 15000) {
            priceValue.textContent = "전체";
            state.activeFilters.maxPrice = 999999;
        } else {
            priceValue.textContent = `${val.toLocaleString()}원 이하`;
            state.activeFilters.maxPrice = val;
        }
    });
    priceRange.addEventListener("change", () => {
        sound.playClick();
        updateRouletteWheel();
    });

    // 6. Meal Time Radios
    const timeRadios = document.querySelectorAll('input[name="mealTime"]');
    timeRadios.forEach(radio => {
        radio.addEventListener("change", (e) => {
            sound.playClick();
            state.activeFilters.mealTime = e.target.value;
            updateRouletteWheel();
        });
    });

    // 7. Spin Button click
    const spinBtn = document.getElementById("spinBtn");
    spinBtn.addEventListener("click", () => {
        if (roulette.isSpinning) return;
        
        const filteredMenus = state.getFilteredMenus();
        if (filteredMenus.length === 0) return;

        // Choose winner index
        const winnerIndex = Math.floor(Math.random() * filteredMenus.length);
        const winner = filteredMenus[winnerIndex];
        state.currentRecommendation = winner;

        sound.playClick();
        
        // Spin roulette wheel animation
        roulette.spinTo(filteredMenus, winnerIndex, () => {
            // Callback: Show winner result modal
            sound.playSuccess();
            showResultCard(winner);
        });
    });

    // Dummy looping mechanism for sound during spin (if needed for realism, but we also tick relative to rotation step in canvas, which is more accurate).
    // The canvas does the ticking nicely!
    
    // 8. Result Card Actions
    const acceptMenuBtn = document.getElementById("acceptMenuBtn");
    acceptMenuBtn.addEventListener("click", () => {
        if (!state.currentRecommendation) return;
        sound.playTriumph();
        
        state.addHistoryRecord(state.currentRecommendation);
        renderHistoryAndStats();
        hideResultCard();
        
        showToast(`${state.currentRecommendation.name} 먹기 결정! 맛있게 드세요! 😋`);
    });

    const spinAgainBtn = document.getElementById("spinAgainBtn");
    spinAgainBtn.addEventListener("click", () => {
        hideResultCard();
        // Give a tiny timeout for transition
        setTimeout(() => {
            spinBtn.click();
        }, 300);
    });

    const closeResultBtn = document.getElementById("closeResultBtn");
    closeResultBtn.addEventListener("click", () => {
        sound.playClick();
        hideResultCard();
    });

    // 9. Tab Control
    const tabs = document.querySelectorAll(".tab-btn");
    tabs.forEach(tab => {
        tab.addEventListener("click", (e) => {
            sound.playClick();
            tabs.forEach(t => t.classList.remove("active"));
            e.target.classList.add("active");

            const tabName = e.target.getAttribute("data-tab");
            document.querySelectorAll(".tab-content").forEach(tc => tc.classList.remove("active"));
            document.getElementById(`${tabName}Tab`).classList.add("active");
            
            if (tabName === "stats") {
                renderHistoryAndStats(); // Re-render stats chart for animation
            }
        });
    });

    // Clear history
    const clearHistoryBtn = document.getElementById("clearHistoryBtn");
    clearHistoryBtn.addEventListener("click", () => {
        if (confirm("정말로 식사 기록을 모두 삭제하시겠습니까?")) {
            sound.playClick();
            state.clearHistory();
            renderHistoryAndStats();
            showToast("기록이 모두 삭제되었습니다.", "danger");
        }
    });

    // 10. Manager Modal open/close
    const openManagerBtn = document.getElementById("openManagerBtn");
    const managerModal = document.getElementById("managerModal");
    const closeManagerBtn = document.getElementById("closeManagerBtn");
    
    openManagerBtn.addEventListener("click", () => {
        sound.playClick();
        managerModal.classList.remove("hidden");
        renderManagerUnivList();
        renderManagerMenuTable();
        populateCafeteriaSuggestions();
    });

    closeManagerBtn.addEventListener("click", () => {
        sound.playClick();
        managerModal.classList.add("hidden");
        // Reload main app states in case things changed
        initUniversityDropdown();
        renderFilters();
        updateRouletteWheel();
    });

    // Close modals on clicking overlay background
    window.addEventListener("click", (e) => {
        if (e.target === managerModal) {
            managerModal.classList.add("hidden");
            initUniversityDropdown();
            renderFilters();
            updateRouletteWheel();
        }
        if (e.target === document.getElementById("resultModal")) {
            hideResultCard();
        }
    });

    // 11. Manager Actions - Add University
    const addUnivBtn = document.getElementById("addUnivBtn");
    const newUnivInput = document.getElementById("newUnivInput");
    addUnivBtn.addEventListener("click", () => {
        const val = newUnivInput.value.trim();
        if (!val) return;
        
        sound.playClick();
        if (state.addUniversity(val)) {
            newUnivInput.value = "";
            state.currentUniv = val;
            state.saveSettings();
            
            renderManagerUnivList();
            renderManagerMenuTable();
            populateCafeteriaSuggestions();
            showToast(`새 대학교 [${val}]가 추가되었습니다.`);
        } else {
            showToast("이미 존재하는 대학교입니다.", "danger");
        }
    });

    // Manager Actions - Delete University
    const deleteUnivBtn = document.getElementById("deleteUnivBtn");
    deleteUnivBtn.addEventListener("click", () => {
        if (!state.currentUniv) return;
        
        if (confirm(`정말로 [${state.currentUniv}] 대학교의 모든 학식 데이터를 삭제하시겠습니까?`)) {
            sound.playClick();
            const deleted = state.currentUniv;
            state.deleteUniversity(deleted);
            
            renderManagerUnivList();
            renderManagerMenuTable();
            showToast(`대학교 [${deleted}]가 삭제되었습니다.`, "danger");
        }
    });

    // Manager Actions - Submit Menu Form
    const addMenuForm = document.getElementById("addMenuForm");
    addMenuForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!state.currentUniv) {
            showToast("선택된 대학교가 없습니다. 먼저 학교를 추가/선택하세요.", "danger");
            return;
        }

        const cafeteria = document.getElementById("menuCafeteria").value.trim();
        const name = document.getElementById("menuName").value.trim();
        const price = document.getElementById("menuPrice").value;
        const category = document.getElementById("menuCategory").value;
        const time = document.getElementById("menuTime").value;
        const emoji = document.getElementById("menuEmoji").value.trim() || "🍱";

        const menuObj = { cafeteria, name, price, category, time, emoji };
        
        sound.playClick();
        if (state.addMenu(state.currentUniv, menuObj)) {
            // Reset fields
            document.getElementById("menuName").value = "";
            document.getElementById("menuPrice").value = "";
            
            renderManagerMenuTable();
            populateCafeteriaSuggestions();
            showToast(`[${name}] 메뉴가 추가되었습니다.`);
        }
    });
}

function showResultCard(menu) {
    const modal = document.getElementById("resultModal");
    
    document.getElementById("resultEmoji").textContent = menu.emoji || "🍱";
    document.getElementById("resultMenuName").textContent = menu.name;
    document.getElementById("resultCafeteria").textContent = menu.cafeteria;
    document.getElementById("resultCategory").textContent = menu.category;
    document.getElementById("resultPrice").textContent = `${menu.price.toLocaleString()}원`;
    
    modal.classList.remove("hidden");
}

function hideResultCard() {
    const modal = document.getElementById("resultModal");
    modal.classList.add("hidden");
    state.currentRecommendation = null;
}

/* ==========================================================================
   MANAGER MODAL RENDER HELPERS
   ========================================================================== */
function renderManagerUnivList() {
    const list = document.getElementById("managerUnivList");
    list.innerHTML = "";
    
    Object.keys(state.universities).forEach(univ => {
        const li = document.createElement("li");
        li.className = `manager-list-item ${univ === state.currentUniv ? "active" : ""}`;
        li.textContent = univ;
        
        li.addEventListener("click", () => {
            sound.playClick();
            state.currentUniv = univ;
            state.saveSettings();
            
            // Highlight active in list
            document.querySelectorAll(".manager-list-item").forEach(item => {
                item.classList.remove("active");
            });
            li.classList.add("active");
            
            // Reload manager views
            updateCurrentUnivTitleInManager();
            renderManagerMenuTable();
            populateCafeteriaSuggestions();
        });
        list.appendChild(li);
    });
    
    updateCurrentUnivTitleInManager();
}

function renderManagerMenuTable() {
    const tbody = document.getElementById("managerMenuTableBody");
    const countEl = document.getElementById("managerMenuCount");
    tbody.innerHTML = "";
    
    const menus = state.getCurrentMenus();
    countEl.textContent = menus.length;

    if (menus.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center" style="text-align: center; color: var(--text-muted); padding: 20px;">등록된 학식 메뉴가 없습니다. 위 입력창에서 추가해 주세요!</td></tr>`;
        return;
    }

    menus.forEach(menu => {
        const tr = document.createElement("tr");
        
        let timeLabel = "종일";
        if (menu.time === "breakfast") timeLabel = "아침";
        else if (menu.time === "lunch") timeLabel = "점심";
        else if (menu.time === "dinner") timeLabel = "저녁";

        tr.innerHTML = `
            <td>${menu.cafeteria}</td>
            <td><strong>${menu.emoji || "🍱"} ${menu.name}</strong></td>
            <td style="font-family: 'Outfit'">${menu.price.toLocaleString()}원</td>
            <td>${menu.category}</td>
            <td>${timeLabel}</td>
            <td class="actions-col">
                <button class="btn btn-danger btn-icon-only btn-sm delete-menu-btn" data-id="${menu.id}" aria-label="메뉴 삭제">
                    <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Rebind Lucide icons
    lucide.createIcons();

    // Bind delete events
    tbody.querySelectorAll(".delete-menu-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const menuId = e.currentTarget.getAttribute("data-id");
            const menuName = e.currentTarget.closest("tr").querySelector("strong").textContent;
            
            if (confirm(`[${menuName.trim()}] 메뉴를 삭제하시겠습니까?`)) {
                sound.playClick();
                if (state.deleteMenu(state.currentUniv, menuId)) {
                    renderManagerMenuTable();
                    populateCafeteriaSuggestions();
                    showToast(`메뉴가 삭제되었습니다.`, "danger");
                }
            }
        });
    });
}

function populateCafeteriaSuggestions() {
    const list = document.getElementById("cafeteriaSuggestions");
    list.innerHTML = "";
    
    const cafeterias = state.getCurrentCafeterias();
    cafeterias.forEach(caf => {
        const opt = document.createElement("option");
        opt.value = caf;
        list.appendChild(opt);
    });
}
