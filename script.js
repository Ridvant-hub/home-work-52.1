// MegaShop — інтернет-магазин

var cart = [];

function getPriceNumber(priceText) {
  if (!priceText) return 0;
  var match = priceText.replace(/\s/g, '').match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

function updateCartCount() {
  var total = cart.reduce(function (sum, item) { return sum + (item.quantity || 1); }, 0);
  document.querySelectorAll('.cart-count').forEach(function (el) {
    el.textContent = total;
  });
}

function renderCart() {
  var container = document.getElementById('cart-items');
  var emptyEl = document.getElementById('cart-empty');
  var totalBlock = document.getElementById('cart-total');
  var totalSumEl = document.getElementById('cart-total-sum');
  var form = document.getElementById('cart-checkout-form');
  if (!container) return;

  container.querySelectorAll('.cart-item').forEach(function (el) { el.remove(); });
  if (emptyEl) emptyEl.style.display = cart.length ? 'none' : 'block';

  var totalPrice = 0;
  cart.forEach(function (item, index) {
    var qty = item.quantity || 1;
    totalPrice += item.price * qty;
    var div = document.createElement('div');
    div.className = 'cart-item';
    div.dataset.index = index;
    div.innerHTML =
      '<img class="cart-item-img" src="' + (item.img || '') + '" alt="">' +
      '<div class="cart-item-info">' +
        '<p class="cart-item-name">' + (item.name || 'Товар') + '</p>' +
        '<p class="cart-item-price">' + item.price + ' грн' + (qty > 1 ? ' × ' + qty : '') + '</p>' +
      '</div>' +
      '<button type="button" class="cart-item-remove js-cart-remove" aria-label="Видалити">×</button>';
    container.appendChild(div);
  });

  if (totalBlock && totalSumEl) {
    totalBlock.style.display = cart.length ? 'flex' : 'none';
    totalSumEl.textContent = totalPrice + ' грн';
  }
  if (form) form.style.display = cart.length ? 'block' : 'none';
  updateCartCount();
}

function openCart() {
  var overlay = document.querySelector('.cart-overlay');
  var panel = document.getElementById('cart-panel');
  if (overlay) { overlay.classList.add('is-open'); overlay.setAttribute('aria-hidden', 'false'); }
  if (panel) { panel.classList.add('is-open'); panel.setAttribute('aria-hidden', 'false'); }
}

function closeCart() {
  var overlay = document.querySelector('.cart-overlay');
  var panel = document.getElementById('cart-panel');
  if (overlay) { overlay.classList.remove('is-open'); overlay.setAttribute('aria-hidden', 'true'); }
  if (panel) { panel.classList.remove('is-open'); panel.setAttribute('aria-hidden', 'true'); }
}

document.addEventListener('DOMContentLoaded', function () {
  // Відкрити / закрити кошик
  document.querySelectorAll('.js-open-cart').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openCart();
    });
  });
  document.querySelectorAll('.js-close-cart').forEach(function (btn) {
    btn.addEventListener('click', closeCart);
  });
  var overlay = document.querySelector('.js-cart-overlay');
  if (overlay) overlay.addEventListener('click', closeCart);

  // Видалити товар з кошика
  var cartItemsEl = document.getElementById('cart-items');
  if (cartItemsEl) cartItemsEl.addEventListener('click', function (e) {
    if (!e.target.classList.contains('js-cart-remove')) return;
    var item = e.target.closest('.cart-item');
    if (item && item.dataset.index !== undefined) {
      cart.splice(parseInt(item.dataset.index, 10), 1);
      renderCart();
    }
  });

  // Оформлення замовлення
  var checkoutForm = document.getElementById('cart-checkout-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (checkoutForm.querySelector('[name="name"]') || {}).value;
      var phone = (checkoutForm.querySelector('[name="phone"]') || {}).value;
      var email = (checkoutForm.querySelector('[name="email"]') || {}).value;
      var address = (checkoutForm.querySelector('[name="address"]') || {}).value;
      var list = cart.map(function (i) { return i.name + ' — ' + i.price + ' грн'; }).join('\n');
      var total = cart.reduce(function (s, i) { return s + i.price * (i.quantity || 1); }, 0);
      alert('Дякуємо за замовлення!\n\nІм\'я: ' + name + '\nТелефон: ' + phone + '\nEmail: ' + email + '\nАдреса: ' + address + '\n\nТовари:\n' + list + '\n\nРазом: ' + total + ' грн.\nМи передзвонимо для підтвердження.');
      cart = [];
      renderCart();
      checkoutForm.reset();
      closeCart();
    });
  }

  // Повноекранне відео брендів — циклічна анімація (назва + фото)
  var heroVideo = document.getElementById('hero-video');
  if (heroVideo) {
    var brands = heroVideo.querySelectorAll('.hero-video-brand');
    var slides = heroVideo.querySelectorAll('.hero-video-bg-slide');
    var current = 0;
    var interval = 2500;

    function showNextBrand() {
      if (brands.length === 0) return;
      brands[current].classList.remove('active');
      brands[current].classList.add('leave');
      if (slides[current]) {
        slides[current].classList.remove('active');
        slides[current].classList.add('leave');
      }
      current = (current + 1) % brands.length;
      brands[current].classList.remove('leave');
      brands[current].classList.add('active');
      if (slides[current]) {
        slides[current].classList.remove('leave');
        slides[current].classList.add('active');
      }
    }

    if (brands.length > 0) {
      brands.forEach(function (el, i) {
        el.classList.toggle('active', i === 0);
        el.classList.toggle('leave', i !== 0);
      });
      if (slides.length > 0) {
        slides.forEach(function (el, i) {
          el.classList.toggle('active', i === 0);
          el.classList.toggle('leave', i !== 0);
        });
      }
      var videoTimer = setInterval(showNextBrand, interval);
    }

    var skipBtn = heroVideo.querySelector('.hero-video-skip');
    if (skipBtn) {
      skipBtn.addEventListener('click', function () {
        var target = document.querySelector('#brands');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    var video = heroVideo.querySelector('video');
    if (video) video.play().catch(function () {});
  }

  // Плавна прокрутка по кліку на навігацію
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Кнопки "В кошик" — додати товар у кошик і оновити панель
  document.querySelectorAll('.product-card .btn-small').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = this.closest('.product-card');
      var nameEl = card.querySelector('h3');
      var priceEl = card.querySelector('.product-price strong');
      var imgEl = card.querySelector('.product-image img');
      var name = nameEl ? nameEl.textContent.trim() : 'Товар';
      var priceText = priceEl ? priceEl.textContent : '';
      var price = getPriceNumber(priceText);
      var img = imgEl && imgEl.src ? imgEl.src : '';
      cart.push({ name: name, price: price, img: img, quantity: 1 });
      renderCart();
      openCart();
      this.textContent = 'Додано ✓';
      var btnEl = this;
      this.style.background = '#00d2d3';
      this.style.color = '#1a1a22';
      setTimeout(function () {
        btnEl.textContent = 'В кошик';
        btnEl.style.background = '';
        btnEl.style.color = '';
      }, 1500);
    });
  });

  // Підписка на розсилку
  const form = document.querySelector('.subscribe-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && input.value.trim()) {
        alert('Дякуємо за підписку! На пошту ' + input.value + ' надішлемо знижку -15%.');
        input.value = '';
      }
    });
  }

  // Підсвітка карток брендів при наведенні (додаткова анімація)
  document.querySelectorAll('.brand-card').forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-8px) rotate(1deg)';
    });
    card.addEventListener('mouseleave', function () {
      this.style.transform = '';
    });
  });
});
