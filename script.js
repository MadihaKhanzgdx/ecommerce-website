    const products = {
      'men-shirts': [
        {id:'ms1', title:'Classic Oxford Shirt', price:12.99, image:'https://5.imimg.com/data5/AN/RY/MY-20801759/classic-oxford-shirt-500x500.png'},
        {id:'ms2', title:'Linen Summer Shirt', price:14.00, image:'https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/464944/sub/goods_464944_sub14_3x4.jpg?width=600'},
        {id:'ms3', title:'Checked Casual Shirt', price:12.0, image:'https://t4.ftcdn.net/jpg/06/27/35/51/360_F_627355144_KiaRC3s3mDyr6wJNFdosGqSX1KUYLpCU.jpg'},
        {id:'ms4', title:'Formal White Shirt', price:11.00, image:'https://img.freepik.com/premium-photo/dress-shirt-front-view-white-background_426604-824.jpg?w=360'},
        {id:'ms5', title:'Denim Shirt', price:16.00, image:'https://static.vecteezy.com/system/resources/previews/059/656/548/non_2x/denim-shirt-casual-style-white-back-on-transparent-background-free-png.png'},
        {id:'ms6', title:'Striped Polo', price:14.99, image:'https://m.media-amazon.com/images/I/31yrVFwCPVL._SY350_.jpg'},
        {id:'ms7', title:'Casual Henley', price:17.50, image:'https://thumbs.dreamstime.com/b/ai-generated-henley-shirt-mockup-clean-white-long-sleeve-provides-perfect-template-showcasing-designs-branding-388104836.jpg'},
        {id:'ms8', title:'Slim Fit Shirt', price:18.00, image:'https://www.sachanati.com/images/mockups/tshirt/free-tshirt-mockup-blank-sachanati.com.jpg'},
      ],
      'men-pants': [
        {id:'mp1', title:'Chino Pants', price:21.99, image:'https://media.johnlewiscontent.com/i/JohnLewis/009577895?fmt=auto&$background-off-white$'},
        {id:'mp2', title:'Slim Jeans', price:16.99, image:'https://thumbs.dreamstime.com/b/men-s-regular-stretchable-dark-blue-slim-fit-jeans-white-background-casual-black-denim-men-s-paired-sneakers-tight-166029936.jpg'},
        {id:'mp3', title:'Dress Trousers', price:19.99, image:'https://thumbs.dreamstime.com/b/front-back-view-black-dress-pants-white-background-formal-menswear-apparel-classic-design-office-business-elegant-style-385250681.jpg'},
        {id:'mp4', title:'Cargo Pants', price:10.50, image:'https://png.pngtree.com/png-vector/20231209/ourmid/pngtree-mens-khaki-pants-isolated-on-a-white-background-3d-rendering-png-image_11194585.png'},
        {id:'mp5', title:'Jogger Sweatpants', price:19.99, image:'https://static.vecteezy.com/system/resources/previews/039/137/368/non_2x/ai-generated-photo-of-clean-white-jogger-pants-without-background-ready-for-mockup-png.png'},
        {id:'mp6', title:'Linen Trousers', price:16.00, image:'https://shop.mango.com/assets/rcs/pics/static/T5/fotos/S/57000570_01.jpg?imwidth=2048&imdensity=1&ts=1684244117286'},
        {id:'mp7', title:'Formal Pants', price:12.00, image:'https://tiimg.tistatic.com/fp/1/007/562/mens-regular-fit-cotton-black-fashionable-formal-paint-for-daily-wear-200.jpg'},
        {id:'mp8', title:'Slim Corduroy', price:10.00, image:'https://i.ebayimg.com/images/g/MqsAAOSwSodljccP/s-l400.jpg'},
      ],
      'men-shoes': [
        {id:'msn1', title:'White Sneakers', price:19.99, image:'https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/17097806/2022/2/10/aa9f5212-f2eb-4531-b836-1df0c3d3fe2d1644484313283MastHarbourMenWhiteStripedSneakers1.jpg'},
        {id:'msn2', title:'Leather Loafers', price:17.99, image:'https://sloshoes.com/cdn/shop/products/GenuineLeathershoe.jpg?v=1739347231'},
        {id:'msn3', title:'Running Shoes', price:22.00, image:'https://shoesrepublic.pk/cdn/shop/files/Joyride_Run_Flyknit_Blue_Comfortable_Running_Shoe_-_ShoesRepublic_-2870340.jpg?v=1724945013&width=2048'},
        {id:'msn4', title:'Chelsea Boots', price:14.00, image:'https://www.romeroferrera.com/cdn/shop/products/Hd7c1a3a424774705831f311184c08f80g.jpg?v=1735906740'},
        {id:'msn5', title:'Formal Oxfords', price:15.99, image:'https://i5.walmartimages.com/seo/Gubotare-Oxford-Shoes-for-Men-Casual-Men-s-Oxford-Dress-Sneakers-Classic-Lace-Up-Formal-Shoes-Black-8-5_dbaa3428-6713-48e3-a412-e35bb73708d2.47fd686a730c736ba93d8a8a75100f9f.jpeg'},
        {id:'msn6', title:'Canvas Slip-ons', price:13.99, image:'https://i5.walmartimages.com/seo/SIMANLAN-Men-Slip-on-Canvas-Shoes-Casual-Loafer-Shoes-Non-Slip-Slip-on-Sneakers-Black-8_1927bc46-19f9-4d7a-bf78-bcd12c7b5ac0.e40f999d4520e74faa433a848cc6a1ce.jpeg?odnHeight=1067&odnWidth=800&odnBg=FFFFFF'},
        {id:'msn7', title:'Trail Boots', price:18.00, image:'https://wildcraft.com/media/catalog/product/1/_/1_1734_1.jpg?optimize=medium&bg-color=255%2C255%2C255&fit=cover&height=375&width=370&auto=webp&format=pjpg'},
        {id:'msn8', title:'Designer Sneakers', price:20.99, image:'https://img4.dhresource.com/webp/m/0x0/f3/albu/jc/s/14/b1c05394-ecf9-4970-a242-2206fd852914.jpg'},
      ],
      'women-dresses': [
        {id:'wd1', title:'Floral Midi Dress', price:29.99, image:'https://www.needsnolabel.com/cdn/shop/files/floral_midi_dress_long_sleeves.jpg?v=1742193583&width=900'},
        {id:'wd2', title:'Little Black Dress', price:19.99, image:'https://t3.ftcdn.net/jpg/16/32/32/66/360_F_1632326648_HV6h3N6X5SSWgCfxIhpG2M8yappxVUCb.jpg'},
        {id:'wd3', title:'Summer Wrap Dress', price:25.00, image:'https://d1flfk77wl2xk4.cloudfront.net/Assets/33/904/XXL_p0193890433.jpg'},
        {id:'wd4', title:'Party Sequin Dress', price:29.99, image:'https://m.media-amazon.com/images/I/81MVzkM5-oL.jpg'},
        {id:'wd5', title:'Maxi Beach Dress', price:19.99, image:'https://m.media-amazon.com/images/I/71IdEURie9L._UY350_.jpg'},
        {id:'wd6', title:'Shirt Dress', price:22.00, image:'https://i.pinimg.com/736x/49/2e/cb/492ecbc4a052a7e310b9834b7f6595db.jpg'},
        {id:'wd7', title:'Bodycon Dress', price:45.00, image:'https://i.pinimg.com/736x/1e/ae/20/1eae203441715c4a77a617b403463ebe.jpg'},
        {id:'wd8', title:'Pleated Midi', price:12.00, image:'https://sc04.alicdn.com/kf/H70ab9533ac2d402db2e810e4b772bbebl.jpg'},
      ],
      'women-tops': [
        {id:'wt1', title:'Silk Blouse', price:19.99, image:'https://yeshansarees.com/cdn/shop/files/A9109B56-3E5E-4DF2-AA5C-F0486CB7CF3E.png?v=1714995257&width=600'},
        {id:'wt2', title:'Casual Tee', price:10.99, image:'https://i.pinimg.com/1200x/58/48/60/584860de8c9ce6ad85e76c98e18f4e67.jpg'},
        {id:'wt3', title:'Off-shoulder Top', price:11.99, image:'https://www.secretstash.pk/cdn/shop/products/8_2324cd4b-2af1-4a55-bf99-453ffd3a09e6_1080x.png?v=1643881745'},
        {id:'wt4', title:'Denim Shirt', price:14.99, image:'https://n.nordstrommedia.com/it/d6d472db-649a-4c59-9d3b-1eea37f539a2.jpeg?h=368&w=240&dpr=2'},
        {id:'wt5', title:'Lace Top', price:13.00, image:'https://i5.walmartimages.com/asr/6bf1264e-c61a-4c93-b967-1809655cecc0.25783a35dc9b4523c0a2fb5025209892.jpeg'},
        {id:'wt6', title:'Graphic Tee', price:12.00, image:'https://i.etsystatic.com/19271144/r/il/d57938/2982566791/il_570xN.2982566791_hgwl.jpg'},
        {id:'wt7', title:'Cropped Knit', price:23.00, image:'https://m.media-amazon.com/images/I/61RkCaGrqDL._AC_UY1000_.jpg'},
        {id:'wt8', title:'Sleeveless Blouse', price:10.00, image:'https://img.kwcdn.com/product/fancy/5f4ea6b3-f614-4a8d-9369-cb2f52d1b408.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp'},
      ],
      'women-accessories': [
        {id:'wa1', title:'Leather Handbag', price:29.99, image:'https://leatherskinshop.com/cdn/shop/products/product-image-270770373_1600x.jpg?v=1558902059'},
        {id:'wa2', title:'Gold Necklace', price:420.99, image:'https://malxiisa.com/cdn/shop/files/EE907140-7B50-4BCC-B118-0A88963FCAFC.jpg?v=1710998857&width=1946'},
        {id:'wa3', title:'Sunglasses', price:6.99, image:'https://static-01.daraz.com.bd/p/d7b06272dd1bc90c0dff4dfaa9e0ca5c.jpg'},
        {id:'wa4', title:'Silk Scarf', price:11.99, image:'https://shop.nma.gov.au/cdn/shop/files/Untitled-306.jpg?v=1713504497'},
        {id:'wa5', title:'Tote Bag', price:23.99, image:'https://m.media-amazon.com/images/I/61ZtsYdBqpL._SY350_QL65_.jpg'},
        {id:'wa6', title:'Hoop Earrings', price:9.99, image:'https://www.empyreanthecollective.com/cdn/shop/products/butterflyearringsfauxdoublepiercingearringsfauxearrings.jpg?v=1643882806&width=1445'},
        {id:'wa7', title:'Watch', price:19.99, image:'https://i.etsystatic.com/60684330/r/il/99de65/7289897965/il_fullxfull.7289897965_7020.jpg'},
        {id:'wa8', title:'Belt', price:7.99, image:'https://www.dhresource.com/webp/m/0x0/f2/albu/g22/M01/12/E3/rBVaE2Jx3V6AQQjiAADBPAW2N6U609.jpg'},
      ],
      'kids-boys': [
        {id:'kb1', title:'Boys Tee', price:12.99, image:'https://i.pinimg.com/236x/91/57/54/9157545ed1a1b1ac77758097ffed58c8.jpg'},
        {id:'kb2', title:'Boys Jeans', price:11.99, image:'https://i.cubmcpaws.com/fit-in/dropbox_7052211115061150.jpg'},
        {id:'kb3', title:'Kids Sneakers', price:13.99, image:'https://img.kwcdn.com/product/fancy/dcb9d97e-a301-4391-8117-fc4900b74d8e.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp'},
        {id:'kb4', title:'Hoodie', price:24.99, image:'https://manhoos.pk/wp-content/uploads/2023/01/png_20230109_185807_0000.jpg'},
      ],
      'kids-girls': [
        {id:'kg1', title:'Girls Dress', price:22.99, image:'https://i.pinimg.com/564x/d2/3f/f6/d23ff616f890eb7ea04fd5919ef2e50d.jpg'},
        {id:'kg2', title:'Girls Top', price:14.99, image:'https://online.babiesworld.com.pk/pub/media/catalog/product/cache/22f14f48b25e6ebb27dcec888bce4bf5/g/i/girl-tops-tg4456-2.jpg'},
        {id:'kg3', title:'Girls Shoes', price:15.99, image:'https://www.skechers.jp/dw/image/v2/BDCN_PRD/on/demandware.static/-/Library-Sites-SkechersSharedLibrary/default/dwa24b02d0/images/Landing/kids/content%20grid%20blocks/SKX49432_Kids_WebContentGrid_Girls_v2-LittleKids.jpg?sw=356'},
        {id:'kg4', title:'Skirt', price:13.99, image:'https://image.made-in-china.com/318f0j00OEHYGaqsuPpu/-310859450143-mp4-264-hd-mp4.webp'},
      ],
      'kids-baby': [
        {id:'kbaby1', title:'Baby Onesie', price:9.99, image:'https://i.pinimg.com/236x/82/82/83/828283f6fd62501e654dba4af07fa45b.jpg'},
        {id:'kbaby2', title:'Baby Romper', price:14.99, image:'https://thebobostore.pk/media/mf_webp/jpg/media/catalog/product/cache/8f85c997f89134b103ba9d7bf5592860/4/1/baby-feel-good-bird-romper.webp'},
        {id:'kbaby3', title:'Soft Booties', price:8.99, image:'https://www.arzaan.pk/cdn/shop/products/1767462267-334608892_900x.jpg?v=1633029210'},
        {id:'kbaby4', title:'Baby Hat', price:7.99, image:'https://www.crazytoes.in/cdn/shop/files/b9f05a84-529a-4699-b5d7-6b1b5eea444c.jpg?v=1726671094'},
      ],
    };

 
    function escapeHtml(s) { return (s+'').replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; }); }
    function escapeAttr(s) { return (s+'').replace(/"/g,'&quot;'); }

    function renderGrid(sectionId, items) {
      const container = document.getElementById(sectionId + '-grid');
      if (!container) return;
      container.innerHTML = '';
      items.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card bg-white rounded-lg overflow-hidden shadow transition-transform duration-200';
        card.innerHTML = `
          <div class="relative overflow-hidden h-64">
            <img src="${p.image}" alt="${escapeHtml(p.title)}" class="w-full h-full object-cover transition-transform duration-500">
            <button class="absolute bottom-3 right-3 bg-purple-600 text-white p-2 rounded-full hover:bg-purple-700"><i data-feather="heart"></i></button>
          </div>
          <div class="p-4">
            <h4 class="text-lg font-semibold mb-2">${escapeHtml(p.title)}</h4>
            <div class="flex items-center justify-between">
              <span class="text-purple-600 font-bold">$${p.price.toFixed(2)}</span>
              <button class="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded-md add-to-cart-btn" data-id="${p.id}" data-title="${escapeAttr(p.title)}" data-price="${p.price}" data-image="${p.image}">
                Add to Cart
              </button>
            </div>
          </div>
        `;
        container.appendChild(card);
      });
      feather.replace();
    }

   
    Object.keys(products).forEach(key => renderGrid(key, products[key]));



    let cart = [];
    function loadCart() {
      try {
        const raw = localStorage.getItem('cc_cart');
        cart = raw ? JSON.parse(raw) : [];
      } catch(e) {
        cart = [];
      }
      updateCartUI();
    }
    function saveCart() {
      localStorage.setItem('cc_cart', JSON.stringify(cart));
      updateCartUI();
    }
    function updateCartUI() {
      const count = cart.reduce((t,i)=>t+i.quantity,0);
      document.getElementById('cart-count').textContent = count;
      document.getElementById('drawer-count').textContent = count;
      renderCartItems();
      const total = cart.reduce((t,i)=>t + i.price*i.quantity, 0);
      document.getElementById('cart-total').textContent = '$' + total.toFixed(2);
    }
    function addToCart(id, title, price, image) {
      const existing = cart.find(i => i.id === id);
      if (existing) existing.quantity += 1;
      else cart.push({id, title, price: Number(price), image, quantity: 1});
      saveCart();
      showToast(`${title} added to cart`);
    }

    
    document.addEventListener('click', function(e){
      const btn = e.target.closest('.add-to-cart-btn');
      if (btn) {
        const id = btn.getAttribute('data-id');
        const title = btn.getAttribute('data-title');
        const price = parseFloat(btn.getAttribute('data-price'));
        const image = btn.getAttribute('data-image');
        addToCart(id, title, price, image);
      }
    });

    function renderCartItems(){
      const container = document.getElementById('cart-items');
      container.innerHTML = '';
      if (cart.length === 0) {
        container.innerHTML = '<p class="text-gray-500">Your cart is empty.</p>';
        return;
      }
      cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'flex items-center gap-3 mb-4';
        div.innerHTML = `
          <img src="${item.image}" class="w-16 h-16 object-cover rounded" alt="${escapeHtml(item.title)}">
          <div class="flex-1">
            <div class="font-semibold">${escapeHtml(item.title)}</div>
            <div class="text-sm text-gray-500">$${item.price.toFixed(2)} × ${item.quantity}</div>
            <div class="mt-2 flex items-center gap-2">
              <button class="text-sm px-2 py-1 border rounded decrease-qty" data-id="${item.id}">-</button>
              <button class="text-sm px-2 py-1 border rounded increase-qty" data-id="${item.id}">+</button>
              <button class="text-sm text-red-500 ml-3 remove-item" data-id="${item.id}">Remove</button>
            </div>
          </div>
        `;
        container.appendChild(div);
      });
    }

  
    const cartDrawer = document.getElementById('cart-drawer');
    document.getElementById('open-cart-btn').addEventListener('click', () => cartDrawer.classList.add('open'));
    document.getElementById('close-cart').addEventListener('click', () => cartDrawer.classList.remove('open'));
    document.getElementById('clear-cart').addEventListener('click', () => { cart = []; saveCart(); });

    document.getElementById('cart-items').addEventListener('click', function(e){
      if (e.target.closest('.increase-qty')) {
        const id = e.target.closest('.increase-qty').dataset.id;
        const it = cart.find(x=>x.id===id); if (it){ it.quantity++; saveCart(); }
      } else if (e.target.closest('.decrease-qty')) {
        const id = e.target.closest('.decrease-qty').dataset.id;
        const it = cart.find(x=>x.id===id); if (it){ it.quantity = Math.max(1, it.quantity-1); saveCart(); }
      } else if (e.target.closest('.remove-item')) {
        const id = e.target.closest('.remove-item').dataset.id;
        cart = cart.filter(x=>x.id!==id); saveCart();
      }
    });

    // document.getElementById('checkout-btn').addEventListener('click', function(){
    //   if (cart.length === 0) { alert('Cart is empty'); return; }
    //   alert('Checkout demo — cart cleared.');
    //   cart = []; saveCart();
    //   cartDrawer.classList.remove('open');
    // });

    function showToast(msg) {
      const t = document.createElement('div');
      t.textContent = msg;
      t.className = 'fixed bottom-6 right-6 bg-black text-white px-4 py-2 rounded shadow';
      document.body.appendChild(t);
      setTimeout(()=> t.classList.add('opacity-0'), 1600);
      setTimeout(()=> t.remove(), 2200);
    }

   
    
    function setupDropdowns() {
      const dropdowns = Array.from(document.querySelectorAll('.dropdown'));
      dropdowns.forEach(dd => {
        const btn = dd.querySelector('.dropdown-btn');
        const menu = dd.querySelector('.dropdown-menu');

        
        if (menu) {
          menu.classList.remove('dd-open'); menu.classList.add('dd-hidden');
        }

        if (!btn || !menu) return;
        btn.addEventListener('click', function(e){
          e.stopPropagation();
        
          dropdowns.forEach(other => {
            const om = other.querySelector('.dropdown-menu');
            if (om && other !== dd) {
              om.classList.remove('dd-open'); om.classList.add('dd-hidden');
            }
          });
        
          const isOpen = menu.classList.contains('dd-open');
          if (isOpen) { menu.classList.remove('dd-open'); menu.classList.add('dd-hidden'); }
          else       { menu.classList.remove('dd-hidden'); menu.classList.add('dd-open'); }
        });

      
        menu.querySelectorAll('a').forEach(a => {
          a.addEventListener('click', () => {
            menu.classList.remove('dd-open'); menu.classList.add('dd-hidden');
          });
        });
      });

      document.addEventListener('click', () => {
        dropdowns.forEach(dd => {
          const menu = dd.querySelector('.dropdown-menu');
          if (menu) { menu.classList.remove('dd-open'); menu.classList.add('dd-hidden'); }
        });
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          dropdowns.forEach(dd => {
            const menu = dd.querySelector('.dropdown-menu');
            if (menu) { menu.classList.remove('dd-open'); menu.classList.add('dd-hidden'); }
          });
        }
      });
    }

 
    document.getElementById('menu-toggle').addEventListener('click', function(){
      document.getElementById('mobile-menu').classList.toggle('hidden');
    });
    document.querySelectorAll('#mobile-menu button[data-target]').forEach(btn=>{
      btn.addEventListener('click', function(){
        const id = this.getAttribute('data-target');
        document.getElementById(id).classList.toggle('hidden');
      });
    });

    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', function(){
        if (!document.getElementById('mobile-menu').classList.contains('hidden')) {
          document.getElementById('mobile-menu').classList.add('hidden');
        }
       
        document.querySelectorAll('.dropdown-menu').forEach(m => { m.classList.remove('dd-open'); m.classList.add('dd-hidden'); });
      });
    });

    feather.replace();
    setupDropdowns();
    loadCart();

    document.getElementById('newsletter-form').addEventListener('submit', function(e){
      e.preventDefault();
      const email = document.getElementById('newsletter-email').value;
      if (!email) { alert('Enter an email'); return; }
      showToast('Subscribed with ' + email);
      document.getElementById('newsletter-email').value = '';
    });

// login section my firebase
var firebaseConfig = {
  apiKey: "AIzaSyABAvL4jG7MuI3jm3vc89dHjV9kzJmKG8",
  authDomain: "umer-s-project-bff88.firebaseapp.com",
  projectId: "umer-s-project-bff88",
  storageBucket: "umer-s-project-bff88.appspot.com",
  messagingSenderId: "1066502148835",
  appId: "1:1066502148835:web:94cbee3524df71144b2bd6",
  measurementId: "G-2C1BYX6C4W"
};