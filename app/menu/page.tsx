"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Coffee, Flame, Leaf, Beer, Sparkles } from "lucide-react";

// Full Menu database
const menuCategories = [
  { id: "starters", name: "Starters" },
  { id: "pizza", name: "Pizza" },
  { id: "pasta", name: "Pasta" },
  { id: "mains", name: "Main Courses" },
  { id: "desserts", name: "Desserts" },
  { id: "coffee", name: "Coffee" },
  { id: "mocktails", name: "Mocktails" },
  { id: "cocktails", name: "Cocktails" },
];

const menuItems = [
  // STARTERS
  {
    name: "Classic Bruschetta",
    category: "starters",
    price: "₹395",
    description: "Toasted artisan sourdough rubbed with garlic, topped with marinated heirloom tomatoes, fresh basil, and balsamic glaze.",
    tags: ["vegetarian", "popular"],
  },
  {
    name: "Signature Mezze Platter",
    category: "starters",
    price: "₹645",
    description: "Selection of homemade hummus, tzatziki, tabbouleh, kalamata olives, house falafel, and grilled, warm pita bread.",
    tags: ["vegetarian", "popular"],
  },
  {
    name: "Calamari Fritto",
    category: "starters",
    price: "₹495",
    description: "Crispy golden calamari rings seasoned with lemon pepper, served with a citrus garlic aioli.",
    tags: [],
  },
  {
    name: "Grilled Halloumi",
    category: "starters",
    price: "₹425",
    description: "Slices of grilled Cyprus halloumi cheese served with wild honey, pomegranate seeds, and fresh mint.",
    tags: ["vegetarian"],
  },

  // PIZZA
  {
    name: "Mediterranean Pizza",
    category: "pizza",
    price: "₹595",
    description: "Authentic wood-fired sourdough crust with crumbled feta, kalamata olives, sundried tomatoes, and wild arugula.",
    tags: ["vegetarian", "popular"],
  },
  {
    name: "Truffle Mushroom Pizza",
    category: "pizza",
    price: "₹625",
    description: "White sauce base, wild forest mushrooms, buffalo mozzarella, and a drizzle of premium truffle oil.",
    tags: ["vegetarian", "chef-special"],
  },
  {
    name: "Margherita Rustica",
    category: "pizza",
    price: "₹495",
    description: "House-made tomato sauce, fresh buffalo mozzarella, heirloom cherry tomatoes, fresh basil, and olive oil.",
    tags: ["vegetarian"],
  },
  {
    name: "Diavola",
    category: "pizza",
    price: "₹625",
    description: "Spicy calabrian salami, pepperoni, fresh mozzarella, and a drizzle of hot honey on our wood-fired crust.",
    tags: ["spicy"],
  },

  // PASTA
  {
    name: "Pesto Pasta",
    category: "pasta",
    price: "₹545",
    description: "Freshly rolled fettuccine tossed in a rich basil pesto sauce, topped with toasted pine nuts and shaved parmesan.",
    tags: ["vegetarian", "popular"],
  },
  {
    name: "Wild Mushroom Gnocchi",
    category: "pasta",
    price: "₹565",
    description: "Handmade potato gnocchi tossed in a creamy Gorgonzola sauce with sautéed wild mushrooms and sage.",
    tags: ["vegetarian", "chef-special"],
  },
  {
    name: "Spaghetti Carbonara",
    category: "pasta",
    price: "₹575",
    description: "Traditional Roman style with egg yolk, Pecorino Romano, guanciale, and freshly cracked black pepper.",
    tags: [],
  },
  {
    name: "Seafood Linguine",
    category: "pasta",
    price: "₹695",
    description: "Linguine tossed with prawns, calamari, mussels, garlic, cherry tomatoes, and white wine reduction.",
    tags: ["popular"],
  },

  // MAINS
  {
    name: "Ginger Salmon",
    category: "mains",
    price: "₹725",
    description: "Pan-seared Atlantic salmon with ginger-glaze sauce, served on a bed of roasted seasonal vegetables.",
    tags: ["chef-special", "popular"],
  },
  {
    name: "Mediterranean Roasted Chicken",
    category: "mains",
    price: "₹595",
    description: "Free-range chicken breast marinated in wild oregano and lemon, served with olive oil mashed potatoes and chicken jus.",
    tags: [],
  },
  {
    name: "Grilled Lamb Chops",
    category: "mains",
    price: "₹845",
    description: "Premium Australian lamb chops crusted with fresh rosemary, served with roasted root vegetables and a red wine reduction.",
    tags: ["chef-special"],
  },
  {
    name: "Eggplant Parmigiana",
    category: "mains",
    price: "₹495",
    description: "Layers of baked eggplant, rich pomodoro sauce, mozzarella, and parmesan cheese, served with a side garden salad.",
    tags: ["vegetarian"],
  },

  // DESSERTS
  {
    name: "Tiramisu della Casa",
    category: "desserts",
    price: "₹445",
    description: "Classic Italian espresso-soaked ladyfingers, whipped mascarpone cream, dusted with premium dark cocoa powder.",
    tags: ["popular", "chef-special"],
  },
  {
    name: "Greek Baklava",
    category: "desserts",
    price: "₹395",
    description: "Layers of crispy golden phyllo pastry filled with crushed pistachios and walnuts, sweetened with wild honey syrup.",
    tags: ["popular"],
  },
  {
    name: "Citrus Panna Cotta",
    category: "desserts",
    price: "₹365",
    description: "Velvety vanilla bean panna cotta topped with a vibrant blood orange and mandarin orange gelée.",
    tags: [],
  },

  // COFFEE
  {
    name: "Espresso Single / Double",
    category: "coffee",
    price: "₹160 / 210",
    description: "Hand-pressed shot of our signature single-origin Arabica beans.",
    tags: [],
  },
  {
    name: "Santorini Iced Latte",
    category: "coffee",
    price: "₹240",
    description: "Chilled espresso and creamy milk, infused with a hint of organic lavender syrup.",
    tags: ["popular"],
  },
  {
    name: "Pour-Over V60",
    category: "coffee",
    price: "₹260",
    description: "Slowly brewed single-origin beans highlighting delicate fruity and floral notes.",
    tags: ["chef-special"],
  },
  {
    name: "Cappuccino Classico",
    category: "coffee",
    price: "₹190",
    description: "Classic balance of espresso, steamed milk, and velvety micro-foam.",
    tags: [],
  },

  // MOCKTAILS
  {
    name: "Cucumber Basil Tonic",
    category: "mocktails",
    price: "₹280",
    description: "Fresh cucumber juice muddled with sweet basil leaves, lime, and premium tonic water.",
    tags: ["popular"],
  },
  {
    name: "Santorini Sunset Mocktail",
    category: "mocktails",
    price: "₹290",
    description: "Sparkling blood orange juice, peach purée, rosemary infusion, and fresh citrus splash.",
    tags: ["chef-special"],
  },
  {
    name: "Mint & Lime Cooler",
    category: "mocktails",
    price: "₹260",
    description: "Muddled fresh mint, lime slices, sparkling water, and a touch of wild honey.",
    tags: ["vegetarian"],
  },

  // COCKTAILS
  {
    name: "Botanical Gin Tonic",
    category: "cocktails",
    price: "₹480",
    description: "Resident-infused botanical gin, elderflower tonic, served with dried grapefruit and rosemary.",
    tags: ["popular", "chef-special"],
  },
  {
    name: "Olive Dry Martini",
    category: "cocktails",
    price: "₹490",
    description: "Premium vodka, dry vermouth, served with olive brine and a single blue-cheese stuffed olive.",
    tags: ["popular"],
  },
  {
    name: "Lavender Spritz",
    category: "cocktails",
    price: "₹520",
    description: "Italian prosecco, lavender-infused liqueur, soda water, garnished with fresh lavender sprig.",
    tags: ["popular"],
  },
  {
    name: "Mediterranean Mule",
    category: "cocktails",
    price: "₹480",
    description: "Premium dark rum, spicy ginger beer, fresh lime juice, and a sprig of fresh mint.",
    tags: [],
  },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("starters");

  const filteredItems = menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-28 pb-24 bg-white">
      {/* Page Header */}
      <section className="relative py-16 bg-brand-sand/15 border-b border-brand-sand/30 overflow-hidden text-center">
        {/* Soft decorative elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-brand-olive/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 space-y-4 z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-brand-olive font-bold block">
            Mediterranean Gastronomy
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-brand-blue">
            Our Culinary Selection
          </h1>
          <p className="text-sm md:text-base text-brand-charcoal/70 max-w-2xl mx-auto leading-relaxed">
            Every dish tells a story of Mediterranean sunshine. Taste handcrafted pastas, wood-fired artisanal pizzas, premium mocktails, and award-winning coffees.
          </p>
        </div>
      </section>

      {/* Category Tabs Section */}
      <section className="max-w-7xl mx-auto px-6 mt-12">
        <div className="flex overflow-x-auto pb-4 scrollbar-thin border-b border-brand-sand/40 justify-start md:justify-center gap-2 md:gap-4 whitespace-nowrap">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-brand-blue text-white shadow-md shadow-brand-blue/15"
                  : "bg-brand-sand/20 hover:bg-brand-sand/40 text-brand-charcoal/80 hover:text-brand-blue"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="mt-16 min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
            >
              {filteredItems.map((item, idx) => (
                <div
                  key={idx}
                  className="group flex flex-col md:flex-row justify-between pb-8 border-b border-brand-sand/30 gap-4"
                >
                  <div className="space-y-2 flex-grow max-w-xl">
                    {/* Item Name & Tags */}
                    <div className="flex items-center flex-wrap gap-2.5">
                      <h3 className="font-serif text-lg md:text-xl font-bold text-brand-charcoal group-hover:text-brand-blue transition-colors duration-300">
                        {item.name}
                      </h3>
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`inline-flex items-center gap-1 text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded ${
                            tag === "chef-special"
                              ? "bg-brand-blue/10 text-brand-blue border border-brand-blue/20"
                              : tag === "popular"
                              ? "bg-brand-terracotta/10 text-brand-terracotta border border-brand-terracotta/20"
                              : tag === "vegetarian"
                              ? "bg-brand-olive/10 text-brand-olive border border-brand-olive/20"
                              : "bg-red-500/10 text-red-500 border border-red-500/20"
                          }`}
                        >
                          {tag === "vegetarian" && <Leaf className="w-2.5 h-2.5" />}
                          {tag === "chef-special" && <Sparkles className="w-2.5 h-2.5" />}
                          {tag === "popular" && <Sparkles className="w-2.5 h-2.5" />}
                          {tag === "spicy" && <Flame className="w-2.5 h-2.5" />}
                          {tag.replace("-", " ")}
                        </span>
                      ))}
                    </div>
                    {/* Description */}
                    <p className="text-xs md:text-sm text-brand-charcoal/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="shrink-0 text-right md:text-right flex items-center md:items-start justify-between md:justify-end">
                    <span className="font-sans font-bold text-brand-olive text-base md:text-lg">
                      {item.price}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Quick Booking CTA */}
      <section className="bg-brand-sand/15 py-16 mt-20 border-t border-brand-sand/30">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-blue">
            Ready to Escape to Santorini?
          </h2>
          <p className="text-xs md:text-sm text-brand-charcoal/80 max-w-xl mx-auto leading-relaxed">
            Reserve a table now to secure your open-air courtyard space or private cabin, and savor these handcrafted creations fresh from our kitchen.
          </p>
          <div className="pt-2">
            <a
              href="/#reserve"
              className="inline-flex items-center space-x-2 bg-brand-blue hover:bg-brand-blue/90 text-white text-xs font-semibold uppercase tracking-widest px-8 py-3.5 rounded-full shadow-lg transition-all duration-300"
            >
              <span>Book Your Table</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
