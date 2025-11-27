import { useState } from 'react'
import UserCard from './components/UserCard'
import ProductCard from './components/ProductCard'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const users = [
    {
      id: 1,
      name: 'รัดเกล้า วัชรานุทัศน์',
      role: 'Head Baker',
      email: 'moo47391@gmail.com',
      phone: '098-410-4202',
      image: 'https://preview.redd.it/kurumi-tokisaki-loves-you-v0-1tgdwps7kzdd1.jpeg?width=640&crop=smart&auto=webp&s=1a2f4b3891994b27a97071f9d56a093bbd5d3bb5'
    }
  ];

const products = [
  {
    id: 1,
    name: 'Strawberry Dream Cake',
    price: 850,
    category: 'Whole Cake',
    description: 'เค้กสตรอว์เบอร์รีครีมสด หวานฉ่ำ.',
    image: 'https://www.allrecipes.com/thmb/-cvkC284SZawN_IrtcJEJ-GdlGU=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/712158-f3623e3925554c15907a26173832882c.jpg'
  },
  {
    id: 2,
    name: 'Double Chocolate Fudge',
    price: 990,
    category: 'Whole Cake',
    description: 'ฟัดจ์ช็อกโกแลตเข้มข้น จัดเต็มคนรักช็อกโกแลต.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHu3wova60rvhYcXcHWFxi2TRNqA-FWPXk8Q&s'
  },
  {
    id: 3,
    name: 'Lemon Cream Cheese Tower',
    price: 780,
    category: 'Whole Cake',
    description: 'ทาร์ตเลมอนครีมชีส เปรี้ยวหวานลงตัว.',
    image: 'https://oilandvinegarusa.com/cdn/shop/articles/Cream_Puff_Tower_with_Lemon_Curd_Lemon_Ice_Cream_and_Pistachio.jpg?v=1727107169'
  },
  {
    id: 4,
    name: 'Velvet Cupcake Set',
    price: 180,
    category: 'Cupcake',
    description: 'เรดเวลเวทคัพเค้ก เนื้อนุ่มละมุนลิ้น.',
    image: 'https://plaavydessertcafe.com/wp-content/uploads/2022/12/2234756201.jpg.webp'
  },
  {
    id: 5,
    name: 'Vanilla Sky Cupcakes',
    price: 150,
    category: 'Cupcake',
    description: 'คัพเค้กวานิลลา ตกแต่งด้วยวิปครีมสีฟ้า.',
    image: 'https://shop.bisou.com.my/cdn/shop/files/DSC_6715_1024x1024.jpg?v=1758071042'
  },
  {
    id: 6,
    name: 'Matcha Green Tea Cupcake',
    price: 195,
    category: 'Cupcake',
    description: 'คัพเค้กชาเขียวมัทฉะแท้จากญี่ปุ่น.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5wllbFw1ONUSkauh_qAIBl_JnxTshNS5gKQ&s'
  },
  {
    id: 7,
    name: 'Rainbow Macarons',
    price: 350,
    category: 'Cookie/Macaron',
    description: 'มาการองสีรุ้ง หลากหลายรสชาติ.',
    image: 'https://cdn.shopify.com/s/files/1/1921/3233/articles/SUNCORE_FOODS_RAINBOW_CELEBRATION_MACAROONS.jpg?v=1693963685'
  },
  {
    id: 8,
    name: 'Classic Chocolate Chip Cookies',
    price: 280,
    category: 'Cookie/Macaron',
    description: 'คุกกี้ช็อกโกแลตชิพสูตรดั้งเดิม หอมเนย.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwAaEu-SBrf_TWi96d2YMI8g3WH3s7LdPEOg&s'
  },
  {
    id: 9,
    name: 'Almond Biscotti',
    price: 320,
    category: 'Cookie/Macaron',
    description: 'บิสกิตอัลมอนด์อบกรอบ เหมาะทานคู่กาแฟ.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj5W-Ngu4JqAcFAYZ4pR7TkLFZ_3eYgSPG0Q&s'
  },
  {
    id: 10,
    name: 'Tiramisu Box',
    price: 190,
    category: 'Dessert Box',
    description: 'ทีรามิสุในกล่องขนาดพอดีคำ เข้มข้นกาแฟ.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToY5EuT3xOe8_SFH7Y4E3fbwJkvpGZRqhwtA&s'
  },
  {
    id: 11,
    name: 'Bannoffee Pie Box',
    price: 175,
    category: 'Dessert Box',
    description: 'บานอฟฟี่พาย กล้วย คาราเมล และครีม.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwJZGZQCZgtr6JQ3TuQnxFbbGtTlt1FI5NDw&s'
  },
  {
    id: 12,
    name: 'Panna Cotta Berries',
    price: 160,
    category: 'Dessert Box',
    description: 'พันนาคอตต้าเนื้อเนียน ท็อปด้วยซอสเบอร์รี่.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-VGyDFkkxCShJAzO7ZS9qSkAKymGkW17wkA&s'
  }
];

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="container my-5">
      
      {/* Header Center */}
      <header className="text-center mb-5">
        <h1 className="display-4 fw-bold text-pink">💖 Ratklao Bakery 💖</h1>
        <p className="lead text-muted">"อบด้วยรัก เพื่อรอยยิ้มของคุณ"</p>
      </header>

      {/* Section: Users - ใช้ justify-content-center เพื่อจัดให้อยู่ตรงกลางเมื่อมีจำนวนไม่เต็มแถว */}
      <section className="mb-5">
        <h2 className="mb-4 text-center text-pink">🍰 ทีมงานนักอบของเรา</h2>
        <div className="row justify-content-center">
          {users.map((user) => (
            <UserCard
              key={user.id}
              name={user.name}
              role={user.role}
              email={user.email}
              phone={user.phone}
              image={user.image}
            />
          ))}
        </div>
      </section>

      {/* Section: Products with Filter */}
      <section>
        <div className="text-center mb-4">
          <h2 className="mb-3 text-pink">🛍️ เมนูขนมหวาน</h2>
          
          {/* Filter Buttons Center */}
          <div className="btn-group" role="group">
            {categories.map(category => (
              <button
                key={category}
                type="button"
                className={`btn ${
                  selectedCategory === category 
                    ? 'btn-primary' 
                    : 'btn-outline-primary'
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid - ใช้ justify-content-center เพื่อจัดให้อยู่ตรงกลาง */}
        <div className="row justify-content-center">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="alert alert-info text-center mt-4">
            ไม่มีสินค้าในหมวดหมู่นี้ 🥺 ลองเลือกหมวดอื่นดูสิคะ
          </div>
        )}
      </section>
    </div>
  )
}

export default App