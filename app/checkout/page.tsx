"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronLeft, Lock, CreditCard, Truck, ShieldCheck, Check } from "lucide-react"
import { Header } from "@/components/boty/header"
import { Footer } from "@/components/boty/footer"
import { useCart } from "@/components/boty/cart-context"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, subtotal, clearCart } = useCart()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<"transfer" | "cod">("transfer")

  const shipping = 0
  const total = subtotal + shipping

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    province: "",
    postalCode: "",
    notes: ""
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate order processing
    setTimeout(() => {
      setIsSubmitting(false)
      setIsComplete(true)
      clearCart()
    }, 2000)
  }

  // Order complete state
  if (isComplete) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="pt-28 pb-20">
          <div className="max-w-lg mx-auto px-6 lg:px-8 text-center">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-primary" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
              Thank You!
            </h1>
            <p className="text-lg text-muted-foreground mb-2">
              Your order has been placed successfully.
            </p>
            <p className="text-sm text-muted-foreground mb-10">
              We&apos;ll send you an email confirmation with your order details shortly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-sm tracking-wide boty-transition hover:bg-primary/90 boty-shadow"
              >
                Back to Home
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 bg-transparent border border-foreground/20 text-foreground px-8 py-4 rounded-full text-sm tracking-wide boty-transition hover:bg-foreground/5"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  // Empty cart redirect
  if (items.length === 0 && !isComplete) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="pt-28 pb-20">
          <div className="max-w-lg mx-auto px-6 lg:px-8 text-center">
            <h1 className="font-serif text-4xl text-foreground mb-4">Your cart is empty</h1>
            <p className="text-muted-foreground mb-8">Add some items to your cart before checking out.</p>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-sm tracking-wide boty-transition hover:bg-primary/90 boty-shadow"
            >
              Browse Products
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <Header />

      <div className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Back Link */}
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground boty-transition mb-8"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Shop
          </Link>

          {/* Page Header */}
          <div className="mb-12">
            <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-2">Checkout</h1>
            <p className="text-muted-foreground">Complete your order details below</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
              {/* Left: Form (3 cols) */}
              <div className="lg:col-span-3 space-y-10">

                {/* Shipping Information */}
                <section>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Truck className="w-4 h-4 text-primary" />
                    </div>
                    <h2 className="font-serif text-2xl text-foreground">Shipping Information</h2>
                  </div>

                  <div className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="firstName" className="text-sm font-medium text-foreground mb-1.5 block">
                          First Name
                        </label>
                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          required
                          value={form.firstName}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 rounded-2xl bg-card border border-border/50 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 boty-transition text-sm"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="text-sm font-medium text-foreground mb-1.5 block">
                          Last Name
                        </label>
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          required
                          value={form.lastName}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 rounded-2xl bg-card border border-border/50 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 boty-transition text-sm"
                          placeholder="Doe"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="email" className="text-sm font-medium text-foreground mb-1.5 block">
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 rounded-2xl bg-card border border-border/50 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 boty-transition text-sm"
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="text-sm font-medium text-foreground mb-1.5 block">
                          Phone Number
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 rounded-2xl bg-card border border-border/50 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 boty-transition text-sm"
                          placeholder="+62 812 3456 7890"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="address" className="text-sm font-medium text-foreground mb-1.5 block">
                        Street Address
                      </label>
                      <input
                        id="address"
                        name="address"
                        type="text"
                        required
                        value={form.address}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 rounded-2xl bg-card border border-border/50 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 boty-transition text-sm"
                        placeholder="Jl. Sudirman No. 123"
                      />
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <label htmlFor="city" className="text-sm font-medium text-foreground mb-1.5 block">
                          City
                        </label>
                        <input
                          id="city"
                          name="city"
                          type="text"
                          required
                          value={form.city}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 rounded-2xl bg-card border border-border/50 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 boty-transition text-sm"
                          placeholder="Jakarta"
                        />
                      </div>
                      <div>
                        <label htmlFor="province" className="text-sm font-medium text-foreground mb-1.5 block">
                          Province
                        </label>
                        <select
                          id="province"
                          name="province"
                          required
                          value={form.province}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 rounded-2xl bg-card border border-border/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 boty-transition text-sm appearance-none"
                        >
                          <option value="">Select</option>
                          <option value="DKI Jakarta">DKI Jakarta</option>
                          <option value="Jawa Barat">Jawa Barat</option>
                          <option value="Jawa Tengah">Jawa Tengah</option>
                          <option value="Jawa Timur">Jawa Timur</option>
                          <option value="Banten">Banten</option>
                          <option value="Bali">Bali</option>
                          <option value="Sumatera Utara">Sumatera Utara</option>
                          <option value="Sulawesi Selatan">Sulawesi Selatan</option>
                          <option value="Kalimantan Timur">Kalimantan Timur</option>
                          <option value="DI Yogyakarta">DI Yogyakarta</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="postalCode" className="text-sm font-medium text-foreground mb-1.5 block">
                          Postal Code
                        </label>
                        <input
                          id="postalCode"
                          name="postalCode"
                          type="text"
                          required
                          value={form.postalCode}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 rounded-2xl bg-card border border-border/50 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 boty-transition text-sm"
                          placeholder="10110"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="notes" className="text-sm font-medium text-foreground mb-1.5 block">
                        Order Notes <span className="text-muted-foreground font-normal">(optional)</span>
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        rows={3}
                        value={form.notes}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 rounded-2xl bg-card border border-border/50 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 boty-transition text-sm resize-none"
                        placeholder="Special instructions for delivery..."
                      />
                    </div>
                  </div>
                </section>

                {/* Payment Method */}
                <section>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <CreditCard className="w-4 h-4 text-primary" />
                    </div>
                    <h2 className="font-serif text-2xl text-foreground">Payment Method</h2>
                  </div>

                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("transfer")}
                      className={`w-full flex items-center gap-4 p-5 rounded-2xl border boty-transition text-left ${
                        paymentMethod === "transfer"
                          ? "border-primary bg-primary/5"
                          : "border-border/50 bg-card hover:border-border"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center boty-transition ${
                        paymentMethod === "transfer" ? "border-primary" : "border-border"
                      }`}>
                        {paymentMethod === "transfer" && (
                          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground text-sm">Bank Transfer</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Transfer via BCA, Mandiri, BNI, or BRI</p>
                      </div>
                      <CreditCard className="w-5 h-5 text-muted-foreground" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod("cod")}
                      className={`w-full flex items-center gap-4 p-5 rounded-2xl border boty-transition text-left ${
                        paymentMethod === "cod"
                          ? "border-primary bg-primary/5"
                          : "border-border/50 bg-card hover:border-border"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center boty-transition ${
                        paymentMethod === "cod" ? "border-primary" : "border-border"
                      }`}>
                        {paymentMethod === "cod" && (
                          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground text-sm">Cash on Delivery (COD)</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Pay when your order arrives</p>
                      </div>
                      <Truck className="w-5 h-5 text-muted-foreground" />
                    </button>
                  </div>
                </section>

                {/* Trust Badges */}
                <div className="flex items-center gap-6 pt-4 border-t border-border/50">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Lock className="w-4 h-4" />
                    <span className="text-xs">Secure Checkout</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <ShieldCheck className="w-4 h-4" />
                    <span className="text-xs">Buyer Protection</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Truck className="w-4 h-4" />
                    <span className="text-xs">Free Shipping</span>
                  </div>
                </div>
              </div>

              {/* Right: Order Summary (2 cols) */}
              <div className="lg:col-span-2">
                <div className="lg:sticky lg:top-28">
                  <div className="bg-card rounded-3xl p-6 lg:p-8 boty-shadow">
                    <h2 className="font-serif text-2xl text-foreground mb-6">Order Summary</h2>

                    {/* Items */}
                    <div className="space-y-4 mb-6">
                      {items.map((item) => (
                        <div key={item.id} className="flex gap-4">
                          <div className="relative w-16 h-16 flex-shrink-0 rounded-xl overflow-hidden bg-muted">
                            <Image
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                            {/* Quantity badge */}
                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-[10px] flex items-center justify-center rounded-full">
                              {item.quantity}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-medium text-foreground truncate">{item.name}</h3>
                            <p className="text-xs text-muted-foreground">{item.description}</p>
                          </div>
                          <p className="text-sm font-medium text-foreground whitespace-nowrap">
                            Rp. {item.price * item.quantity},000
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Divider */}
                    <div className="border-t border-border/50 pt-4 space-y-3">
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Subtotal</span>
                        <span>Rp. {subtotal},000</span>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Shipping</span>
                        <span className="text-primary font-medium">Free</span>
                      </div>
                      <div className="flex justify-between text-lg font-medium text-foreground pt-3 border-t border-border/50">
                        <span>Total</span>
                        <span>Rp. {total},000</span>
                      </div>
                    </div>

                    {/* Place Order Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full mt-6 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm tracking-wide font-medium boty-transition boty-shadow ${
                        isSubmitting
                          ? "bg-primary/70 text-primary-foreground cursor-not-allowed"
                          : "bg-primary text-primary-foreground hover:bg-primary/90"
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Lock className="w-4 h-4" />
                          Place Order — Rp. {total},000
                        </>
                      )}
                    </button>

                    <p className="text-xs text-muted-foreground text-center mt-4">
                      By placing your order, you agree to our Terms of Service and Privacy Policy.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </main>
  )
}
