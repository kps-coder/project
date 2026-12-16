"use strict";

const modalCtrl = {

  // 초기화
  init() {
    this.modalInit();
  },

  modalInit() {
    const btnModalClose = document.querySelectorAll('.btn-modal-close');

    if (btnModalClose.length === 0) return;

    btnModalClose.forEach((btn) => {
      btn.addEventListener('click', () => {
        const modalWrap = btn.closest('.das-modal');

        if (!modalWrap) return;

        modalWrap.classList.remove('open');
      });
    });
  },

  modalOpen(openModalId) {
    const modalWrap = document.getElementById(openModalId);

    if (!modalWrap) return;

    modalWrap.classList.add('open');

    // 첫 번째 포커스 요소 찾기
    const firstFocus = modalWrap.querySelector(
      'button, input, select, textarea, a[href]'
    );

    if (firstFocus) firstFocus.focus();
  },
  modalClose(closeModalId){
    const modalWrap  = document.getElementById(closeModalId);

    if (!modalWrap) return;
    modalWrap.classList.remove('open');
  },
}

const tooltipCtrl = {
  // 초기화
  init() {
    this.tooltipInit();
    this.tooltipOutsideClick();
  },

  // 툴팁 토글
  tooltipInit() {
    const tooltipBtn = document.querySelectorAll('.btn-tooltip');

    if (tooltipBtn.length === 0) return;

    tooltipBtn.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();

        const parent = btn.closest('.das-tooltip-wrap');

        if (!parent) return;

        const isOpen = parent.classList.contains('open');

        // 모든 툴팁 닫기
        document.querySelectorAll('.das-tooltip-wrap.open').forEach((item) => {
          item.classList.remove('open');
        });

        // 현재 툴팁 토글
        if (!isOpen) {
          parent.classList.add('open');
        }
      });
    });
  },

  // 외부 영역 클릭 시 모두 닫기
  tooltipOutsideClick() {
    document.addEventListener('click', (e) => {
      if (e.target.closest('.das-tooltip-wrap')) return;

      document.querySelectorAll('.das-tooltip-wrap.open').forEach((item) => {
        item.classList.remove('open');
      });
    });
  },
};

const fontResize = {
  // 초기화
  init() {
    const btnResizeDown = document.querySelector('.btn-resize-down');
    const btnResize = document.querySelectorAll('.btn-resize');
    const btnResizeReset = document.querySelector('.btn-resize-reset');

    // 글자 크기 설정 레이어 토글
    if (btnResizeDown) {
      btnResizeDown.addEventListener('click', () => {
        const resizeWrap = document.querySelector('.das-resize');

        if (!resizeWrap) return;

        resizeWrap.classList.toggle('open');
      });
    }

    // 글자 크기 변경
    btnResize.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const target = e.currentTarget;
        const size = [...target.classList].find((cls) =>
          ['small', 'medium', 'large', 'xlarge', 'xxlarge'].includes(cls)
        );

        btnResize.forEach((item) => {
          item.classList.remove('active');
        });

        target.classList.add('active');

        this.changeFontSize(size);
        this.resizeDropClose();
      });
    });

    // 글자 크기 초기화
    if (btnResizeReset) {
      btnResizeReset.addEventListener('click', () => {
        document.body.style.zoom = '1';

        // active 초기화
        btnResize.forEach((item) => {
          item.classList.remove('active');
        });

        // medium에 active 추가
        const mediumBtn = document.querySelector('.btn-resize.medium');

        if (mediumBtn) {
          mediumBtn.classList.add('active');
        }

        this.resizeDropClose();
      });
    }

    // 외부 클릭 시 닫기
    document.addEventListener('click', (e) => {
      const resizeWrap = document.querySelector('.das-resize');

      if (!resizeWrap) return;

      if (!resizeWrap.contains(e.target)) {
        this.resizeDropClose();
      }
    });
  },

  // 글자 크기 변경
  changeFontSize(size) {
    const sizeMap = {
      small: '0.8',
      medium: '1',
      large: '1.1',
      xlarge: '1.3',
      xxlarge: '1.5',
    };

    if (!sizeMap[size]) return;

    document.body.style.zoom = sizeMap[size];
  },

  // 글자 크기 설정 레이어 열기
  resizeDropOpen() {
    const resizeWrap = document.querySelector('.das-resize');

    if (!resizeWrap) return;

    resizeWrap.classList.add('open');
  },

  // 글자 크기 설정 레이어 닫기
  resizeDropClose() {
    const resizeWrap = document.querySelector('.das-resize');

    if (!resizeWrap) return;

    resizeWrap.classList.remove('open');
  },
};

// 초기 이벤트
window.addEventListener("DOMContentLoaded", () => {
  modalCtrl.modalInit()
  tooltipCtrl.init();
  fontResize.init();
});

// 스크롤 이벤트
window.addEventListener("scroll", () => {

});

// 리사이즈 이벤트
window.addEventListener("resize", () => {
  
});
