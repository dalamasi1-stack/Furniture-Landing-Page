
import './style.css'

document.querySelector('#app').innerHTML = `
  <main class="overflow-hidden bg-white text-[#1e1e1e]">

    <!-- HERO -->
    <section class="relative min-h-[650px] overflow-hidden bg-[#252525] text-white md:min-h-[760px]">
      <img
        src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90"
        alt="Modern furniture and living room"
        class="absolute inset-0 h-full w-full object-cover"
      />
      <div class="absolute inset-0 bg-black/45" aria-hidden="true"></div>

      <header class="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-7">
        <a href="#" class="text-3xl font-bold" aria-label="Panto home">Panto.</a>

        <nav aria-label="Main navigation" class="hidden items-center gap-10 text-sm md:flex">
          <a href="#" class="transition hover:text-orange-400">Furniture</a>
          <a href="#products" class="transition hover:text-orange-400">Shop</a>
          <a href="#about" class="transition hover:text-orange-400">About Us</a>
          <a href="#reviews" class="transition hover:text-orange-400">Contact</a>
        </nav>

        <div class="flex items-center gap-5">
          <a href="#products" class="text-sm" aria-label="Shopping cart">
            Cart <span id="cart-count" aria-live="polite" aria-atomic="true">(0)</span>
          </a>

          <button
            id="menu-button"
            class="text-2xl md:hidden"
            aria-label="Open menu"
            aria-expanded="false"
            aria-controls="mobile-menu"
            type="button"
          >
            ☰
          </button>
        </div>
      </header>

      <nav
        id="mobile-menu"
        aria-label="Mobile navigation"
        class="relative z-30 hidden space-y-4 bg-black/90 p-6 md:hidden"
      >
        <a href="#" class="block">Furniture</a>
        <a href="#products" class="block">Shop</a>
        <a href="#about" class="block">About Us</a>
        <a href="#reviews" class="block">Contact</a>
      </nav>

      <div class="relative z-10 mx-auto max-w-5xl px-6 pt-24 text-center md:pt-28">
        <p class="mb-6 text-xs uppercase tracking-[5px] text-orange-300 md:text-sm">
          Make Your Home Beautiful
        </p>

        <h1 class="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
          Make Your Interior More Minimalistic & Modern
        </h1>

        <p class="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/90 md:text-base">
          Experience comfort and elegance with our modern furniture collection.
          Find the perfect furniture for your beautiful home.
        </p>

        <a
          href="#products"
          class="mt-8 inline-block rounded-full bg-orange-500 px-9 py-4 text-sm font-semibold transition hover:bg-orange-600"
        >
          Explore Now →
        </a>
      </div>
    </section>

    <!-- WHY CHOOSE US -->
    <section id="about" class="mx-auto max-w-7xl px-6 py-20 md:py-24">
      <div class="grid gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-8">

        <div>
          <p class="mb-4 text-xs font-bold uppercase tracking-[3px] text-orange-500">
            Why Choosing Us
          </p>
          <h2 class="text-3xl font-bold leading-tight md:text-4xl">
            Why We Are The Best Choice
          </h2>
        </div>

        <article>
          <div class="mb-5 text-3xl text-orange-500" aria-hidden="true">✦</div>
          <h3 class="mb-3 text-lg font-bold">Luxury Facilities</h3>
          <p class="text-sm leading-7 text-gray-500">
            We provide elegant furniture with beautiful and modern designs.
          </p>
          <a href="#products" class="mt-4 inline-block text-sm font-semibold text-orange-500">More Info →</a>
        </article>

        <article>
          <div class="mb-5 text-3xl text-orange-500" aria-hidden="true">◇</div>
          <h3 class="mb-3 text-lg font-bold">Affordable Price</h3>
          <p class="text-sm leading-7 text-gray-500">
            Enjoy high quality furniture at reasonable and affordable prices.
          </p>
          <a href="#products" class="mt-4 inline-block text-sm font-semibold text-orange-500">More Info →</a>
        </article>

        <article>
          <div class="mb-5 text-3xl text-orange-500" aria-hidden="true">⌂</div>
          <h3 class="mb-3 text-lg font-bold">Many Choices</h3>
          <p class="text-sm leading-7 text-gray-500">
            Discover a wide collection of furniture for every room.
          </p>
          <a href="#products" class="mt-4 inline-block text-sm font-semibold text-orange-500">More Info →</a>
        </article>

      </div>
    </section>

    <!-- BEST SELLING PRODUCTS -->
    <section id="products" class="bg-[#f7f7f7] px-6 py-20 md:py-24">
      <div class="mx-auto max-w-7xl">

        <div class="mb-12 text-center">
          <p class="mb-3 text-xs font-bold uppercase tracking-[3px] text-orange-500">
            Our Collection
          </p>
          <h2 class="text-3xl font-bold md:text-4xl">Best Selling Product</h2>

          <div
            class="mt-7 inline-flex flex-wrap justify-center gap-2 rounded-full bg-white p-2 text-sm"
            role="group"
            aria-label="Filter products by category"
          >
            <button type="button" class="product-filter rounded-full bg-[#222] px-5 py-2 text-white" data-filter="all" aria-pressed="true">All</button>
            <button type="button" class="product-filter rounded-full px-5 py-2 text-gray-600" data-filter="chair" aria-pressed="false">Chair</button>
            <button type="button" class="product-filter rounded-full px-5 py-2 text-gray-600" data-filter="table" aria-pressed="false">Table</button>
            <button type="button" class="product-filter rounded-full px-5 py-2 text-gray-600" data-filter="sofa" aria-pressed="false">Sofa</button>
          </div>
        </div>

        <div id="product-list" class="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-7" aria-live="polite">

          <article class="product-card overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg" data-category="chair">
            <div class="h-48 bg-[#eeeeee] md:h-64">
              <img src="https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=700&q=85" alt="Modern chair" class="h-full w-full object-cover" loading="lazy" />
            </div>
            <div class="p-4 md:p-5">
              <p class="text-xs text-gray-400">Chair</p>
              <h3 class="mt-2 font-semibold">Modern Chair</h3>
              <div class="mt-4 flex items-center justify-between">
                <span class="font-bold text-orange-600">$120</span>
                <button type="button" class="add-cart h-9 w-9 rounded-full bg-[#222] text-xl text-white transition hover:bg-orange-500" aria-label="Add Modern Chair to cart">+</button>
              </div>
            </div>
          </article>

          <article class="product-card overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg" data-category="chair">
            <div class="h-48 bg-[#eeeeee] md:h-64">
              <img src="https://images.unsplash.com/photo-1598300056393-4aac492f4344?auto=format&fit=crop&w=700&q=85" alt="Luxury chair" class="h-full w-full object-cover" loading="lazy" />
            </div>
            <div class="p-4 md:p-5">
              <p class="text-xs text-gray-400">Chair</p>
              <h3 class="mt-2 font-semibold">Luxury Chair</h3>
              <div class="mt-4 flex items-center justify-between">
                <span class="font-bold text-orange-600">$150</span>
                <button type="button" class="add-cart h-9 w-9 rounded-full bg-[#222] text-xl text-white transition hover:bg-orange-500" aria-label="Add Luxury Chair to cart">+</button>
              </div>
            </div>
          </article>

          <article class="product-card overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg" data-category="chair">
            <div class="h-48 bg-[#eeeeee] md:h-64">
              <img src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=700&q=85" alt="Designer chair" class="h-full w-full object-cover" loading="lazy" />
            </div>
            <div class="p-4 md:p-5">
              <p class="text-xs text-gray-400">Chair</p>
              <h3 class="mt-2 font-semibold">Designer Seat</h3>
              <div class="mt-4 flex items-center justify-between">
                <span class="font-bold text-orange-600">$180</span>
                <button type="button" class="add-cart h-9 w-9 rounded-full bg-[#222] text-xl text-white transition hover:bg-orange-500" aria-label="Add Designer Seat to cart">+</button>
              </div>
            </div>
          </article>

          <article class="product-card overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg" data-category="chair">
            <div class="h-48 bg-[#eeeeee] md:h-64">
              <img src="https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=700&q=85" alt="Classic chair" class="h-full w-full object-cover" loading="lazy" />
            </div>
            <div class="p-4 md:p-5">
              <p class="text-xs text-gray-400">Chair</p>
              <h3 class="mt-2 font-semibold">Classic Chair</h3>
              <div class="mt-4 flex items-center justify-between">
                <span class="font-bold text-orange-600">$135</span>
                <button type="button" class="add-cart h-9 w-9 rounded-full bg-[#222] text-xl text-white transition hover:bg-orange-500" aria-label="Add Classic Chair to cart">+</button>
              </div>
            </div>
          </article>

        </div>

        <div class="mt-12 text-center">
          <a href="#products" class="inline-block rounded-full bg-orange-500 px-8 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
            View All Products →
          </a>
        </div>
      </div>
    </section>

    <!-- EXPERIENCE -->
    <section class="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-20 md:py-28">
      <div class="overflow-hidden rounded-tr-[90px] rounded-bl-[90px]">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85"
          alt="Beautiful modern living room"
          class="h-[320px] w-full object-cover md:h-[450px]"
          loading="lazy"
        />
      </div>

      <div class="max-w-lg">
        <p class="mb-4 text-xs font-bold uppercase tracking-[3px] text-orange-500">Our Experience</p>
        <h2 class="text-3xl font-bold leading-tight md:text-5xl">
          We Provide You The Best Experience
        </h2>
        <p class="mt-6 text-sm leading-8 text-gray-500">
          Every detail matters. From the first design idea to the final product,
          we focus on creating furniture that makes your everyday life more
          comfortable and beautiful.
        </p>
        <a href="#materials" class="mt-6 inline-block text-sm font-semibold text-orange-500">Learn More →</a>
      </div>
    </section>

    <!-- MATERIALS -->
    <section id="materials" class="bg-[#faf8f5] px-6 py-20 md:py-28">
      <div class="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-20">

        <div class="max-w-lg">
          <p class="mb-4 text-xs font-bold uppercase tracking-[3px] text-orange-500">Our Materials</p>
          <h2 class="text-3xl font-bold leading-tight md:text-5xl">
            Very Serious Materials For Making Furniture
          </h2>
          <p class="mt-6 text-sm leading-8 text-gray-500">
            We choose premium wood, quality fabrics and durable materials
            to create furniture that lasts for years. Our passion is reflected
            in every piece.
          </p>
          <a href="#products" class="mt-6 inline-block text-sm font-semibold text-orange-500">Explore Materials →</a>
        </div>

        <div class="grid grid-cols-2 items-center gap-4">
          <div class="space-y-4">
            <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=85" alt="Elegant interior design" class="h-40 w-full rounded-lg object-cover md:h-56" loading="lazy" />
            <img src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=700&q=85" alt="Modern furniture interior" class="h-40 w-full rounded-lg object-cover md:h-56" loading="lazy" />
          </div>
          <div class="space-y-4 pt-8">
            <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=85" alt="Beautiful living room" class="h-40 w-full rounded-lg object-cover md:h-56" loading="lazy" />
            <img src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=700&q=85" alt="Warm modern interior" class="h-40 w-full rounded-lg object-cover md:h-56" loading="lazy" />
          </div>
        </div>

      </div>
    </section>

    <!-- CLIENT REVIEWS -->
    <section id="reviews" class="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div class="mb-14 text-center">
        <p class="mb-3 text-xs font-bold uppercase tracking-[3px] text-orange-500">Testimonials</p>
        <h2 class="text-3xl font-bold md:text-4xl">Our Client Reviews</h2>
        <p class="mt-4 text-sm text-gray-400">What our happy customers say about us.</p>
      </div>

      <div class="grid gap-7 md:grid-cols-3">
        <article class="overflow-hidden rounded-xl bg-white shadow-lg">
          <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=85" alt="Modern living room" class="h-52 w-full object-cover" loading="lazy" />
          <div class="p-7 text-center">
            <p class="mb-3 text-orange-400" aria-label="5 out of 5 stars">★★★★★</p>
            <h3 class="font-bold">Amazing Quality</h3>
            <p class="mt-3 text-sm leading-7 text-gray-500">Beautiful furniture and excellent quality. I love the modern design.</p>
            <p class="mt-5 text-sm font-bold">Sarah Johnson</p>
          </div>
        </article>

        <article class="overflow-hidden rounded-xl bg-white shadow-lg">
          <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=700&q=85" alt="Elegant contemporary interior" class="h-52 w-full object-cover" loading="lazy" />
          <div class="p-7 text-center">
            <p class="mb-3 text-orange-400" aria-label="5 out of 5 stars">★★★★★</p>
            <h3 class="font-bold">Great Experience</h3>
            <p class="mt-3 text-sm leading-7 text-gray-500">The furniture is comfortable, elegant and exactly what I wanted.</p>
            <p class="mt-5 text-sm font-bold">Michael Smith</p>
          </div>
        </article>

        <article class="overflow-hidden rounded-xl bg-white shadow-lg">
          <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=700&q=85" alt="Minimalist luxury home" class="h-52 w-full object-cover" loading="lazy" />
          <div class="p-7 text-center">
            <p class="mb-3 text-orange-400" aria-label="5 out of 5 stars">★★★★★</p>
            <h3 class="font-bold">Highly Recommended</h3>
            <p class="mt-3 text-sm leading-7 text-gray-500">Excellent service and lovely designs. Definitely recommended.</p>
            <p class="mt-5 text-sm font-bold">Emily Brown</p>
          </div>
        </article>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="bg-[#f7f7f7] px-6 pb-8 pt-16">
      <div class="mx-auto grid max-w-7xl grid-cols-2 gap-10 md:grid-cols-4">

        <div class="col-span-2 md:col-span-1">
          <h2 class="mb-5 text-3xl font-bold">Panto.</h2>
          <p class="max-w-xs text-sm leading-7 text-gray-500">
            The best furniture choices for your beautiful and comfortable home.
          </p>
        </div>

        <div>
          <h3 class="mb-5 font-semibold text-orange-500">Services</h3>
          <ul class="space-y-4 text-sm text-gray-500">
            <li>Furniture Collection</li>
            <li>Interior Design</li>
            <li>Delivery</li>
          </ul>
        </div>

        <div>
          <h3 class="mb-5 font-semibold text-orange-500">Company</h3>
          <ul class="space-y-4 text-sm text-gray-500">
            <li><a href="#about" class="hover:text-orange-500">About Us</a></li>
            <li><a href="#products" class="hover:text-orange-500">Products</a></li>
            <li><a href="#reviews" class="hover:text-orange-500">Reviews</a></li>
          </ul>
        </div>

        <div>
          <h3 class="mb-5 font-semibold text-orange-500">Follow Us</h3>
          <ul class="space-y-4 text-sm text-gray-500">
            <li>Facebook</li>
            <li>Instagram</li>
            <li>Twitter</li>
          </ul>
        </div>

      </div>

      <div class="mx-auto mt-12 max-w-7xl border-t border-gray-200 pt-7 text-center text-xs text-gray-400">
        Copyright © 2026 Panto Furniture. All Rights Reserved.
      </div>
    </footer>

  </main>
`

// MOBILE MENU
const menuButton = document.querySelector('#menu-button')
const mobileMenu = document.querySelector('#mobile-menu')

menuButton?.addEventListener('click', () => {
  const isHidden = mobileMenu?.classList.toggle('hidden')

  menuButton.setAttribute('aria-expanded', String(!isHidden))
  menuButton.setAttribute(
    'aria-label',
    isHidden ? 'Open menu' : 'Close menu'
  )
})

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden')
    menuButton?.setAttribute('aria-expanded', 'false')
    menuButton?.setAttribute('aria-label', 'Open menu')
  })
})

// SHOPPING CART
let cartCount = 0
const cartCounter = document.querySelector('#cart-count')

document.querySelectorAll('.add-cart').forEach((button) => {
  button.addEventListener('click', () => {
    cartCount++

    if (cartCounter) {
      cartCounter.textContent = `(${cartCount})`
    }

    const oldText = button.textContent
    button.textContent = '✓'
    button.setAttribute('aria-label', 'Added to cart')

    setTimeout(() => {
      button.textContent = oldText
      button.setAttribute(
        'aria-label',
        button.getAttribute('data-original-label') || 'Add product to cart'
      )
    }, 700)
  })

  button.dataset.originalLabel = button.getAttribute('aria-label') || 'Add product to cart'
})

// PRODUCT FILTER
const filterButtons = document.querySelectorAll('.product-filter')
const productCards = document.querySelectorAll('.product-card')

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedFilter = button.dataset.filter

    filterButtons.forEach((item) => {
      item.classList.remove('bg-[#222]', 'text-white')
      item.classList.add('text-gray-600')
      item.setAttribute('aria-pressed', 'false')
    })

    button.classList.add('bg-[#222]', 'text-white')
    button.classList.remove('text-gray-600')
    button.setAttribute('aria-pressed', 'true')

    productCards.forEach((card) => {
      const showCard =
        selectedFilter === 'all' ||
        card.dataset.category === selectedFilter

      card.classList.toggle('hidden', !showCard)
    })
  })
})
