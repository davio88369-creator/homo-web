const navItems = [
  { key: 'home', label: '首頁', href: 'index.html' },
  { key: 'about', label: '關於禾茂', href: 'about.html' },
  { key: 'products', label: '產品總覽', href: 'products.html' },
  { key: 'contact', label: '聯絡我們', href: 'contact.html' },
]

const currentYear = new Date().getFullYear()

function renderHeader(activePage = '') {
  const navLinks = navItems
    .map((item) => {
      const activeClass = item.key === activePage ? ' class="active"' : ''
      return `<a${activeClass} href="${item.href}"><span class="nav-label">${item.label}</span></a>`
    })
    .join('')

  const headerClass = activePage === 'home' ? 'site-header site-header--transparent' : 'site-header'

  return `
    <header class="${headerClass}">
      <a class="brand" href="index.html" aria-label="禾茂環境首頁">
        <img class="brand-logo" src="assets/images/brand/logo.png" alt="禾茂環境" />
      </a>

      <button class="menu-button" type="button" data-menu-button aria-expanded="false">
        選單
      </button>

      <nav class="site-nav" data-site-nav aria-label="網站導覽">
        <span class="site-nav-heading" aria-hidden="true">網站導覽</span>
        ${navLinks}
      </nav>
    </header>
  `
}

function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="footer-main">
        <div class="footer-brand-block">
          <a class="footer-brand" href="index.html" aria-label="禾茂環境首頁">
            <img src="assets/images/brand/logo.png" alt="禾茂環境" />
          </a>
          <p>環境防治、空氣品質與永續材料整合服務。</p>
        </div>

        <section class="footer-column" aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title">聯絡資訊</h2>
          <dl class="footer-contact-list">
            <div>
              <dt>電話</dt>
              <dd><a href="tel:+886985381381">0985-381-381</a></dd>
            </div>
            <div>
              <dt>信箱</dt>
              <dd><a href="mailto:homao581@gmail.com">homao581@gmail.com</a></dd>
            </div>
            <div>
              <dt>地址</dt>
              <dd>
                <a href="https://maps.app.goo.gl/UeAzLg1grYSttdjq9" target="_blank" rel="noopener noreferrer">
                  新北市新店區下城里<wbr><span class="footer-address-tail">安和路一段21號</span>
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section class="footer-column" aria-labelledby="footer-hours-title">
          <h2 id="footer-hours-title">營業時間</h2>
          <p class="footer-hours">
            <span>週一至週五　09:00–18:00</span>
            <span>週六、週日　休息</span>
          </p>
          <div class="footer-social" aria-label="官方社群平台">
            <a
              href="https://lin.ee/8ZrP2WY"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="前往 LINE 官方帳號"
            >
              <img class="social-icon social-icon-line" src="assets/icons/line.webp" alt="" />
              <strong>LINE</strong>
            </a>
            <a
              href="https://www.facebook.com/houseman581"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="前往 Facebook 粉絲專頁"
            >
              <img class="social-icon social-icon-facebook" src="assets/icons/facebook.png" alt="" />
              <strong>Facebook</strong>
            </a>
          </div>
        </section>
      </div>

      <div class="footer-bottom">
        <p>© ${currentYear} 富創數位生活有限公司 版權所有</p>
      </div>
    </footer>

    <button class="top-button" type="button" data-top-button aria-label="回到頁面頂部">
      <span aria-hidden="true">↑</span>
    </button>
  `
}

document.querySelectorAll('[data-include="header"]').forEach((target) => {
  target.outerHTML = renderHeader(target.dataset.activePage)
})

document.querySelectorAll('[data-include="footer"]').forEach((target) => {
  target.outerHTML = renderFooter()
})
