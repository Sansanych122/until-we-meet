document.addEventListener('DOMContentLoaded', () => {
    const startDateStr = '2026-05-25T00:00:00';
    const defaultEndDateStr = '2026-09-20T00:00:00';
    const storageKey = 'reunionDate';

    const dateInput = document.getElementById('reunion-date');
    const timePassedEl = document.getElementById('time-passed');
    const timeLeftEl = document.getElementById('time-left');
    const progressBarEl = document.getElementById('progress-bar');
    const progressTextEl = document.getElementById('progress-text');

    let savedDate = localStorage.getItem(storageKey);
    if (!savedDate) {
        savedDate = defaultEndDateStr;
    }
    
    dateInput.value = savedDate.substring(0, 16);

    dateInput.addEventListener('change', (e) => {
        const newDate = new Date(e.target.value);
        if (!isNaN(newDate)) {
            localStorage.setItem(storageKey, newDate.toISOString());
            updateTimer();
        }
    });

    function renderTimeBlocks(ms) {
        const seconds = Math.floor((ms / 1000) % 60);
        const minutes = Math.floor((ms / 1000 / 60) % 60);
        const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
        const days = Math.floor(ms / (1000 * 60 * 60 * 24));

        const pDays = days.toString().padStart(2, '0');
        const pHours = hours.toString().padStart(2, '0');
        const pMinutes = minutes.toString().padStart(2, '0');
        const pSeconds = seconds.toString().padStart(2, '0');

        return `
            <div class="time-unit"><span class="number">${pDays}</span><span class="label">days</span></div>
            <div class="time-unit"><span class="number">${pHours}</span><span class="label">hrs</span></div>
            <div class="time-unit"><span class="number">${pMinutes}</span><span class="label">min</span></div>
            <div class="time-unit"><span class="number">${pSeconds}</span><span class="label">sec</span></div>
        `;
    }

    function updateTimer() {
        const now = new Date();
        const start = new Date(startDateStr);
        let endStr = localStorage.getItem(storageKey) || defaultEndDateStr;
        const end = new Date(endStr);

        const totalDuration = end - start;
        const passedDuration = now - start;
        const leftDuration = end - now;

        if (passedDuration < 0) {
            timePassedEl.innerHTML = '<div style="font-weight: 300; font-size: 1.5rem; color: var(--text-muted);">Not separated yet</div>';
            timeLeftEl.innerHTML = '<div style="font-weight: 300; font-size: 1.5rem; color: var(--text-muted);">—</div>';
            progressTextEl.textContent = "0.000%";
            progressBarEl.style.width = "0%";
            return;
        }
        
        timePassedEl.innerHTML = renderTimeBlocks(passedDuration);

        if (leftDuration <= 0) {
            timeLeftEl.innerHTML = '<div style="font-weight: 300; font-size: 1.5rem; color: var(--accent-color);">Reunited! 🎉</div>';
            progressTextEl.textContent = "100.000%";
            progressBarEl.style.width = "100%";
        } else {
            timeLeftEl.innerHTML = renderTimeBlocks(leftDuration);
            
            let progress = (passedDuration / totalDuration) * 100;
            progress = Math.max(0, Math.min(100, progress));

            progressTextEl.textContent = `${progress.toFixed(3)}%`;
            progressBarEl.style.width = `${progress}%`;
        }
    }

    updateTimer();
    setInterval(updateTimer, 1000);
});