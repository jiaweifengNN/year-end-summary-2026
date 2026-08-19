/* ============================================
   2026 年终总结 — 演示文稿交互逻辑
   ============================================ */

class YearEndPresentation {
  constructor() {
    this.slides = Array.from(document.querySelectorAll('.slide'));
    this.totalSlides = this.slides.length;
    this.currentSlide = 0;
    this.isAnimating = false;

    this.progressBar = document.querySelector('.progress-fill');
    this.slideCounter = document.querySelector('.slide-counter');
    this.slideDots = document.getElementById('slideDots');
    this.prevBtn = document.querySelector('.nav-prev');
    this.nextBtn = document.querySelector('.nav-next');

    this.init();
  }

  init() {
    this.createDots();
    this.showSlide(0);
    this.bindEvents();
  }

  // 创建导航圆点
  createDots() {
    this.slides.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.className = 'slide-dot';
      dot.addEventListener('click', () => this.goTo(i));
      this.slideDots.appendChild(dot);
    });
  }

  // 显示指定幻灯片
  showSlide(index) {
    if (this.isAnimating || index < 0 || index >= this.totalSlides) return;
    this.isAnimating = true;

    // 移除当前活跃状态
    this.slides.forEach(slide => {
      slide.classList.remove('active');
      // 重置动画元素
      slide.querySelectorAll('.animate-in').forEach(el => {
        el.classList.remove('animated');
      });
    });

    const target = this.slides[index];
    target.classList.add('active');

    // 触发入场动画（等一帧确保重排完成）
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        target.querySelectorAll('.animate-in').forEach(el => {
          el.classList.add('animated');
        });
        // 触发数字计数动画
        this.animateCounters(target);
      });
    });

    this.updateUI(index);
    this.currentSlide = index;

    // 动画锁
    setTimeout(() => { this.isAnimating = false; }, 700);
  }

  // 数字计数动画
  animateCounters(slide) {
    const counters = slide.querySelectorAll('.metric-number[data-target]');
    counters.forEach(counter => {
      const target = parseInt(counter.dataset.target) || 0;
      if (target === 0) {
        counter.textContent = '0';
        return;
      }

      const duration = 1200;
      const startTime = performance.now();

      const update = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        counter.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          counter.textContent = target.toLocaleString();
        }
      };

      requestAnimationFrame(update);
    });
  }

  // 更新 UI（进度条、计数器、圆点）
  updateUI(index) {
    const progress = ((index + 1) / this.totalSlides) * 100;
    this.progressBar.style.width = progress + '%';
    this.slideCounter.textContent = `${index + 1} / ${this.totalSlides}`;

    // 更新圆点
    document.querySelectorAll('.slide-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });

    // 导航按钮状态
    this.prevBtn.style.opacity = index === 0 ? '0.3' : '1';
    this.nextBtn.style.opacity = index === this.totalSlides - 1 ? '0.3' : '1';
  }

  next() {
    if (this.currentSlide < this.totalSlides - 1) {
      this.showSlide(this.currentSlide + 1);
    }
  }

  prev() {
    if (this.currentSlide > 0) {
      this.showSlide(this.currentSlide - 1);
    }
  }

  goTo(index) {
    if (index !== this.currentSlide) {
      this.showSlide(index);
    }
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  }

  bindEvents() {
    // 键盘导航
    document.addEventListener('keydown', (e) => {
      switch(e.key) {
        case 'ArrowRight':
        case ' ':
        case 'PageDown':
          e.preventDefault();
          this.next();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          this.prev();
          break;
        case 'Home':
          e.preventDefault();
          this.goTo(0);
          break;
        case 'End':
          e.preventDefault();
          this.goTo(this.totalSlides - 1);
          break;
        case 'f':
        case 'F':
          this.toggleFullscreen();
          break;
      }
    });

    // 按钮导航
    this.prevBtn.addEventListener('click', () => this.prev());
    this.nextBtn.addEventListener('click', () => this.next());

    // 触摸滑动
    let touchStartX = 0;
    let touchStartY = 0;

    document.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const diffX = touchStartX - touchEndX;
      const diffY = touchStartY - touchEndY;

      // 只处理水平滑动
      if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY)) {
        if (diffX > 0) {
          this.next();
        } else {
          this.prev();
        }
      }
    }, { passive: true });

    // 鼠标滚轮（防抖）
    let wheelTimeout = null;
    document.addEventListener('wheel', (e) => {
      if (wheelTimeout) return;
      if (Math.abs(e.deltaY) < 30 && Math.abs(e.deltaX) < 30) return;

      if (e.deltaY > 0 || e.deltaX > 0) {
        this.next();
      } else {
        this.prev();
      }

      wheelTimeout = setTimeout(() => { wheelTimeout = null; }, 800);
    }, { passive: true });
  }
}

// 启动
document.addEventListener('DOMContentLoaded', () => {
  new YearEndPresentation();
});
