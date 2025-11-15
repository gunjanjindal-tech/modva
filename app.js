const products = [
    {
        id: 1,
        name: "Blush Pink Ruffle Dress",
        image: "https://missrunway.com.au/cdn/shop/files/jolene.pink2_1b063c43-f978-4a9b-8173-da3065f32acd.jpg?crop=center&height=1758&v=1703122925&width=1397",
        price: 120,
        discount: 160
    },
    {
        id: 2,
        name: "Lavender Off-Shoulder ",
        image: "https://i.pinimg.com/736x/d1/0b/c3/d10bc373efd6dce40ca5e72d888ab018.jpg",
        price: 80,
        discount: 99
    },
    {
        id: 3,
        name: "Mocha Breeze Trouser Duo",
        image: "https://blushboutique.co.uk/wp-content/uploads/2022/08/Blush-1176-1.jpg",
        price: 95,
        discount: 130
    },
    {
        id: 4,
        name: "White Lace Sleeve Dress",
        image: "https://odette.in/cdn/shop/files/CH34_3.jpg?v=1695817481",
        price: 70,
        discount: 100
    },
    {
        id: 5,
        name: "Champagne Drape Co-Ord",
        image: "https://bohojazz.com/cdn/shop/files/drape-skirt-cowl-top-co-ord-set-champagne-bocssmc00117-2.jpg?v=1734698079",
        price: 110,
        discount: 145
    },
    {
        id: 6,
        name: "Desert Rose Maxi Dress",
        image: "https://static.dessy.com/s/i/product/v545/11069/11069-dsro-front!cropl!bgcd!ignoretrueo-big.jpg",
        price: 105,
        discount: 140
    },
    {
        id: 7,
        name: "Lilac Satin Slip Dress",
        image: "https://i.pinimg.com/736x/32/19/24/32192497e8f2ce1b8111bbd68df2b1eb.jpg",
        price: 98,
        discount: 120
    },
    {
        id: 8,
        name: "Ivory Ruffle Sleeves Gown",
        image: "https://madamebridal.com/media/catalog/product/cache/3d2d8156231548e283263514fc7e04fc/m/l/mlbrw-f24-2645-01.jpg",
        price: 140,
        discount: 180
    },
    {
        id: 9,
        name: "Midnight Blue Belted Dress",
        image: "https://cdn.chnen.com/pub/media/catalog/product/cache/291eb7f83e2fcc749bc02f4eddaacf77/4/_/4_135_27.jpg",
        price: 125,
        discount: 160
    },
    {
        id: 10,
        name: "Coral One Shoulder Dress",
        image: "https://cdn.shopify.com/s/files/1/0281/2071/1254/files/Y2A4069_1704159781.jpg?v=1724829541",
        price: 90,
        discount: 120
    },
    {
        id: 11,
        name: "Beige Cross-Back Midi ",
        image: "https://shonajoy.com/cdn/shop/files/59-CAMILLE-LACE-CROSS-BACK-MIDI-DRESS-CREAM-BLACK-01233100-367-B.jpg?v=1701905532",
        price: 102,
        discount: 130
    },
    {
        id: 12,
        name: "Buttercream Skater Dress",
        image: "https://images.asos-media.com/products/murci-exclusive-lace-halterneck-keyhole-detail-mini-dress-with-drape-tie-waist-in-buttercream/207851581-1-buttercream?$n_640w$&wid=513&fit=constrain",
        price: 85,
        discount: 115
    },
    {
        id: 13,
        name: "Mauve Wrap Neckline",
        image: "https://assets.ajio.com/medias/sys_master/root/20240702/9NYw/6683f68d1d763220faa5d86f/-473Wx593H-466482988-mauve-MODEL5.jpg",
        price: 108,
        discount: 145
    },
    {
        id: 14,
        name: "Rust Tiered Maxi Dress",
        image: "https://global.femmella.com/cdn/shop/files/9-1-2500406_ab6e3c4d-f079-485f-8467-5e13cc5b443c_1080x.jpg?v=1741180170",
        price: 100,
        discount: 135
    },
    {
        id: 15,
        name: "Frosted Mint Jumpsuit",
        image: "https://img.gepur.com/products/45000/41098/webp/origins/41098_1.webp?1645636153",
        price: 92,
        discount: 119
    },
    {
        id: 16,
        name: "Sunset Peach Pleated Dress",
        image: "https://ginghamandheels.com/cdn/shop/products/IMG_9577jpg_ce9b195f-3b24-440c-8401-9a67c89dfa8a.jpg?v=1703111337&width=640",
        price: 112,
        discount: 150
    },


];

const grid = document.getElementById("product-grid");

products.forEach(p => {
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-md-4 col-lg-3 mb-4";
    col.innerHTML = `
    <div class="card h-100">
      <img src="${p.image}" class="card-img-top" alt="${p.name}">
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">${p.name}</h5>
        <p class="price"> Discounted Price $${p.price.toFixed(2)} <br>
          <span class="discount text-muted text-decoration-line-through">Actual price $${p.discount.toFixed(2)}</span>
        </p>
        <a href="product-details.html" class="btn btn-info mt-auto">Explore More</a>
      </div>
    </div>
  `;
    grid.appendChild(col);
});

