/* ============================================================
   COPPER COOPER STYLE GUIDE v5
   Interactive Charts JavaScript
   ============================================================ */

// ============================================================
// CHART MANAGER
// ============================================================

const ChartManager = {
    colors: [
        '#694425', // copper
        '#263643', // navy
        '#8B5A2B', // copper-light
        '#314A5C', // navy-light
        '#C9A07D', // warm-400
        '#6B8A9A', // slate-400
        '#A67341', // warm-600
        '#4A6B7C'  // slate-500
    ],
    
    init() {
        this.initBarCharts();
        this.initHorizontalBarCharts();
        this.initLineCharts();
        this.initPieCharts();
        this.initDonutCharts();
        this.initGaugeCharts();
        this.initCircularProgress();
        this.initSparklines();
    },
    
    // ============================================================
    // BAR CHARTS
    // ============================================================
    
    initBarCharts() {
        const charts = document.querySelectorAll('.bar-chart[data-chart]');
        
        charts.forEach(chart => {
            const data = JSON.parse(chart.dataset.chart);
            this.renderBarChart(chart, data);
        });
    },
    
    renderBarChart(container, data) {
        container.innerHTML = '';
        const maxValue = Math.max(...data.values);
        
        data.values.forEach((value, index) => {
            const barWrapper = document.createElement('div');
            barWrapper.style.cssText = `
                flex: 1;
                display: flex;
                flex-direction: column;
                align-items: center;
                height: 100%;
            `;
            
            const bar = document.createElement('div');
            bar.className = 'bar-chart-bar';
            bar.dataset.value = value;
            bar.style.height = `${(value / maxValue) * 100}%`;
            bar.style.backgroundColor = this.colors[index % this.colors.length];
            
            const label = document.createElement('div');
            label.className = 'bar-chart-label';
            label.textContent = data.labels[index];
            label.style.cssText = `
                position: static;
                margin-top: auto;
                padding-top: var(--space-2);
            `;
            
            barWrapper.appendChild(bar);
            barWrapper.appendChild(label);
            container.appendChild(barWrapper);
        });
        
        // Animate bars
        this.observeAndAnimate(container, '.bar-chart-bar');
    },
    
    // ============================================================
    // HORIZONTAL BAR CHARTS
    // ============================================================
    
    initHorizontalBarCharts() {
        const charts = document.querySelectorAll('.bar-chart-horizontal[data-chart]');
        
        charts.forEach(chart => {
            const data = JSON.parse(chart.dataset.chart);
            this.renderHorizontalBarChart(chart, data);
        });
    },
    
    renderHorizontalBarChart(container, data) {
        container.innerHTML = '';
        const maxValue = Math.max(...data.values);
        
        data.values.forEach((value, index) => {
            const item = document.createElement('div');
            item.className = 'bar-chart-horizontal-item';
            
            const label = document.createElement('div');
            label.className = 'bar-chart-horizontal-label';
            label.textContent = data.labels[index];
            
            const track = document.createElement('div');
            track.className = 'bar-chart-horizontal-track';
            
            const bar = document.createElement('div');
            bar.className = 'bar-chart-horizontal-bar';
            bar.style.width = `${(value / maxValue) * 100}%`;
            bar.style.backgroundColor = this.colors[index % this.colors.length];
            
            const valueEl = document.createElement('div');
            valueEl.className = 'bar-chart-horizontal-value';
            valueEl.textContent = value;
            
            track.appendChild(bar);
            item.appendChild(label);
            item.appendChild(track);
            item.appendChild(valueEl);
            container.appendChild(item);
        });
        
        this.observeAndAnimate(container, '.bar-chart-horizontal-bar');
    },
    
    // ============================================================
    // LINE CHARTS
    // ============================================================
    
    initLineCharts() {
        const charts = document.querySelectorAll('.line-chart[data-chart]');
        
        charts.forEach(chart => {
            const data = JSON.parse(chart.dataset.chart);
            this.renderLineChart(chart, data);
        });
    },
    
    renderLineChart(container, data) {
        const width = container.clientWidth || 400;
        const height = container.clientHeight || 200;
        const padding = 40;
        
        const maxValue = Math.max(...data.values);
        const minValue = Math.min(...data.values);
        const range = maxValue - minValue || 1;
        
        const xStep = (width - padding * 2) / (data.values.length - 1);
        
        const points = data.values.map((value, index) => {
            const x = padding + index * xStep;
            const y = height - padding - ((value - minValue) / range) * (height - padding * 2);
            return { x, y, value };
        });
        
        const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
        const areaD = pathD + ` L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;
        
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        
        // Gradient definition
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        gradient.setAttribute('id', `areaGradient-${Math.random().toString(36).substr(2, 9)}`);
        gradient.setAttribute('x1', '0%');
        gradient.setAttribute('y1', '0%');
        gradient.setAttribute('x2', '0%');
        gradient.setAttribute('y2', '100%');
        
        const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop1.setAttribute('offset', '0%');
        stop1.setAttribute('style', 'stop-color:#694425;stop-opacity:0.3');
        
        const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop2.setAttribute('offset', '100%');
        stop2.setAttribute('style', 'stop-color:#694425;stop-opacity:0.05');
        
        gradient.appendChild(stop1);
        gradient.appendChild(stop2);
        defs.appendChild(gradient);
        svg.appendChild(defs);
        
        // Grid lines
        for (let i = 0; i <= 4; i++) {
            const y = padding + (i / 4) * (height - padding * 2);
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', padding);
            line.setAttribute('y1', y);
            line.setAttribute('x2', width - padding);
            line.setAttribute('y2', y);
            line.setAttribute('class', 'line-chart-grid');
            svg.appendChild(line);
        }
        
        // Area
        const area = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        area.setAttribute('d', areaD);
        area.setAttribute('class', 'line-chart-area');
        area.setAttribute('fill', `url(#${gradient.getAttribute('id')})`);
        svg.appendChild(area);
        
        // Line
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        line.setAttribute('d', pathD);
        line.setAttribute('class', 'line-chart-line');
        svg.appendChild(line);
        
        // Points
        points.forEach((p, index) => {
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', p.x);
            circle.setAttribute('cy', p.y);
            circle.setAttribute('r', '5');
            circle.setAttribute('class', 'line-chart-point');
            circle.dataset.value = p.value;
            circle.dataset.label = data.labels ? data.labels[index] : index;
            svg.appendChild(circle);
        });
        
        container.innerHTML = '';
        container.appendChild(svg);
        
        this.observeAndAnimate(container, '.line-chart-line, .line-chart-area, .line-chart-point');
    },
    
    // ============================================================
    // PIE CHARTS
    // ============================================================
    
    initPieCharts() {
        const charts = document.querySelectorAll('.pie-chart[data-chart]');
        
        charts.forEach(chart => {
            const data = JSON.parse(chart.dataset.chart);
            this.renderPieChart(chart, data);
        });
    },
    
    renderPieChart(container, data) {
        const total = data.values.reduce((a, b) => a + b, 0);
        let cumulativePercent = 0;
        
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 100 100');
        
        data.values.forEach((value, index) => {
            const percent = (value / total) * 100;
            
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', '50');
            circle.setAttribute('cy', '50');
            circle.setAttribute('r', '15.915');
            circle.setAttribute('class', 'pie-chart-segment');
            circle.style.stroke = this.colors[index % this.colors.length];
            circle.style.strokeDashoffset = 25 - cumulativePercent;
            circle.style.setProperty('--segment-value', percent);
            
            circle.dataset.value = value;
            circle.dataset.label = data.labels[index];
            
            svg.appendChild(circle);
            cumulativePercent += percent;
        });
        
        const center = container.querySelector('.pie-chart-center');
        
        container.innerHTML = '';
        container.appendChild(svg);
        
        if (center || data.showTotal) {
            const centerEl = document.createElement('div');
            centerEl.className = 'pie-chart-center';
            centerEl.innerHTML = `
                <div class="pie-chart-total">${total}</div>
                <div class="pie-chart-label">${data.totalLabel || 'Total'}</div>
            `;
            container.appendChild(centerEl);
        }
        
        this.observeAndAnimate(container, '.pie-chart-segment');
    },
    
    // ============================================================
    // DONUT CHARTS
    // ============================================================
    
    initDonutCharts() {
        const charts = document.querySelectorAll('.donut-chart[data-chart]');
        
        charts.forEach(chart => {
            const data = JSON.parse(chart.dataset.chart);
            this.renderDonutChart(chart, data);
        });
    },
    
    renderDonutChart(container, data) {
        const total = data.values.reduce((a, b) => a + b, 0);
        let cumulativePercent = 0;
        
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 100 100');
        
        data.values.forEach((value, index) => {
            const percent = (value / total) * 100;
            
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', '50');
            circle.setAttribute('cy', '50');
            circle.setAttribute('r', '15.915');
            circle.setAttribute('class', 'donut-chart-segment');
            circle.style.stroke = this.colors[index % this.colors.length];
            circle.style.strokeDashoffset = 25 - cumulativePercent;
            circle.style.setProperty('--segment-value', percent);
            
            svg.appendChild(circle);
            cumulativePercent += percent;
        });
        
        container.innerHTML = '';
        container.appendChild(svg);
        
        const centerEl = document.createElement('div');
        centerEl.className = 'donut-chart-center';
        centerEl.innerHTML = `
            <div class="pie-chart-total">${total}</div>
            <div class="pie-chart-label">${data.totalLabel || 'Total'}</div>
        `;
        container.appendChild(centerEl);
        
        this.observeAndAnimate(container, '.donut-chart-segment');
    },
    
    // ============================================================
    // GAUGE CHARTS
    // ============================================================
    
    initGaugeCharts() {
        const charts = document.querySelectorAll('.gauge-chart[data-chart]');
        
        charts.forEach(chart => {
            const data = JSON.parse(chart.dataset.chart);
            this.renderGaugeChart(chart, data);
        });
    },
    
    renderGaugeChart(container, data) {
        const percent = Math.min(100, Math.max(0, data.value));
        const circumference = 157; // Half circle circumference for r=50
        const offset = circumference - (percent / 100) * circumference;
        
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 120 60');
        
        // Track
        const track = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        track.setAttribute('d', 'M 10 60 A 50 50 0 0 1 110 60');
        track.setAttribute('class', 'gauge-chart-track');
        svg.appendChild(track);
        
        // Bar
        const bar = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        bar.setAttribute('d', 'M 10 60 A 50 50 0 0 1 110 60');
        bar.setAttribute('class', 'gauge-chart-bar');
        bar.style.setProperty('--gauge-value', circumference - offset);
        svg.appendChild(bar);
        
        container.innerHTML = '';
        container.appendChild(svg);
        
        const valueEl = document.createElement('div');
        valueEl.className = 'gauge-chart-value';
        valueEl.textContent = `${data.value}${data.suffix || '%'}`;
        container.appendChild(valueEl);
        
        if (data.label) {
            const labelEl = document.createElement('div');
            labelEl.className = 'gauge-chart-label';
            labelEl.textContent = data.label;
            container.appendChild(labelEl);
        }
        
        this.observeAndAnimate(container, '.gauge-chart-bar');
    },
    
    // ============================================================
    // CIRCULAR PROGRESS
    // ============================================================
    
    initCircularProgress() {
        const elements = document.querySelectorAll('.progress-circular[data-value]');
        
        elements.forEach(el => {
            const value = parseInt(el.dataset.value, 10);
            this.renderCircularProgress(el, value);
        });
    },
    
    renderCircularProgress(container, value) {
        const circumference = 157; // 2 * PI * 25
        const offset = circumference - (value / 100) * circumference;
        
        container.innerHTML = `
            <svg viewBox="0 0 60 60">
                <circle class="progress-circular-track" cx="30" cy="30" r="25"></circle>
                <circle class="progress-circular-bar" cx="30" cy="30" r="25" 
                    style="stroke-dashoffset: ${offset}"></circle>
            </svg>
            <div class="progress-circular-value">${value}%</div>
        `;
    },
    
    // ============================================================
    // SPARKLINES
    // ============================================================
    
    initSparklines() {
        const sparklines = document.querySelectorAll('.sparkline[data-values]');
        
        sparklines.forEach(el => {
            const values = JSON.parse(el.dataset.values);
            this.renderSparkline(el, values);
        });
    },
    
    renderSparkline(container, values) {
        const width = container.clientWidth || 100;
        const height = container.clientHeight || 30;
        const padding = 2;
        
        const maxValue = Math.max(...values);
        const minValue = Math.min(...values);
        const range = maxValue - minValue || 1;
        
        const xStep = (width - padding * 2) / (values.length - 1);
        
        const points = values.map((value, index) => {
            const x = padding + index * xStep;
            const y = height - padding - ((value - minValue) / range) * (height - padding * 2);
            return `${x},${y}`;
        });
        
        const pathD = `M ${points.join(' L ')}`;
        const areaD = `M ${padding},${height - padding} L ${points.join(' L ')} L ${width - padding},${height - padding} Z`;
        
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
        svg.setAttribute('preserveAspectRatio', 'none');
        
        const area = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        area.setAttribute('d', areaD);
        area.setAttribute('class', 'sparkline-area');
        svg.appendChild(area);
        
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        line.setAttribute('d', pathD);
        line.setAttribute('class', 'sparkline-line');
        svg.appendChild(line);
        
        container.innerHTML = '';
        container.appendChild(svg);
    },
    
    // ============================================================
    // UTILITIES
    // ============================================================
    
    observeAndAnimate(container, selector) {
        const elements = container.querySelectorAll(selector);
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    elements.forEach((el, index) => {
                        setTimeout(() => {
                            el.classList.add('animated');
                        }, index * 100);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(container);
    },
    
    // Helper to create a chart from external call
    createBarChart(container, data) {
        container.classList.add('bar-chart');
        this.renderBarChart(container, data);
    },
    
    createLineChart(container, data) {
        container.classList.add('line-chart');
        this.renderLineChart(container, data);
    },
    
    createPieChart(container, data) {
        container.classList.add('pie-chart');
        this.renderPieChart(container, data);
    },
    
    createDonutChart(container, data) {
        container.classList.add('donut-chart');
        this.renderDonutChart(container, data);
    },
    
    createGaugeChart(container, data) {
        container.classList.add('gauge-chart');
        this.renderGaugeChart(container, data);
    }
};

// ============================================================
// SKELETON LOADER
// ============================================================

const SkeletonLoader = {
    create(type = 'text', options = {}) {
        const el = document.createElement('div');
        el.className = `skeleton skeleton-${type}`;
        
        if (options.width) el.style.width = options.width;
        if (options.height) el.style.height = options.height;
        
        return el;
    },
    
    createCard() {
        const card = document.createElement('div');
        card.className = 'skeleton-card';
        card.innerHTML = `
            <div class="skeleton skeleton-rect" style="height: 150px; margin-bottom: var(--space-4);"></div>
            <div class="skeleton skeleton-text" style="width: 80%;"></div>
            <div class="skeleton skeleton-text" style="width: 60%;"></div>
            <div class="skeleton skeleton-text" style="width: 70%;"></div>
        `;
        return card;
    },
    
    createList(count = 3) {
        const list = document.createElement('div');
        list.style.display = 'flex';
        list.style.flexDirection = 'column';
        list.style.gap = 'var(--space-4)';
        
        for (let i = 0; i < count; i++) {
            const item = document.createElement('div');
            item.style.display = 'flex';
            item.style.gap = 'var(--space-3)';
            item.innerHTML = `
                <div class="skeleton skeleton-avatar"></div>
                <div style="flex: 1;">
                    <div class="skeleton skeleton-text" style="width: 40%; margin-bottom: var(--space-2);"></div>
                    <div class="skeleton skeleton-text" style="width: 80%;"></div>
                </div>
            `;
            list.appendChild(item);
        }
        
        return list;
    },
    
    // Replace element with skeleton and restore later
    replace(element, skeletonType = 'rect') {
        const skeleton = this.create(skeletonType, {
            width: element.offsetWidth + 'px',
            height: element.offsetHeight + 'px'
        });
        
        element.style.display = 'none';
        element.parentNode.insertBefore(skeleton, element);
        
        return {
            restore: () => {
                skeleton.remove();
                element.style.display = '';
            }
        };
    }
};

// ============================================================
// INITIALIZATION
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    ChartManager.init();
});

// Export for global use
if (typeof window !== 'undefined') {
    window.CopperCooperCharts = ChartManager;
    window.CopperCooperSkeleton = SkeletonLoader;
}
