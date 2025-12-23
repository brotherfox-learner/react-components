import "./App.css";
// Todo 5: Declare Component Button เพื่อใช้ซ้ำ
// Todo 6: เปลี่ยน className เป็น add-to-cart-button-secondary
function Button() {
  return (
    <button className="add-to-cart-button-secondary">Add to Cart</button>
  );
}

// Todo 1: Declare Component สำหรับส่วน <header>
function Header() {
  return (
    <header>
      <nav>
        <div className="logo">🚀 XYZ CORP</div>
        <ul className="nav-list">
          <li><a href="#">Home</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

// Todo 2: Declare Component สำหรับส่วน <main>
function MainContent() {
  return (
    <main>
      <div className="company-detail-left">
        <h1>Welcome to XYZ Corp</h1>
        <p>Your Trusted Partner in Excellence</p>
        <img src="https://placehold.co/300x300" />
      </div>
      <div className="company-detail-right">
        <h2>About Our Company</h2>
        <p>
          Welcome to XYZ Corp, where excellence meets innovation. We are a
          passionate team dedicated to providing high-quality solutions for
          the technology industry. With a track record of 10 years of success,
          we have become a trusted partner for clients worldwide.
        </p>
        <p>
          Our mission is to empower businesses through cutting-edge
          technology. We believe in integrity, collaboration, and innovation,
          and we strive to make a positive impact on businesses and
          communities alike.
        </p>
        <p>
          At XYZ Corp, we take pride in our commitment to staying at the
          forefront of technological advancements. Our team of experts is
          ready to collaborate with you to tackle your most complex challenges
          and drive your success.
        </p>
        <button className="learn-button">Learn More</button>
      </div>
    </main>
  );
}

// Todo 3: Declare Component สำหรับส่วน <section className="product-section">
function ProductSection() {
  return (
    <section className="product-section">
      <div className="product-section-container">
        <h2 className="product-featured-heading">Featured Products</h2>
        <div className="product-card-list">
          <div className="product-card">
            <img src="https://placehold.co/300x300" alt="Premium Bluetooth Headphones" />
            <h3>Premium Bluetooth Headphones</h3>
            <p className="product-price">2,400 Baht</p>
            <Button /> {/* ใช้ Component Button แทนปุ่มเดิม (จุดที่ 1) */}
          </div>
          <div className="product-card">
            <img src="https://placehold.co/300x300" alt="Classic Leather Watch" />
            <h3>Classic Leather Watch</h3>
            <p className="product-price">4,000 Baht</p>
            <Button /> {/* ใช้ Component Button แทนปุ่มเดิม (จุดที่ 2) */}
          </div>
          <div className="product-card">
            <img src="https://placehold.co/300x300" alt="Organic Green Tea" />
            <h3>Organic Green Tea</h3>
            <p className="product-price">79.99 Baht</p>
            <Button /> {/* ใช้ Component Button แทนปุ่มเดิม (จุดที่ 3) */}
          </div>
        </div>
      </div>
    </section>
  );
}

// Todo 4: Declare Component สำหรับส่วน <footer>
function Footer() {
  return (
    <footer>
      <p>&copy; 2023 Your Ecommerce Store. All rights reserved.</p>
    </footer>
  );
}

// Component หลักที่นำทุกส่วนมาประกอบกัน
function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <Footer />
    </div>
  );
}
// function App() {
//   return (
//     <div>
//       {/*
//         Todo: 1 ให้ Declare ตัว Component ย่อย 
//        เพื่อแบ่งสัดส่วนของ HTML Element ในส่วนของ <header> 
//       */}
//       <header>
//         <nav>
//           <div className="logo">🚀 XYZ CORP</div>
//           <ul className="nav-list">
//             <li>
//               <a href="#">Home</a>
//             </li>
//             <li>
//               <a href="#">About</a>
//             </li>
//             <li>
//               <a href="#">Services</a>
//             </li>
//             <li>
//               <a href="#">Contact</a>
//             </li>
//           </ul>
//         </nav>
//       </header>

//       {/*
//         Todo 2: ให้ Declare ตัว Component ย่อย
//         เพื่อแบ่งสัดส่วนของ HTML Element ในส่วนของ <main> 
//       */}
//       <main>
//         <div className="company-detail-left">
//           <h1>Welcome to XYZ Corp</h1>
//           <p>Your Trusted Partner in Excellence</p>
//           <img src="https://placehold.co/300x300" />
//         </div>
//         <div className="company-detail-right">
//           <h2>About Our Company</h2>
//           <p>
//             Welcome to XYZ Corp, where excellence meets innovation. We are a
//             passionate team dedicated to providing high-quality solutions for
//             the technology industry. With a track record of 10 years of success,
//             we have become a trusted partner for clients worldwide.
//           </p>
//           <p>
//             Our mission is to empower businesses through cutting-edge
//             technology. We believe in integrity, collaboration, and innovation,
//             and we strive to make a positive impact on businesses and
//             communities alike.
//           </p>
//           <p>
//             At XYZ Corp, we take pride in our commitment to staying at the
//             forefront of technological advancements. Our team of experts is
//             ready to collaborate with you to tackle your most complex challenges
//             and drive your success.
//           </p>
//           <button className="learn-button">Learn More</button>
//         </div>
//       </main>

//       {/*
//         Todo 3: ให้ Declare ตัว Component ย่อย
//         เพื่อแบ่งสัดส่วนของ HTML Element ในส่วนของ <section className="product-section"> 
//       */}
//       <section className="product-section">
//         <div className="product-section-container">
//           <h2 className="product-featured-heading">Featured Products</h2>
//           <div className="product-card-list">
//             <div className="product-card">
//               <img
//                 src="https://placehold.co/300x300"
//                 alt="The Lorem Ipsum for photos."
//               />
//               <h3>Premium Bluetooth Headphones</h3>
//               <p className="product-price">2,400 Baht</p>
//               {/*
//                 Todo 5: ให้ Declare ตัว Component Button เพื่อ Render ปุ่ม “Add to Cart” ที่ซ้ำกันอยู่
//                 (จุดที่ 1)
//               */}
//               {/*
//                 Todo 6: หลังกจากทำ Todo 5 เสร็จ
//                 ให้เปลี่ยน Style ของปุ่ม “Add to Card” แก้ไข className ใน Component `Button` ที่สร้างขึ้นมา
//                 จาก “add-to-cart-button” เป็น “add-to-cart-button-secondary”
//               */}
//               <button className="add-to-cart-button">Add to Cart</button>
//             </div>
//             <div className="product-card">
//               <img
//                 src="https://placehold.co/300x300"
//                 alt="The Lorem Ipsum for photos."
//               />
//               <h3>Classic Leather Watch</h3>
//               <p className="product-price">4,000 Baht</p>
//               {/* Todo 5: (จุดที่ 2) */}
//               <button className="add-to-cart-button">Add to Cart</button>
//             </div>
//             <div className="product-card">
//               <img
//                 src="https://placehold.co/300x300"
//                 alt="The Lorem Ipsum for photos."
//               />
//               <h3>Organic Green Tea</h3>
//               <p className="product-price">79.99 Baht</p>
//               {/* Todo 5: (จุดที่ 3) */}
//               <button className="add-to-cart-button">Add to Cart</button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/*
//         Todo 4: ให้ Declare ตัว Component ย่อย
//         เพื่อแบ่งสัดส่วนของ HTML Element ในส่วนของ <footer> 
//       */}
//       <footer>
//         <p>&copy; 2023 Your Ecommerce Store. All rights reserved.</p>
//       </footer>
//     </div>
//   );
// }

// export default App;
