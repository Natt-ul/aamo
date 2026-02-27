"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ChevronLeft, Minus, Plus, ChevronDown, Leaf, Heart, Award, Recycle, Star, Check } from "lucide-react"
import { Header } from "@/components/boty/header"
import { Footer } from "@/components/boty/footer"
import { useCart } from "@/components/boty/cart-context"

const products: Record<string, {
  id: string
  name: string
  tagline: string
  description: string
  price: number
  originalPrice: number | null
  image: string
  sizes: string[]
  details: string
  howToUse: string
  ingredients: string
  delivery: string
}> = {
  "radiance-serum": {
    id: "radiance-serum",
    name: "Aamo Noctera",
    tagline: "Embrace the mystery of the night",
    description: "A captivating fragrance that blends deep woody notes with subtle floral undertones. Designed for those who radiate elegance after dark.",
    price: 350,
    originalPrice: null,
    image: "/images/products/moctera.jpg",
    sizes: ["50ml", "100ml"],
    details: "Aamo Noctera is a sophisticated evening fragrance that opens with rich oud and black amber, layered over a heart of jasmine and dark rose. The base notes of musk and sandalwood create a lasting, memorable trail that embodies nocturnal elegance.",
    howToUse: "Spray on pulse points — wrists, neck, and behind the ears. For a longer-lasting scent, apply to moisturized skin. Avoid rubbing wrists together to preserve the fragrance notes.",
    ingredients: "Alcohol Denat., Parfum (Fragrance), Aqua, Oud Extract, Jasmine Sambac, Rosa Damascena, Santalum Album Oil, Musk, Ambroxan, Benzyl Benzoate, Linalool, Citronellol.",
    delivery: "Free standard shipping on orders over Rp 500,000. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  "hydrating-serum": {
    id: "hydrating-serum",
    name: "Aamo Emil Light",
    tagline: "Light as air, unforgettable presence",
    description: "A fresh and airy fragrance with citrus and white floral notes. Perfect for everyday wear that leaves a subtle, lasting impression.",
    price: 350,
    originalPrice: null,
    image: "/images/products/light.jpg",
    sizes: ["50ml", "100ml"],
    details: "Aamo Emil Light captures the essence of a sunlit morning with bright bergamot and yuzu top notes, a delicate heart of lily of the valley and white tea, and a clean base of cedarwood and sheer musk. Effortlessly elegant for daily wear.",
    howToUse: "Spray on pulse points — wrists, neck, and behind the ears. For a longer-lasting scent, apply to moisturized skin. Avoid rubbing wrists together to preserve the fragrance notes.",
    ingredients: "Alcohol Denat., Parfum (Fragrance), Aqua, Citrus Bergamia Oil, Citrus Junos Peel Oil, Convallaria Majalis Extract, Camellia Sinensis Leaf Extract, Cedrus Atlantica Bark Oil, Musk, Linalool, Limonene.",
    delivery: "Free standard shipping on orders over Rp 500,000. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  "age-defense-serum": {
    id: "age-defense-serum",
    name: "Aamo Luminara",
    tagline: "Shine with radiant confidence",
    description: "A luminous fragrance that blends golden amber with sparkling citrus and warm vanilla. For those who light up every room they enter.",
    price: 350,
    originalPrice: null,
    image: "/images/products/luminara.jpg",
    sizes: ["50ml", "100ml"],
    details: "Aamo Luminara opens with a sparkling blend of pink pepper and mandarin, unfolding into a radiant heart of golden amber and iris. The warm base of vanilla bourbon and tonka bean creates an irresistible, glowing aura that lasts throughout the day.",
    howToUse: "Spray on pulse points — wrists, neck, and behind the ears. For a longer-lasting scent, apply to moisturized skin. Avoid rubbing wrists together to preserve the fragrance notes.",
    ingredients: "Alcohol Denat., Parfum (Fragrance), Aqua, Schinus Molle Oil, Citrus Reticulata Peel Oil, Amber Extract, Iris Pallida Root Extract, Vanilla Planifolia Fruit Extract, Dipteryx Odorata Seed Extract, Coumarin, Linalool.",
    delivery: "Free standard shipping on orders over Rp 500,000. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  "glow-serum": {
    id: "glow-serum",
    name: "Aamo Glace Amor",
    tagline: "Cool elegance, warm heart",
    description: "A fresh and romantic fragrance that balances icy freshness with warm, sensual undertones. The perfect scent for moments of passion.",
    price: 350,
    originalPrice: 68,
    image: "/images/products/amor.jpg",
    sizes: ["50ml", "100ml"],
    details: "Aamo Glace Amor is a daring composition that pairs frozen mint and cool lavender with a passionate heart of red rose and peony. The sensual dry-down of praline, white musk, and cashmere wood creates an addictive contrast of cool and warm.",
    howToUse: "Spray on pulse points — wrists, neck, and behind the ears. For a longer-lasting scent, apply to moisturized skin. Avoid rubbing wrists together to preserve the fragrance notes.",
    ingredients: "Alcohol Denat., Parfum (Fragrance), Aqua, Mentha Piperita Oil, Lavandula Angustifolia Oil, Rosa Centifolia Flower Extract, Paeonia Lactiflora Extract, Prunus Amygdalus Dulcis Oil, Musk, Cedrus Atlantica Bark Oil, Linalool, Geraniol.",
    delivery: "Free standard shipping on orders over Rp 500,000. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  "hydra-cream": {
    id: "hydra-cream",
    name: "Aamo Rosvere",
    tagline: "The essence of timeless roses",
    description: "A luxurious rose-based fragrance with velvety depth. Crafted for those who appreciate classic elegance with a modern twist.",
    price: 350,
    originalPrice: null,
    image: "/images/products/rosvere.webp",
    sizes: ["50ml", "100ml"],
    details: "Aamo Rosvere is an opulent tribute to the rose in all its forms. Opening with dewy Bulgarian rose and peony, the heart reveals a rich tapestry of oud rose and saffron. The base of velvet musk and patchouli adds depth and sophistication to this floral masterpiece.",
    howToUse: "Spray on pulse points — wrists, neck, and behind the ears. For a longer-lasting scent, apply to moisturized skin. Avoid rubbing wrists together to preserve the fragrance notes.",
    ingredients: "Alcohol Denat., Parfum (Fragrance), Aqua, Rosa Damascena Flower Oil, Paeonia Lactiflora Extract, Crocus Sativus Flower Extract, Oud Extract, Pogostemon Cablin Leaf Oil, Musk, Citronellol, Geraniol, Eugenol.",
    delivery: "Free standard shipping on orders over Rp 500,000. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  "gentle-cleanser": {
    id: "gentle-cleanser",
    name: "Aamo Cherrynity",
    tagline: "Sweet serenity, cherry bliss",
    description: "A playful and sweet fragrance with cherry blossom and soft musk. Perfect for those who embrace joy and youthful energy.",
    price: 350,
    originalPrice: 480,
    image: "/images/products/cherrynity.webp",
    sizes: ["50ml", "100ml"],
    details: "Aamo Cherrynity bursts open with juicy cherry and pink grapefruit, leading into a blossoming heart of cherry blossom, magnolia, and freesia. The soft base of white musk, blonde woods, and a whisper of vanilla creates a joyful, uplifting scent experience.",
    howToUse: "Spray on pulse points — wrists, neck, and behind the ears. For a longer-lasting scent, apply to moisturized skin. Avoid rubbing wrists together to preserve the fragrance notes.",
    ingredients: "Alcohol Denat., Parfum (Fragrance), Aqua, Prunus Avium Fruit Extract, Citrus Paradisi Peel Oil, Prunus Serrulata Flower Extract, Magnolia Grandiflora Flower Extract, Freesia Refracta Extract, Musk, Vanilla Planifolia Fruit Extract, Linalool, Benzyl Benzoate.",
    delivery: "Free standard shipping on orders over Rp 500,000. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  }
}

const benefits = [
  { icon: Leaf, label: "100% Natural" },
  { icon: Heart, label: "Cruelty-Free" },
  { icon: Recycle, label: "Eco-Friendly" },
  { icon: Award, label: "Expert Approved" }
]

type AccordionSection = "details" | "howToUse" | "ingredients" | "delivery"

export default function ProductPage() {
  const params = useParams()
  const productId = params.id as string
  const product = products[productId] || products["radiance-serum"]
  const { addItem } = useCart()

  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [quantity, setQuantity] = useState(1)
  const [openAccordion, setOpenAccordion] = useState<AccordionSection | null>("details")
  const [isAdded, setIsAdded] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [productId])

  const toggleAccordion = (section: AccordionSection) => {
    setOpenAccordion(openAccordion === section ? null : section)
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        image: product.image
      })
    }
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const accordionItems: { key: AccordionSection; title: string; content: string }[] = [
    { key: "details", title: "Details", content: product.details },
    { key: "howToUse", title: "How to Use", content: product.howToUse },
    { key: "ingredients", title: "Ingredients", content: product.ingredients },
    { key: "delivery", title: "Delivery & Returns", content: product.delivery }
  ]

  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Back Link */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground boty-transition mb-8"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Shop
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Product Image */}
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-card boty-shadow">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              {/* Header */}
              <div className="mb-8">
                <span className="text-sm tracking-[0.3em] uppercase text-primary mb-2 block">
                  Aamo Fragrance
                </span>
                <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-3">
                  {product.name}
                </h1>
                <p className="text-lg text-muted-foreground italic mb-4">
                  {product.tagline}
                </p>
                
                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">(128 reviews)</span>
                </div>

                <p className="text-foreground/80 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-8">
                <span className="text-3xl font-medium text-foreground">Rp. {product.price},000</span>
                {product.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    Rp. {product.originalPrice},000
                  </span>
                )}
              </div>

              {/* Size Selector */}
              <div className="mb-6">
                <label className="text-sm font-medium text-foreground mb-3 block">Size</label>
                <div className="flex gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-full text-sm boty-transition boty-shadow ${
                        selectedSize === size
                          ? "bg-primary text-primary-foreground"
                          : "bg-card text-foreground hover:bg-card/80"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mb-8">
                <label className="text-sm font-medium text-foreground mb-3 block">Quantity</label>
                <div className="inline-flex items-center gap-4 bg-card rounded-full px-2 py-2 boty-shadow">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground/60 hover:text-foreground boty-transition"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-medium text-foreground">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground/60 hover:text-foreground boty-transition"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Add to Cart Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm tracking-wide boty-transition boty-shadow ${
                    isAdded
                      ? "bg-primary/80 text-primary-foreground"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      Added to Cart
                    </>
                  ) : (
                    "Add to Cart"
                  )}
                </button>
                <button
                  type="button"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-transparent border border-foreground/20 text-foreground px-8 py-4 rounded-full text-sm tracking-wide boty-transition hover:bg-foreground/5"
                >
                  Buy Now
                </button>
              </div>

              {/* Benefits */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                {benefits.map((benefit) => (
                  <div
                    key={benefit.label}
                    className="flex flex-col items-center gap-2 p-4 boty-shadow bg-transparent shadow-none rounded-md"
                  >
                    <benefit.icon className="w-5 h-5 text-primary" />
                    <span className="text-xs text-muted-foreground text-center">{benefit.label}</span>
                  </div>
                ))}
              </div>

              {/* Accordion */}
              <div className="border-t border-border/50">
                {accordionItems.map((item) => (
                  <div key={item.key} className="border-b border-border/50">
                    <button
                      type="button"
                      onClick={() => toggleAccordion(item.key)}
                      className="w-full flex items-center justify-between py-5 text-left"
                    >
                      <span className="font-medium text-foreground">{item.title}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-muted-foreground boty-transition ${
                          openAccordion === item.key ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden boty-transition ${
                        openAccordion === item.key ? "max-h-96 pb-5" : "max-h-0"
                      }`}
                    >
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
