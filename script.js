class CountdownTimer {
    constructor({ selector, targetDate }) {
        this.selector = selector;
        this.targetDate = targetDate;

        this.timerRef = document.querySelector(this.selector);
        this.daysRef = this.timerRef.querySelector('[data-value="days"]');
        this.hoursRef = this.timerRef.querySelector('[data-value="hours"]');
        this.minsRef = this.timerRef.querySelector('[data-value="mins"]');
        this.secsRef = this.timerRef.querySelector('[data-value="secs"]');

        this.start();
    }

    start() {
        this.updateTimer();

        setInterval(() => {
            this.updateTimer();
        }, 1000);
    }

    updateTimer() {
        const currentTime = Date.now();
        const time = this.targetDate - currentTime;

        if (time <= 0) {
            this.daysRef.textContent = '00';
            this.hoursRef.textContent = '00';
            this.minsRef.textContent = '00';
            this.secsRef.textContent = '00';
            return;
        }

        const days = Math.floor(time / (1000 * 60 * 60 * 24));
        const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((time % (1000 * 60)) / 1000);

        this.daysRef.textContent = days;
        this.hoursRef.textContent = this.pad(hours);
        this.minsRef.textContent = this.pad(mins);
        this.secsRef.textContent = this.pad(secs);
    }

    pad(value) {
        return String(value).padStart(2, '0');
    }
}

const timer = new CountdownTimer({
    selector: '#timer-1',
    targetDate: new Date('Dec 31, 2026 23:59:59'),
});