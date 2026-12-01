
(function () {
  function initPagination() {
    const grid = document.getElementById('product-grid');
    const pager = document.getElementById(
      'manual-product-pagination'
    );

    if (!grid || !pager) return;

    // 自动获取所有产品卡片
    const cards = Array.from(
      grid.querySelectorAll('.manual-product-card')
    );

    // 每页显示的产品数量
    const perPage = 12;

    const totalPages = Math.ceil(cards.length / perPage);
    let currentPage = 1;

    if (totalPages <= 1) {
      pager.hidden = true;
      return;
    }

    function createButton(label, page, disabled, active) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.disabled = disabled;

      if (active) {
        button.classList.add('is-active');
        button.setAttribute('aria-current', 'page');
      }

      button.addEventListener('click', function () {
        showPage(page, true);
      });

      pager.appendChild(button);
    }

    function showPage(page, scrollToTop = false) {
      currentPage = Math.max(
        1,
        Math.min(page, totalPages)
      );

      // 显示当前页产品，隐藏其他产品
      cards.forEach(function (card, index) {
        const itemPage = Math.floor(index / perPage) + 1;
        card.classList.toggle(
          'catalog-hidden',
          itemPage !== currentPage
        );
      });

      // 重新生成分页按钮
      pager.replaceChildren();

      createButton(
        '‹',
        currentPage - 1,
        currentPage === 1,
        false
      );

      for (let i = 1; i <= totalPages; i++) {
        createButton(
          String(i),
          i,
          false,
          i === currentPage
        );
      }

      createButton(
        '›',
        currentPage + 1,
        currentPage === totalPages,
        false
      );

      // 切页后回到产品列表顶部
      if (scrollToTop) {
        const top =
          grid.getBoundingClientRect().top +
          window.scrollY - 110;

        window.scrollTo({
          top: Math.max(0, top),
          behavior: 'smooth'
        });
      }
    }

    // 默认显示第一页
    showPage(1);
  }

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      initPagination,
      { once: true }
    );
  } else {
    initPagination();
  }
})();
