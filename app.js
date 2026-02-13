// NutriTrack - Main Application
// =====================================================

(function () {
    'use strict';

    // ===================== STATE =====================
    const STATE = {
        currentTab: 'dashboard',
        selectedFood: null,
        selectedMeal: 'breakfast',
        servings: 1,
        profile: null,
        todayLog: [], // Array of { food, servings, mealType, nutrition, timestamp }
        weeklyData: {}, // { 'YYYY-MM-DD': { calories, ... } }
    };

    // ===================== INIT =====================
    document.addEventListener('DOMContentLoaded', () => {
        loadState();
        initNavigation();
        initFAB();
        initModal();
        initSearch();
        initServingControls();
        initMealTypeButtons();
        initProfile();
        addScoreGradient();
        updateDateDisplay();
        renderAll();
    });

    // ===================== LOCAL STORAGE =====================
    function saveState() {
        const data = {
            profile: STATE.profile,
            todayLog: STATE.todayLog,
            weeklyData: STATE.weeklyData,
            lastDate: getTodayKey(),
        };
        localStorage.setItem('nutritrack_data', JSON.stringify(data));
    }

    function loadState() {
        try {
            const raw = localStorage.getItem('nutritrack_data');
            if (!raw) return;
            const data = JSON.parse(raw);

            STATE.profile = data.profile || null;
            STATE.weeklyData = data.weeklyData || {};

            // Check if it's still the same day
            const today = getTodayKey();
            if (data.lastDate === today) {
                STATE.todayLog = data.todayLog || [];
            } else {
                // Save yesterday's totals and start fresh
                if (data.lastDate && data.todayLog && data.todayLog.length > 0) {
                    STATE.weeklyData[data.lastDate] = calculateDailyTotals(data.todayLog);
                }
                STATE.todayLog = [];
                // Clean up old weekly data (keep last 7 days)
                cleanWeeklyData();
                saveState();
            }
        } catch (e) {
            console.error('Failed to load state', e);
        }
    }

    function getTodayKey() {
        return new Date().toISOString().split('T')[0];
    }

    function cleanWeeklyData() {
        const keys = Object.keys(STATE.weeklyData).sort();
        while (keys.length > 14) {
            delete STATE.weeklyData[keys.shift()];
        }
    }

    // ===================== SVG GRADIENT DEF =====================
    function addScoreGradient() {
        const svg = document.querySelector('.score-svg');
        if (!svg) return;
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const grad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        grad.id = 'scoreGradient';
        grad.setAttribute('x1', '0%');
        grad.setAttribute('y1', '0%');
        grad.setAttribute('x2', '100%');
        grad.setAttribute('y2', '100%');
        const s1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        s1.setAttribute('offset', '0%');
        s1.setAttribute('stop-color', '#3b82f6');
        const s2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        s2.setAttribute('offset', '100%');
        s2.setAttribute('stop-color', '#a855f7');
        grad.appendChild(s1);
        grad.appendChild(s2);
        defs.appendChild(grad);
        svg.insertBefore(defs, svg.firstChild);
    }

    // ===================== DATE DISPLAY =====================
    function updateDateDisplay() {
        const now = new Date();
        const opts = { weekday: 'short', month: 'short', day: 'numeric' };
        const el = document.getElementById('date-display');
        if (el) el.textContent = now.toLocaleDateString('en-US', opts);

        const logSub = document.getElementById('log-date-subtitle');
        if (logSub) logSub.textContent = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }

    // ===================== NAVIGATION =====================
    function initNavigation() {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const tab = btn.dataset.tab;
                switchTab(tab);
            });
        });
    }

    function switchTab(tab) {
        STATE.currentTab = tab;

        document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
        document.getElementById('tab-' + tab).classList.add('active');

        document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));
        document.querySelector(`.nav-btn[data-tab="${tab}"]`).classList.add('active');

        // Refresh data on tab switch
        if (tab === 'dashboard') renderDashboard();
        else if (tab === 'log') renderLog();
        else if (tab === 'profile') renderProfile();
        else if (tab === 'insights') renderInsights();
    }

    // ===================== FAB =====================
    function initFAB() {
        document.getElementById('fab-add').addEventListener('click', openModal);
    }

    // ===================== MODAL =====================
    function initModal() {
        document.getElementById('modal-close').addEventListener('click', closeModal);
        document.getElementById('modal-overlay').addEventListener('click', (e) => {
            if (e.target.id === 'modal-overlay') closeModal();
        });
        document.getElementById('btn-add-food').addEventListener('click', addFoodToLog);
    }

    function openModal() {
        const overlay = document.getElementById('modal-overlay');
        overlay.classList.add('active');
        document.getElementById('food-search').value = '';
        document.getElementById('search-results').innerHTML = '';
        document.getElementById('food-detail').style.display = 'none';
        STATE.selectedFood = null;
        STATE.servings = 1;

        // Auto-select meal based on time
        const hour = new Date().getHours();
        if (hour < 11) STATE.selectedMeal = 'breakfast';
        else if (hour < 15) STATE.selectedMeal = 'lunch';
        else if (hour < 20) STATE.selectedMeal = 'dinner';
        else STATE.selectedMeal = 'snack';

        updateMealTypeButtons();
        setTimeout(() => document.getElementById('food-search').focus(), 300);
    }

    function closeModal() {
        const overlay = document.getElementById('modal-overlay');
        overlay.classList.remove('active');
    }

    // ===================== SEARCH =====================
    function initSearch() {
        const input = document.getElementById('food-search');
        let debounceTimer;

        input.addEventListener('input', () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                const query = input.value;
                const results = searchFood(query);
                renderSearchResults(results);
            }, 200);
        });
    }

    function renderSearchResults(results) {
        const container = document.getElementById('search-results');
        document.getElementById('food-detail').style.display = 'none';

        if (results.length === 0) {
            container.innerHTML = document.getElementById('food-search').value.trim()
                ? '<p class="empty-state">No foods found. Try a different search term.</p>'
                : '';
            return;
        }

        container.innerHTML = results.map(food => {
            const cal = Math.round(food.calories * food.servingSize / 100);
            return `
        <div class="search-result-item stagger-in" data-id="${food.id}">
          <span class="sr-name">${food.name}</span>
          <div class="sr-meta">
            <span class="sr-cal">${cal} kcal</span>
            <span class="sr-category">${food.category}</span>
          </div>
        </div>
      `;
        }).join('');

        // Bind click events
        container.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const id = parseInt(item.dataset.id);
                selectFood(id);
            });
        });
    }

    function selectFood(id) {
        const food = FOOD_DATABASE.find(f => f.id === id);
        if (!food) return;

        STATE.selectedFood = food;
        STATE.servings = 1;

        document.getElementById('search-results').innerHTML = '';
        document.getElementById('food-detail').style.display = 'block';
        document.getElementById('selected-food-name').textContent = food.name;
        document.getElementById('selected-food-category').textContent = food.category + ' • ' + food.servingSize + food.servingUnit;
        document.getElementById('serving-input').value = 1;
        document.getElementById('serving-size-label').textContent = `= ${food.servingSize}${food.servingUnit}`;

        updateNutritionPreview();
    }

    // ===================== SERVING CONTROLS =====================
    function initServingControls() {
        document.getElementById('serving-minus').addEventListener('click', () => {
            STATE.servings = Math.max(0.25, STATE.servings - 0.25);
            document.getElementById('serving-input').value = STATE.servings;
            updateServingLabel();
            updateNutritionPreview();
        });

        document.getElementById('serving-plus').addEventListener('click', () => {
            STATE.servings += 0.25;
            document.getElementById('serving-input').value = STATE.servings;
            updateServingLabel();
            updateNutritionPreview();
        });

        document.getElementById('serving-input').addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            if (!isNaN(val) && val > 0) {
                STATE.servings = val;
                updateServingLabel();
                updateNutritionPreview();
            }
        });
    }

    function updateServingLabel() {
        if (STATE.selectedFood) {
            const total = Math.round(STATE.selectedFood.servingSize * STATE.servings);
            document.getElementById('serving-size-label').textContent = `= ${total}${STATE.selectedFood.servingUnit.split(' ')[0]}`;
        }
    }

    // ===================== MEAL TYPE BUTTONS =====================
    function initMealTypeButtons() {
        document.querySelectorAll('.meal-type-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                STATE.selectedMeal = btn.dataset.meal;
                updateMealTypeButtons();
            });
        });
    }

    function updateMealTypeButtons() {
        document.querySelectorAll('.meal-type-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.meal === STATE.selectedMeal);
        });
    }

    // ===================== NUTRITION PREVIEW =====================
    function updateNutritionPreview() {
        if (!STATE.selectedFood) return;
        const nut = calculateNutrition(STATE.selectedFood, STATE.servings);

        document.getElementById('np-cal').textContent = nut.calories + ' kcal';
        document.getElementById('np-pro').textContent = nut.protein + 'g';
        document.getElementById('np-carb').textContent = nut.carbs + 'g';
        document.getElementById('np-fat').textContent = nut.fat + 'g';
        document.getElementById('np-sugar').textContent = nut.sugar + 'g';
        document.getElementById('np-fiber').textContent = nut.fiber + 'g';
        document.getElementById('np-sodium').textContent = nut.sodium + 'mg';
        document.getElementById('np-chol').textContent = nut.cholesterol + 'mg';
    }

    // ===================== ADD FOOD TO LOG =====================
    function addFoodToLog() {
        if (!STATE.selectedFood) return;

        const nutrition = calculateNutrition(STATE.selectedFood, STATE.servings);
        const entry = {
            id: Date.now(),
            food: { ...STATE.selectedFood },
            servings: STATE.servings,
            mealType: STATE.selectedMeal,
            nutrition,
            timestamp: new Date().toISOString(),
        };

        STATE.todayLog.push(entry);
        saveState();
        closeModal();
        showToast(`${STATE.selectedFood.name} added ✓`);
        renderAll();
    }

    // ===================== DELETE FOOD =====================
    function deleteFoodEntry(id) {
        STATE.todayLog = STATE.todayLog.filter(e => e.id !== id);
        saveState();
        renderAll();
        showToast('Removed from log');
    }

    // ===================== CALCULATE DAILY TOTALS =====================
    function calculateDailyTotals(log) {
        const totals = { calories: 0, protein: 0, carbs: 0, fat: 0, sugar: 0, fiber: 0, sodium: 0, cholesterol: 0 };
        log.forEach(entry => {
            for (const key in totals) {
                totals[key] += entry.nutrition[key] || 0;
            }
        });
        // Round
        for (const key in totals) {
            totals[key] = Math.round(totals[key] * 10) / 10;
        }
        return totals;
    }

    // ===================== RENDER ALL =====================
    function renderAll() {
        renderDashboard();
        renderLog();
        renderProfile();
        renderInsights();
        renderWeekChart();
    }

    // ===================== RENDER DASHBOARD =====================
    function renderDashboard() {
        const totals = calculateDailyTotals(STATE.todayLog);
        const targets = getPersonalizedTargets();

        // Macro values
        document.getElementById('macro-cal').textContent = Math.round(totals.calories);
        document.getElementById('macro-pro').textContent = Math.round(totals.protein) + 'g';
        document.getElementById('macro-carb').textContent = Math.round(totals.carbs) + 'g';
        document.getElementById('macro-fat').textContent = Math.round(totals.fat) + 'g';

        // Macro bars
        setBarWidth('bar-cal', totals.calories, targets.calories.max);
        setBarWidth('bar-pro', totals.protein, targets.protein.max);
        setBarWidth('bar-carb', totals.carbs, targets.carbs.max);
        setBarWidth('bar-fat', totals.fat, targets.fat.max);

        // Detail nutrients
        document.getElementById('nut-sugar').textContent = totals.sugar.toFixed(1) + 'g';
        document.getElementById('nut-fiber').textContent = totals.fiber.toFixed(1) + 'g';
        document.getElementById('nut-sodium').textContent = Math.round(totals.sodium) + 'mg';
        document.getElementById('nut-chol').textContent = Math.round(totals.cholesterol) + 'mg';

        setNutrientBar('nbar-sugar', totals.sugar, targets.sugar.max);
        setNutrientBar('nbar-fiber', totals.fiber, targets.fiber.min, true);
        setNutrientBar('nbar-sodium', totals.sodium, targets.sodium.max);
        setNutrientBar('nbar-chol', totals.cholesterol, targets.cholesterol.max);

        // Health score
        renderHealthScore(totals, targets);

        // Recent log preview
        renderRecentLog();
    }

    function setBarWidth(id, value, max) {
        const el = document.getElementById(id);
        if (!el) return;
        const pct = Math.min(100, (value / max) * 100);
        el.style.width = pct + '%';
    }

    function setNutrientBar(id, value, limit, isMinimum) {
        const el = document.getElementById(id);
        if (!el) return;
        const pct = Math.min(100, (value / limit) * 100);
        el.style.width = pct + '%';

        el.classList.remove('warning', 'danger');
        if (isMinimum) {
            // For fiber - lower is worse
            if (pct < 50) el.classList.add('danger');
            else if (pct < 80) el.classList.add('warning');
        } else {
            // For sugar/sodium/cholesterol - higher is worse
            if (pct > 100) el.classList.add('danger');
            else if (pct > 80) el.classList.add('warning');
        }
    }

    // ===================== HEALTH SCORE =====================
    function renderHealthScore(totals, targets) {
        if (STATE.todayLog.length === 0) {
            document.getElementById('health-score').textContent = '--';
            document.getElementById('health-score-text').textContent = 'Log some food to see your health score';
            document.getElementById('score-ring').style.strokeDashoffset = 326.7;
            return;
        }

        const score = calculateHealthScore(totals, targets);
        document.getElementById('health-score').textContent = score;

        // Score ring animation
        const circumference = 326.7;
        const offset = circumference - (score / 100) * circumference;
        document.getElementById('score-ring').style.strokeDashoffset = offset;

        // Score text
        let text;
        if (score >= 85) text = "Excellent! Your nutrition today is very well balanced. Keep it up! 🌟";
        else if (score >= 70) text = "Good job! A few areas could improve but overall a solid day. 💪";
        else if (score >= 50) text = "Your diet needs attention. Check Insights for specific areas to improve.";
        else text = "Your diet today is quite unbalanced. Review the Insights tab for detailed guidance. ⚠️";

        document.getElementById('health-score-text').textContent = text;
    }

    function calculateHealthScore(totals, targets) {
        let score = 100;
        const penalties = [];

        // Calories
        if (totals.calories > targets.calories.max * 1.2) penalties.push(15);
        else if (totals.calories > targets.calories.max) penalties.push(8);
        else if (totals.calories < targets.calories.min * 0.7) penalties.push(12);
        else if (totals.calories < targets.calories.min) penalties.push(5);

        // Protein
        if (totals.protein < targets.protein.min * 0.5) penalties.push(12);
        else if (totals.protein < targets.protein.min) penalties.push(5);

        // Sugar
        if (totals.sugar > targets.sugar.max * 2) penalties.push(20);
        else if (totals.sugar > targets.sugar.max * 1.5) penalties.push(12);
        else if (totals.sugar > targets.sugar.max) penalties.push(6);

        // Fiber
        if (totals.fiber < targets.fiber.min * 0.3) penalties.push(10);
        else if (totals.fiber < targets.fiber.min * 0.6) penalties.push(6);
        else if (totals.fiber < targets.fiber.min) penalties.push(3);

        // Sodium
        if (totals.sodium > targets.sodium.max * 1.5) penalties.push(15);
        else if (totals.sodium > targets.sodium.max) penalties.push(8);

        // Cholesterol
        if (totals.cholesterol > targets.cholesterol.max * 1.5) penalties.push(10);
        else if (totals.cholesterol > targets.cholesterol.max) penalties.push(5);

        // Fat
        if (totals.fat > targets.fat.max * 1.3) penalties.push(10);
        else if (totals.fat > targets.fat.max) penalties.push(5);

        // Carbs balance
        if (totals.carbs > targets.carbs.max * 1.3) penalties.push(8);

        penalties.forEach(p => score -= p);
        return Math.max(0, Math.min(100, Math.round(score)));
    }

    // ===================== PERSONALIZED TARGETS =====================
    function getPersonalizedTargets() {
        const base = { ...DAILY_TARGETS };

        if (STATE.profile) {
            const { weight, height, age, gender, activity } = STATE.profile;
            if (weight && height && age && gender) {
                // Calculate BMR using Mifflin-St Jeor
                let bmr;
                if (gender === 'male') {
                    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
                } else {
                    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
                }

                // TDEE
                const activityMultipliers = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, extreme: 1.9 };
                const tdee = bmr * (activityMultipliers[activity] || 1.55);

                base.calories = { min: Math.round(tdee * 0.85), max: Math.round(tdee * 1.1), unit: 'kcal', label: 'Calories' };
                base.protein = { min: Math.round(weight * 0.8), max: Math.round(weight * 2), unit: 'g', label: 'Protein' };
                base.fat = { min: Math.round(tdee * 0.2 / 9), max: Math.round(tdee * 0.35 / 9), unit: 'g', label: 'Total Fat' };
                base.carbs = { min: Math.round(tdee * 0.45 / 4), max: Math.round(tdee * 0.65 / 4), unit: 'g', label: 'Carbohydrates' };
            }
        }

        return base;
    }

    // ===================== RECENT LOG PREVIEW =====================
    function renderRecentLog() {
        const container = document.getElementById('recent-log-preview');
        if (STATE.todayLog.length === 0) {
            container.innerHTML = '<p class="empty-state">No food logged yet today. Tap + to add!</p>';
            return;
        }

        const last5 = STATE.todayLog.slice(-5).reverse();
        container.innerHTML = last5.map(entry => `
      <div class="log-preview-item">
        <div>
          <div class="lp-name">${entry.food.name}</div>
          <div class="lp-meal">${entry.mealType} • ${entry.servings} serving${entry.servings !== 1 ? 's' : ''}</div>
        </div>
        <span class="lp-cal">${entry.nutrition.calories} kcal</span>
      </div>
    `).join('');
    }

    // ===================== RENDER LOG TAB =====================
    function renderLog() {
        const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'];

        mealTypes.forEach(meal => {
            const items = STATE.todayLog.filter(e => e.mealType === meal);
            const container = document.getElementById('items-' + meal);
            const calLabel = document.getElementById('cal-' + meal);

            const totalCal = items.reduce((sum, e) => sum + e.nutrition.calories, 0);
            calLabel.textContent = totalCal + ' kcal';

            if (items.length === 0) {
                container.innerHTML = '<div class="meal-items-empty">No items logged</div>';
                return;
            }

            container.innerHTML = items.map(entry => `
        <div class="meal-item" data-entry-id="${entry.id}">
          <div class="meal-item-info">
            <div class="meal-item-name">${entry.food.name}</div>
            <div class="meal-item-serving">${entry.servings} serving${entry.servings !== 1 ? 's' : ''} (${Math.round(entry.food.servingSize * entry.servings)}${entry.food.servingUnit.split(' ')[0]})</div>
          </div>
          <div class="meal-item-macros">
            <span class="meal-item-cal">${entry.nutrition.calories} kcal</span>
            <button class="meal-item-delete" data-id="${entry.id}" title="Remove">✕</button>
          </div>
        </div>
        <div class="meal-item-nutrition">
          <div class="mini-nutrition-grid">
            <div class="mini-nut"><div class="mini-nut-value">${entry.nutrition.protein}g</div><div class="mini-nut-label">Protein</div></div>
            <div class="mini-nut"><div class="mini-nut-value">${entry.nutrition.carbs}g</div><div class="mini-nut-label">Carbs</div></div>
            <div class="mini-nut"><div class="mini-nut-value">${entry.nutrition.fat}g</div><div class="mini-nut-label">Fat</div></div>
            <div class="mini-nut"><div class="mini-nut-value">${entry.nutrition.sugar}g</div><div class="mini-nut-label">Sugar</div></div>
            <div class="mini-nut"><div class="mini-nut-value">${entry.nutrition.fiber}g</div><div class="mini-nut-label">Fiber</div></div>
            <div class="mini-nut"><div class="mini-nut-value">${entry.nutrition.sodium}mg</div><div class="mini-nut-label">Sodium</div></div>
            <div class="mini-nut"><div class="mini-nut-value">${entry.nutrition.cholesterol}mg</div><div class="mini-nut-label">Cholest.</div></div>
            <div class="mini-nut"><div class="mini-nut-value">${entry.nutrition.calories}</div><div class="mini-nut-label">Kcal</div></div>
          </div>
        </div>
      `).join('');

            // Bind delete buttons
            container.querySelectorAll('.meal-item-delete').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    deleteFoodEntry(parseInt(btn.dataset.id));
                });
            });
        });
    }

    // ===================== RENDER PROFILE =====================
    function initProfile() {
        document.getElementById('btn-save-profile').addEventListener('click', saveProfile);

        // Load existing profile
        if (STATE.profile) {
            document.getElementById('input-name').value = STATE.profile.name || '';
            document.getElementById('input-age').value = STATE.profile.age || '';
            document.getElementById('input-gender').value = STATE.profile.gender || '';
            document.getElementById('input-weight').value = STATE.profile.weight || '';
            document.getElementById('input-height').value = STATE.profile.height || '';
            document.getElementById('input-activity').value = STATE.profile.activity || 'moderate';
        }
    }

    function saveProfile() {
        const name = document.getElementById('input-name').value.trim();
        const age = parseInt(document.getElementById('input-age').value);
        const gender = document.getElementById('input-gender').value;
        const weight = parseFloat(document.getElementById('input-weight').value);
        const height = parseFloat(document.getElementById('input-height').value);
        const activity = document.getElementById('input-activity').value;

        if (!weight || !height) {
            showToast('Please enter weight and height');
            return;
        }

        STATE.profile = { name, age, gender, weight, height, activity };
        saveState();
        renderProfile();
        renderDashboard();
        showToast('Profile saved ✓');
    }

    function renderProfile() {
        if (!STATE.profile || !STATE.profile.weight || !STATE.profile.height) {
            document.getElementById('bmi-card').style.display = 'none';
            document.getElementById('ideal-weight-card').style.display = 'none';
            return;
        }

        const { weight, height, age, gender, activity } = STATE.profile;
        const heightM = height / 100;
        const bmi = weight / (heightM * heightM);

        // BMI display
        document.getElementById('bmi-card').style.display = 'block';
        document.getElementById('bmi-value').textContent = bmi.toFixed(1);

        const catEl = document.getElementById('bmi-category');
        let category, catClass;
        if (bmi < 18.5) { category = 'Underweight'; catClass = 'underweight'; }
        else if (bmi < 25) { category = 'Normal Weight'; catClass = 'normal'; }
        else if (bmi < 30) { category = 'Overweight'; catClass = 'overweight'; }
        else { category = 'Obese'; catClass = 'obese'; }

        catEl.textContent = category;
        catEl.className = 'bmi-category ' + catClass;

        // Ideal weight (Devine formula)
        document.getElementById('ideal-weight-card').style.display = 'block';
        let idealWeight;
        if (gender === 'male') {
            idealWeight = 50 + 2.3 * ((height / 2.54) - 60);
        } else if (gender === 'female') {
            idealWeight = 45.5 + 2.3 * ((height / 2.54) - 60);
        } else {
            // Average of male/female
            idealWeight = 47.75 + 2.3 * ((height / 2.54) - 60);
        }
        idealWeight = Math.max(idealWeight, 40);

        document.getElementById('ideal-weight-val').textContent = idealWeight.toFixed(1);

        // Weight difference
        const diff = weight - idealWeight;
        const diffStr = diff > 0 ? `+${diff.toFixed(1)} kg (over)` : diff < 0 ? `${diff.toFixed(1)} kg (under)` : 'At ideal!';
        document.getElementById('weight-diff-val').textContent = diffStr;

        // BMR
        let bmr = 0;
        if (age && gender) {
            if (gender === 'male') bmr = 10 * weight + 6.25 * height - 5 * age + 5;
            else bmr = 10 * weight + 6.25 * height - 5 * age - 161;
        }
        document.getElementById('bmr-val').textContent = bmr > 0 ? Math.round(bmr) : '--';

        // Calorie target (TDEE)
        const actMultipliers = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, extreme: 1.9 };
        const tdee = bmr * (actMultipliers[activity] || 1.55);
        document.getElementById('calorie-target-val').textContent = bmr > 0 ? Math.round(tdee) : '--';
    }

    // ===================== RENDER INSIGHTS =====================
    function renderInsights() {
        const totals = calculateDailyTotals(STATE.todayLog);
        const targets = getPersonalizedTargets();

        renderAssessment(totals, targets);
        renderWarnings(totals, targets);
        renderRecommendations(totals, targets);
        renderWeekChart();
    }

    function renderAssessment(totals, targets) {
        const container = document.getElementById('assessment-content');

        if (STATE.todayLog.length === 0) {
            container.innerHTML = '<p class="empty-state">Log some food to get your health assessment</p>';
            return;
        }

        const items = [];

        // Calories
        if (totals.calories >= targets.calories.min && totals.calories <= targets.calories.max) {
            items.push({ type: 'good', icon: '✅', text: `Calorie intake (${Math.round(totals.calories)} kcal) is within your target range of ${targets.calories.min}-${targets.calories.max} kcal.` });
        } else if (totals.calories > targets.calories.max) {
            items.push({ type: 'danger', icon: '🔴', text: `Calorie intake (${Math.round(totals.calories)} kcal) exceeds your target of ${targets.calories.max} kcal by ${Math.round(totals.calories - targets.calories.max)} kcal.` });
        } else {
            items.push({ type: 'warning', icon: '🟡', text: `Calorie intake (${Math.round(totals.calories)} kcal) is below your minimum target of ${targets.calories.min} kcal. You may need to eat more.` });
        }

        // Protein
        if (totals.protein >= targets.protein.min) {
            items.push({ type: 'good', icon: '✅', text: `Protein intake (${totals.protein.toFixed(1)}g) meets the minimum requirement of ${targets.protein.min}g.` });
        } else {
            items.push({ type: 'warning', icon: '🟡', text: `Protein intake (${totals.protein.toFixed(1)}g) is below the recommended ${targets.protein.min}g. Consider adding lean protein sources.` });
        }

        // Sugar
        if (totals.sugar <= targets.sugar.max) {
            items.push({ type: 'good', icon: '✅', text: `Sugar intake (${totals.sugar.toFixed(1)}g) is within the WHO limit of ${targets.sugar.max}g.` });
        } else {
            items.push({ type: 'danger', icon: '🔴', text: `Sugar intake (${totals.sugar.toFixed(1)}g) exceeds the WHO limit of ${targets.sugar.max}g by ${(totals.sugar - targets.sugar.max).toFixed(1)}g.` });
        }

        // Fiber
        if (totals.fiber >= targets.fiber.min) {
            items.push({ type: 'good', icon: '✅', text: `Fiber intake (${totals.fiber.toFixed(1)}g) meets the recommended minimum of ${targets.fiber.min}g. Great for digestion!` });
        } else {
            items.push({ type: 'warning', icon: '🟡', text: `Fiber intake (${totals.fiber.toFixed(1)}g) is below the recommended ${targets.fiber.min}g. Add more vegetables, fruits, and whole grains.` });
        }

        // Sodium
        if (totals.sodium <= targets.sodium.max) {
            items.push({ type: 'good', icon: '✅', text: `Sodium intake (${Math.round(totals.sodium)}mg) is within the safe limit of ${targets.sodium.max}mg.` });
        } else {
            items.push({ type: 'danger', icon: '🔴', text: `Sodium intake (${Math.round(totals.sodium)}mg) exceeds the limit of ${targets.sodium.max}mg. High sodium increases blood pressure risk.` });
        }

        // Cholesterol
        if (totals.cholesterol <= targets.cholesterol.max) {
            items.push({ type: 'good', icon: '✅', text: `Cholesterol (${Math.round(totals.cholesterol)}mg) is within the recommended limit of ${targets.cholesterol.max}mg.` });
        } else {
            items.push({ type: 'warning', icon: '🟡', text: `Cholesterol (${Math.round(totals.cholesterol)}mg) exceeds the recommended ${targets.cholesterol.max}mg daily limit.` });
        }

        container.innerHTML = items.map(item => `
      <div class="assessment-item ${item.type}">
        <span class="assessment-icon">${item.icon}</span>
        <span>${item.text}</span>
      </div>
    `).join('');
    }

    function renderWarnings(totals, targets) {
        const card = document.getElementById('warnings-card');
        const container = document.getElementById('warnings-content');

        if (STATE.todayLog.length === 0) {
            card.style.display = 'none';
            return;
        }

        const warnings = [];

        // Excess sugar
        if (totals.sugar > targets.sugar.max) {
            warnings.push({
                title: '🍬 Excess Sugar Intake',
                text: `You've consumed ${totals.sugar.toFixed(1)}g of sugar, which is ${((totals.sugar / targets.sugar.max) * 100).toFixed(0)}% of the WHO daily limit. Excessive sugar intake is linked to weight gain, type 2 diabetes, heart disease, tooth decay, and increased inflammation. The sugar mainly came from your sweetened beverages, desserts, and processed foods.`
            });
        }

        // Excess sodium
        if (totals.sodium > targets.sodium.max) {
            warnings.push({
                title: '🧂 High Sodium Intake',
                text: `Your sodium intake of ${Math.round(totals.sodium)}mg exceeds the recommended ${targets.sodium.max}mg daily limit. Chronic high sodium consumption leads to hypertension (high blood pressure), increased risk of stroke, heart failure, kidney disease, and stomach cancer. Processed foods, fast food, and sauces are the primary contributors.`
            });
        }

        // Excess calories
        if (totals.calories > targets.calories.max * 1.2) {
            warnings.push({
                title: '🔥 Calorie Surplus',
                text: `You've consumed ${Math.round(totals.calories)} kcal, significantly exceeding your target of ${targets.calories.max} kcal. Consistent calorie surplus leads to weight gain over time. A surplus of 500 kcal/day leads to roughly 0.5 kg (1 lb) of weight gain per week.`
            });
        }

        // Low protein
        if (totals.protein < targets.protein.min * 0.7) {
            warnings.push({
                title: '💪 Protein Deficiency',
                text: `Your protein intake of ${totals.protein.toFixed(1)}g is significantly below the recommended ${targets.protein.min}g. Insufficient protein leads to muscle loss, weakened immune system, slow wound healing, hair loss, and persistent fatigue. Prioritize lean meats, fish, eggs, legumes, or dairy.`
            });
        }

        // Low fiber
        if (totals.fiber < targets.fiber.min * 0.5) {
            warnings.push({
                title: '🌾 Very Low Fiber',
                text: `Your fiber intake of ${totals.fiber.toFixed(1)}g is well below the recommended ${targets.fiber.min}g. Low fiber diets are associated with constipation, poor gut health, higher cholesterol levels, and increased risk of colon cancer. Eat more vegetables, whole grains, legumes, and fruits.`
            });
        }

        // Excess cholesterol
        if (totals.cholesterol > targets.cholesterol.max) {
            warnings.push({
                title: '🫀 High Cholesterol Intake',
                text: `Your dietary cholesterol of ${Math.round(totals.cholesterol)}mg exceeds the recommended ${targets.cholesterol.max}mg. While dietary cholesterol's direct impact is debated, excessive intake can raise blood LDL cholesterol in some individuals, increasing cardiovascular disease risk.`
            });
        }

        // Excess fat
        if (totals.fat > targets.fat.max * 1.3) {
            warnings.push({
                title: '🥑 High Fat Intake',
                text: `Your total fat intake of ${totals.fat.toFixed(1)}g exceeds the recommended maximum of ${targets.fat.max}g. While healthy fats are essential, excessive fat intake increases calorie load and can contribute to weight gain and cardiovascular issues, especially if from saturated sources.`
            });
        }

        if (warnings.length === 0) {
            card.style.display = 'none';
            return;
        }

        card.style.display = 'block';
        container.innerHTML = warnings.map(w => `
      <div class="warning-item">
        <div class="warning-title">${w.title}</div>
        <div class="warning-text">${w.text}</div>
      </div>
    `).join('');
    }

    // ===================== RECOMMENDATIONS =====================
    function renderRecommendations(totals, targets) {
        const container = document.getElementById('recommendations-content');

        if (STATE.todayLog.length === 0) {
            container.innerHTML = '<p class="empty-state">Log today\'s meals to get personalized recommendations</p>';
            return;
        }

        const recs = [];
        const emojiMap = {
            'Grains': '🌾', 'Protein': '🥩', 'Vegetables': '🥦', 'Fruits': '🍎',
            'Dairy': '🥛', 'Beverages': '☕', 'Snacks': '🥜', 'Salads': '🥗',
            'Asian': '🍜', 'Breakfast': '🥞', 'Supplements': '💊', 'Soups': '🍲',
            'Condiments': '🫙', 'Fast Food': '🍔',
        };

        // Need more protein
        if (totals.protein < targets.protein.min) {
            const proteinFoods = FOOD_DATABASE.filter(f =>
                f.protein > 15 && f.fat < 15 && !['Fast Food', 'Snacks'].includes(f.category)
            ).sort((a, b) => b.protein - a.protein).slice(0, 3);

            proteinFoods.forEach(f => {
                recs.push({
                    name: f.name,
                    emoji: emojiMap[f.category] || '🍽️',
                    reason: `High in protein (${f.protein}g/100g). Helps meet your protein deficit of ${(targets.protein.min - totals.protein).toFixed(0)}g.`
                });
            });
        }

        // Need more fiber
        if (totals.fiber < targets.fiber.min) {
            const fiberFoods = FOOD_DATABASE.filter(f =>
                f.fiber > 3 && f.sugar < 20
            ).sort((a, b) => b.fiber - a.fiber).slice(0, 3);

            fiberFoods.forEach(f => {
                recs.push({
                    name: f.name,
                    emoji: emojiMap[f.category] || '🍽️',
                    reason: `Rich in fiber (${f.fiber}g/100g). Helps digestion and gut health.`
                });
            });
        }

        // Too much sugar → suggest low-sugar alternatives
        if (totals.sugar > targets.sugar.max) {
            const lowSugarFoods = FOOD_DATABASE.filter(f =>
                f.sugar < 3 && f.calories < 200 && ['Vegetables', 'Protein', 'Grains'].includes(f.category)
            ).sort(() => Math.random() - 0.5).slice(0, 3);

            lowSugarFoods.forEach(f => {
                recs.push({
                    name: f.name,
                    emoji: emojiMap[f.category] || '🍽️',
                    reason: `Very low sugar (${f.sugar}g/100g). A great alternative to reduce your sugar intake.`
                });
            });
        }

        // Too much sodium → suggest low-sodium options
        if (totals.sodium > targets.sodium.max) {
            const lowSodiumFoods = FOOD_DATABASE.filter(f =>
                f.sodium < 50 && f.calories > 20 && !['Condiments'].includes(f.category)
            ).sort(() => Math.random() - 0.5).slice(0, 3);

            lowSodiumFoods.forEach(f => {
                recs.push({
                    name: f.name,
                    emoji: emojiMap[f.category] || '🍽️',
                    reason: `Low sodium (${f.sodium}mg/100g). Helps reduce your sodium excess.`
                });
            });
        }

        // General balanced recommendation if nothing specific
        if (recs.length === 0) {
            // Check what food categories are missing
            const loggedCategories = new Set(STATE.todayLog.map(e => e.food.category));
            const needed = ['Vegetables', 'Fruits', 'Protein'].filter(c => !loggedCategories.has(c));

            if (needed.length > 0) {
                needed.forEach(cat => {
                    const foods = FOOD_DATABASE.filter(f => f.category === cat)
                        .sort(() => Math.random() - 0.5).slice(0, 2);
                    foods.forEach(f => {
                        recs.push({
                            name: f.name,
                            emoji: emojiMap[f.category] || '🍽️',
                            reason: `You haven't eaten any ${cat.toLowerCase()} today. Add variety for balanced nutrition.`
                        });
                    });
                });
            } else {
                // Everything looks balanced - suggest maintaining
                recs.push({
                    name: 'Keep it up!',
                    emoji: '🌟',
                    reason: 'Your nutrition today is well-balanced. Try to maintain similar eating patterns tomorrow.'
                });
            }
        }

        // Deduplicate by name
        const unique = [];
        const seen = new Set();
        recs.forEach(r => {
            if (!seen.has(r.name)) {
                seen.add(r.name);
                unique.push(r);
            }
        });

        container.innerHTML = unique.slice(0, 8).map(r => `
      <div class="rec-item">
        <span class="rec-emoji">${r.emoji}</span>
        <div class="rec-info">
          <div class="rec-name">${r.name}</div>
          <div class="rec-reason">${r.reason}</div>
        </div>
      </div>
    `).join('');
    }

    // ===================== WEEK CHART =====================
    function renderWeekChart() {
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const today = new Date();
        const todayDay = today.getDay();

        const days = document.querySelectorAll('.week-day');
        let maxCal = 2500;

        // Gather data
        const weekData = [];
        for (let i = 0; i < 7; i++) {
            const d = new Date(today);
            d.setDate(d.getDate() - (6 - i));
            const key = d.toISOString().split('T')[0];
            const dayOfWeek = d.getDay();

            let calories = 0;
            if (key === getTodayKey()) {
                calories = calculateDailyTotals(STATE.todayLog).calories;
            } else if (STATE.weeklyData[key]) {
                calories = STATE.weeklyData[key].calories || 0;
            }

            weekData.push({ key, dayOfWeek, calories, isToday: key === getTodayKey() });
            if (calories > maxCal) maxCal = calories;
        }

        days.forEach((dayEl, i) => {
            if (i < weekData.length) {
                const data = weekData[i];
                const fill = dayEl.querySelector('.week-bar-fill');
                const label = dayEl.querySelector('span');

                label.textContent = dayNames[data.dayOfWeek];
                const pct = maxCal > 0 ? Math.min(100, (data.calories / maxCal) * 100) : 0;
                fill.style.height = Math.max(pct, data.calories > 0 ? 5 : 0) + '%';

                dayEl.classList.toggle('today', data.isToday);
            }
        });
    }

    // ===================== TOAST =====================
    function showToast(message) {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2500);
    }

})();
