(async function() {
  try {
    const response = await fetch('products.json', { cache: 'no-store' });
    const categories = await response.json();

    const container = document.querySelector('#menu-root');
    if (!container) return;

    container.innerHTML = '';

    const fragment = document.createDocumentFragment();

    categories.forEach(category => {
      const section = document.createElement('section');
      section.className = 'menu-section';
      section.id = category.id;

      const title = document.createElement('h2');
      title.className = 'section-title';
      title.textContent = category.title;
      section.appendChild(title);

      const grid = document.createElement('div');
      grid.className = 'menu-grid';

      (category.items || []).forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-item';

        const img = document.createElement('img');
        img.className = 'menu-thumb';
        img.alt = item.name || '';
        img.src = item.image || 'images/placeholder.jpg';

        const name = document.createElement('div');
        name.className = 'item-name';
        name.innerHTML = `<i class=\"fa-solid fa-pizza-slice\"></i> ${item.name}`;

        const sizes = document.createElement('div');
        sizes.className = 'size-prices';

        const sizeEntries = Object.entries(item.sizes || {});
        let selectedSize = sizeEntries.length > 0 ? sizeEntries[0][0] : '';

        function selectOption(opt, label){
          selectedSize = label;
          sizes.querySelectorAll('.size-option').forEach(e => e.classList.remove('selected'));
          opt.classList.add('selected');
        }

        sizeEntries.forEach(([label, price], idx) => {
          const opt = document.createElement('div');
          opt.className = 'size-option' + (idx === 0 ? ' selected' : '');
          const lbl = document.createElement('div');
          lbl.className = 'size-label';
          lbl.textContent = label;
          const val = document.createElement('div');
          val.className = 'size-price';
          val.textContent = `${price} ج.م`;
          opt.appendChild(lbl);
          opt.appendChild(val);
          opt.addEventListener('pointerdown', () => selectOption(opt, label));
          opt.addEventListener('click', () => selectOption(opt, label));
          sizes.appendChild(opt);
        });

        const buyRow = document.createElement('div');
        buyRow.className = 'buy-row';
        const buyBtn = document.createElement('button');
        buyBtn.className = 'buy-btn';
        buyBtn.textContent = 'شراء';
        buyBtn.addEventListener('click', () => {
          const price = item.sizes[selectedSize] || 0;
          const cartItem = {
            id: `${item.name}-${selectedSize}`,
            name: item.name,
            size: selectedSize,
            img: item.image,
            price: price,
            quantity: 1
          };
          const existing = JSON.parse(localStorage.getItem('cart')) || [];
          const idx = existing.findIndex(p => p.id === cartItem.id);
          if (idx >= 0) {
            existing[idx].quantity += 1;
          } else {
            existing.push(cartItem);
          }
          localStorage.setItem('cart', JSON.stringify(existing));
          
          // Update cart UI immediately
          if (typeof updateCart === 'function') {
            updateCart();
          }
          
          buyBtn.textContent = 'أُضيف إلى السلة';
          setTimeout(() => (buyBtn.textContent = 'شراء'), 1200);
        });
        buyRow.appendChild(document.createElement('span'));
        buyRow.appendChild(buyBtn);

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(sizes);
        card.appendChild(buyRow);
        grid.appendChild(card);
      });

      section.appendChild(grid);
      fragment.appendChild(section);
    });

    container.appendChild(fragment);
  } catch (err) {
    console.error('Failed to load products.json', err);
  }
})();
