import './style.scss'

type FaqButton = HTMLButtonElement & {
  dataset: {
    faqTrigger?: string
  }
}

const components = [
  ['Глюкозамин', 'Хондропротектор, который восстанавливает хрящевую ткань, уменьшает боль и воспаление в суставах, а также улучшает их подвижность.'],
  ['Хондроитин', 'Структурный компонент хряща, защищает его от разрушения, улучшает минеральный обмен и стимулирует выработку суставной жидкости.'],
  ['МСМ', 'Метилсульфонилметан укрепляет суставы, снижает воспаление и дискомфорт, поддерживает кожу, волосы, ногти и иммунитет.'],
  ['Коллаген', 'Основной фибриллярный белок соединительной ткани, обеспечивающий прочность и эластичность сухожилий, костей и хрящей.'],
  ['Босвелия', 'Подавляет воспаление в суставах, помогает сохранять комфорт при ежедневной активности.'],
  ['Витамин C', 'Участвует в синтезе коллагена и поддерживает естественные восстановительные процессы.'],
  ['Витамин E', 'Защищает клетки от окислительного стресса и поддерживает питание тканей.'],
  ['Марганец', 'Помогает формировать соединительную ткань и поддерживать обменные процессы.'],
  ['Селен', 'Антиоксидантная поддержка и вклад в нормальную работу защитных систем организма.'],
]

const faqs = [
  ['Можно ли Complex SW СУСТАВЫ принимать с другими препаратами?', 'Перед сочетанием с лекарственными средствами или другими БАДами рекомендуется проконсультироваться со специалистом.'],
  ['Какие противопоказания?', 'Индивидуальная непереносимость компонентов, беременность, период грудного вскармливания. Перед применением проконсультируйтесь со специалистом.'],
  ['Почему в форме порошок, а не капсулы?', 'Порошок удобен для ежедневного приема, позволяет получить полноценную порцию активных компонентов и легко смешивается с водой.'],
  ['Какова продолжительность приема комплекса?', 'Рекомендованный курс рассчитан на месяц: 1 ложка в день, растворенная в 200 мл воды.'],
]

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <header class="site-header" data-header>
    <div class="site-header__inner">
      <a class="site-header__logo" href="#hero" aria-label="FMF">
        <span>F</span><span>M</span><span>F</span>
      </a>
      <nav class="site-header__nav nav" data-menu aria-label="Основная навигация">
        <a class="nav__link" href="#product">О продукте</a>
        <a class="nav__link" href="#ingredients">Состав</a>
        <a class="nav__link" href="#audience">Для кого</a>
        <a class="nav__link" href="#price">Цена</a>
        <a class="nav__link" href="#faq">Вопросы</a>
      </nav>
      <a class="site-header__order button button--light" href="#request">Оставить заявку</a>
      <button class="site-header__burger" type="button" data-menu-toggle aria-label="Открыть меню" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>

  <main>
    <section class="hero" id="hero">
      <div class="hero__inner container">
        <div class="hero__content">
          <h1 class="hero__title">Свобода движения</h1>
          <p class="hero__subtitle">«Complex SW СУСТАВЫ» порошок для опорно-двигательного аппарата</p>
          <a class="button button--primary" href="#price">Купить в 1 клик</a>
          <div class="hero__note">
            <b>1 порция = 17 обычных капсул</b>
            <span>Комплекс, который питает суставы изнутри и способствует обновлению хрящевой ткани</span>
          </div>
        </div>
        <div class="hero__visual" aria-hidden="true">
          <img class="hero__product" src="/assets/joint-3-p1-img2-870x1100.jpeg" alt="">
          <p class="hero__meta">420 г / 30 порций<br>Месячный курс</p>
        </div>
      </div>
    </section>

    <section class="intro section" id="product">
      <div class="container">
        <h2 class="section__title intro__title">Комплекс для тех, кто хочет свободно двигаться и заботиться о своих суставах каждый день</h2>
        <div class="intro__grid">
          <img class="intro__image" src="/assets/joint-3-p1-img4-1536x1024.jpeg" alt="Визуализация сустава">
          <div class="intro__text">
            <h3>Комплекс для ежедневной нутритивной поддержки суставов и естественного обновления хрящевой ткани, помогающий сохранять подвижность и комфорт при активном образе жизни</h3>
            <p>Это сбалансированный комплекс витаминов и микроэлементов, разработанный для ежедневного приема. Он обеспечивает питание суставов и стимулирует восстановление хряща, что дарит свободу движений без дискомфорта даже при высоких физических нагрузках.</p>
            <a class="button button--primary" href="#request">Оставить заявку</a>
          </div>
        </div>
      </div>
    </section>

    <section class="benefits" aria-label="Преимущества">
      <div class="benefits__curve" aria-hidden="true"></div>
      <div class="benefits__inner container">
        <article class="benefits__lead">
          <h2>Оставить заявку</h2>
          <p>Представьте, что вы каждый день даете своим суставам «витамин бодрости», который помогает им оставаться гибкими и здоровыми.</p>
          <p>Благодаря поддержке естественных процессов обновления тканей, вы забываете о скованности и с легкостью наслаждаетесь любимым спортом или прогулками.</p>
          <img src="/assets/joint-3-p1-img3-761x970.jpeg" alt="Complex SW СУСТАВЫ">
        </article>
        <div class="benefits__cards">
          <article class="benefit-card benefit-card--right">
            <span class="benefit-card__icon">◎</span>
            <h3>Питание суставов</h3>
            <p>Полноценный рацион для ваших суставов. Ежедневно снабжаем хрящевую ткань важными витаминами и микроэлементами.</p>
          </article>
          <article class="benefit-card">
            <span class="benefit-card__icon">⌁</span>
            <h3>Регенерация</h3>
            <p>Запуск собственных механизмов организма по восстановлению хряща, а не просто временное маскирование проблемы.</p>
          </article>
          <article class="benefit-card benefit-card--right">
            <span class="benefit-card__icon">↗</span>
            <h3>Результат</h3>
            <p>Сохраняем комфорт в любом движении. Помогаем дольше оставаться активными и заниматься любимыми делами.</p>
          </article>
          <article class="benefit-card">
            <span class="benefit-card__icon">✦</span>
            <h3>Особенный состав</h3>
            <p>Витамины и микроэлементы, традиционно используемые для поддержки хрящевой ткани и суставов.</p>
          </article>
          <article class="benefit-card benefit-card--right">
            <span class="benefit-card__icon">▧</span>
            <h3>Комплексный эффект</h3>
            <p>Нутритивная защита и стимуляция регенерации хряща в одной формуле для ежедневной поддержки.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="cta section">
      <div class="container cta__inner">
        <img class="cta__product" src="/assets/joint-3-p1-img3-761x970.jpeg" alt="Complex SW СУСТАВЫ">
        <img class="cta__product" src="/assets/joint-3-p1-img3-761x970.jpeg" alt="">
        <h2>Питаем. Восстанавливаем. Сохраняем подвижность.</h2>
        <p>БАД «Complex SW СУСТАВЫ» от Оптисалт решает три главные задачи здоровья суставов</p>
        <a class="button button--primary" href="#request">Оставить заявку</a>
      </div>
    </section>

    <section class="composition section" id="ingredients">
      <div class="container">
        <div class="composition__panel">
          <div class="composition__media">
            <img src="/assets/joint-3-p1-img21-1024x1024.jpeg" alt="Мерная ложка с порошком">
          </div>
          <div class="composition__content">
            <h2>«Complex SW СУСТАВЫ» — комплекс из 9 активных компонентов</h2>
            <div class="composition__list">
              ${components.map(([title, text]) => `
                <article class="component">
                  <h3>${title}</h3>
                  <p>${text}</p>
                </article>
              `).join('')}
            </div>
            <a class="button button--primary" href="#price">Купить в 1 клик</a>
          </div>
        </div>
      </div>
    </section>

    <section class="audience" id="audience">
      <div class="container audience__inner">
        <h2>Подходит для всех, кто заботиться о своем здоровье и думает о своем будущем заранее.</h2>
        <div class="audience__slider" aria-label="Возрастные группы">
          <button class="audience__control" type="button" aria-label="Назад">‹</button>
          <button class="audience__control" type="button" aria-label="Вперед">›</button>
          <div class="audience__cards">
            <article class="age-card"><b>18+ лет</b><span>Поддержите суставы при первых нагрузках</span></article>
            <article class="age-card age-card--active"><b>35+ лет</b><span>Профилактика возрастных изменений</span></article>
            <article class="age-card"><b>45+ лет</b><span>Сохраняйте высокий уровень активности</span></article>
          </div>
        </div>
      </div>
    </section>

    <section class="compare section">
      <div class="container compare__grid">
        <div class="compare__text">
          <h2>Сравнение с другими продуктами</h2>
          <p>«Complex SW СУСТАВЫ» — это комплексная формула, сочетающая питание суставов, поддержку хрящевой ткани и компоненты для ежедневного комфорта. В отличие от отдельных добавок, продукт закрывает сразу несколько задач.</p>
          <div class="compare__fact">
            <span>▧</span>
            <b>1 порция = 17 обычных капсул</b>
            <small>Дает полноценную ежедневную порцию важных нутриентов.</small>
          </div>
        </div>
        <img class="compare__product" src="/assets/joint-3-p1-img5-761x1036.jpeg" alt="Complex SW СУСТАВЫ">
        <aside class="compare__buy">
          <span>▧</span>
          <h3>Курс на 1 месяц</h3>
          <p>30 порций по 420 г</p>
          <a class="button button--primary" href="#request">Купить в 1 клик</a>
        </aside>
      </div>
    </section>

    <section class="purchase section" id="price">
      <div class="container purchase__grid">
        <article class="product-card">
          <h2>«Complex SW СУСТАВЫ» для опорно-двигательного аппарата</h2>
          <img src="/assets/joint-3-p1-img3-761x970.jpeg" alt="Complex SW СУСТАВЫ">
          <p class="product-card__price">3 900 ₽</p>
          <small>для 1 курса</small>
          <a class="button button--light" href="#request">Купить в 1 клик</a>
        </article>
        <article class="usage-card">
          <h2>Инструкция и рекомендации по применению</h2>
          <img src="/assets/joint-3-p1-img12-1402x1121.jpeg" alt="Complex SW с водой и мерной ложкой">
          <p><b>1 ложка в день</b><br>Растворить в 200 мл воды<br>Принимать утром</p>
        </article>
      </div>
    </section>

    <section class="faq section" id="faq">
      <div class="container faq__list">
        ${faqs.map(([question, answer], index) => `
          <article class="faq__item ${index === 0 ? 'faq__item--open' : ''}">
            <button class="faq__question" type="button" data-faq-trigger aria-expanded="${index === 0}">
              <span>${question}</span><span class="faq__icon">+</span>
            </button>
            <div class="faq__answer">
              <p>${answer}</p>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="request section" id="request">
      <div class="container">
        <div class="request__panel">
          <div class="request__contacts">
            <h2>Остались вопросы? Напишите нам</h2>
            <p>Эл. почта</p>
            <a href="mailto:info@test.ru">info@test.ru</a>
            <div class="request__socials" aria-label="Социальные сети">
              <a href="#" aria-label="Telegram">tg</a>
              <a href="#" aria-label="VK">vk</a>
              <a href="#" aria-label="WhatsApp">wa</a>
              <a href="#" aria-label="YouTube">yt</a>
            </div>
          </div>
          <form class="request__form form" data-form novalidate>
            <label class="form__field">
              <span>Имя</span>
              <input name="name" type="text" placeholder="Как к вам обращаться" required minlength="2">
            </label>
            <label class="form__field">
              <span>Телефон</span>
              <input name="phone" type="tel" placeholder="+7 (___) ___-__-__" required>
            </label>
            <label class="form__field">
              <span>Эл. почта</span>
              <input name="email" type="email" placeholder="Ваша эл. почта" required>
            </label>
            <label class="form__field form__field--wide">
              <span>Комментарий</span>
              <textarea name="message" placeholder="Расскажите, что хотите уточнить"></textarea>
            </label>
            <label class="form__agree">
              <input name="agree" type="checkbox" required>
              <span>Я даю согласие на обработку персональных данных</span>
            </label>
            <button class="button button--primary" type="submit">Оставить заявку</button>
            <p class="form__status" data-form-status aria-live="polite"></p>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="site-footer__inner container">
      <p>© 2026. Оптисалт<br>Все права защищены</p>
      <a class="site-footer__logo" href="#hero" aria-label="FMF">FMF</a>
      <nav class="site-footer__links" aria-label="Документы">
        <a href="#">Оферта</a>
        <a href="#">Политика конфиденциальности</a>
      </nav>
    </div>
  </footer>
`

const menu = document.querySelector<HTMLElement>('[data-menu]')
const menuToggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]')

menuToggle?.addEventListener('click', () => {
  const isOpen = document.body.classList.toggle('menu-open')
  menuToggle.setAttribute('aria-expanded', String(isOpen))
})

document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const id = link.getAttribute('href')
    if (!id || id === '#') return

    const target = document.querySelector<HTMLElement>(id)
    if (!target) return

    event.preventDefault()
    document.body.classList.remove('menu-open')
    menuToggle?.setAttribute('aria-expanded', 'false')
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
})

menu?.addEventListener('click', (event) => {
  if ((event.target as HTMLElement).closest('a')) {
    document.body.classList.remove('menu-open')
  }
})

document.querySelectorAll<FaqButton>('[data-faq-trigger]').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest<HTMLElement>('.faq__item')
    if (!item) return

    const isOpen = item.classList.toggle('faq__item--open')
    button.setAttribute('aria-expanded', String(isOpen))
  })
})

const form = document.querySelector<HTMLFormElement>('[data-form]')
const status = document.querySelector<HTMLElement>('[data-form-status]')

form?.addEventListener('submit', (event) => {
  event.preventDefault()

  const data = new FormData(form)
  const phone = String(data.get('phone') ?? '').replace(/\D/g, '')
  const name = String(data.get('name') ?? '').trim()
  const email = String(data.get('email') ?? '').trim()
  const agree = data.get('agree') === 'on'
  const errors: string[] = []

  form.querySelectorAll('.form__field--error, .form__agree--error').forEach((field) => {
    field.classList.remove('form__field--error', 'form__agree--error')
  })

  const markField = (name: string) => {
    const field = form.elements.namedItem(name)
    if (field instanceof HTMLElement) {
      field.parentElement?.classList.add('form__field--error')
    }
  }

  if (name.length < 2) {
    errors.push('Укажите имя.')
    markField('name')
  }

  if (phone.length < 10) {
    errors.push('Укажите корректный телефон.')
    markField('phone')
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Укажите корректную почту.')
    markField('email')
  }

  if (!agree) {
    errors.push('Подтвердите согласие на обработку данных.')
    form.querySelector('.form__agree')?.classList.add('form__agree--error')
  }

  if (status) {
    status.textContent = errors.length ? errors[0] : 'Заявка готова к отправке. Спасибо!'
    status.classList.toggle('form__status--success', errors.length === 0)
  }

  if (!errors.length) {
    form.reset()
  }
})
