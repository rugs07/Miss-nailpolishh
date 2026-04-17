import { motion } from "framer-motion";
import { ArrowRight, Camera, Heart, MapPin, Phone, Sparkles } from "lucide-react";
import BookingCalendar from "./components/BookingCalendar";
import Layout from "./components/Layout";

const heroImages = [
  {
    title: "Rose Gold Bridal Set",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Minimal Nude Finish",
    image:
      "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Workshop Glimpses",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Happy Client Moments",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
  },
];

const portfolioItems = [
  {
    title: "French Chrome Set",
    category: "Nail Art",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Bridal Rose Gold Art",
    category: "Bridal",
    image:
      "https://images.unsplash.com/photo-1503236823255-94609f598e71?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Workshop: Beginner Techniques",
    category: "Workshop",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Happy Client Transformation",
    category: "Client",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "3D Floral Nails",
    category: "Nail Art",
    image:
      "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Minimal Nude Luxe",
    category: "Editorial",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80",
  },
];

const heroBackgroundImage =
  "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1800&q=80";

export default function App() {
  return (
    <Layout>
      <section
        id="home"
        className="relative mb-16 grid min-h-[calc(100vh-9rem)] items-center gap-8 overflow-hidden rounded-[2rem] p-6 md:min-h-[calc(100vh-10rem)] md:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:p-10"
      >
        <img
          src={heroBackgroundImage}
          alt="Elegant nail styling backdrop"
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDFB]/95 via-[#FDF2F2]/82 to-[#FDF2F2]/65" />
        <div className="absolute inset-0 bg-white/20 md:bg-white/10" />

        <div className="relative z-10">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-rose-700">
            <Sparkles className="h-3.5 w-3.5" />
            Premium Nail Studio
          </p>

          <h1 className="max-w-xl font-serif text-3xl leading-tight text-rose-900 sm:text-4xl md:text-5xl">
            Elevate your nails with soft luxury and signature art.
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-rose-700 md:text-base">
            Curated nail styling, workshop sessions, and polished client experiences for women
            who love elegant details.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#booking"
              className="inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-rose-300 to-rose-400 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
            >
              Book My Slot
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#portfolio"
              className="rounded-3xl border border-rose-200 bg-white/70 px-6 py-3 text-sm font-semibold text-rose-700 shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
            >
              View Portfolio
            </a>
          </div>

          <div className="mt-6 grid max-w-md grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl bg-white/65 px-4 py-3">
              <p className="font-semibold text-rose-800">250+ Sets</p>
              <p className="text-xs text-rose-600">Curated premium nail art</p>
            </div>
            <div className="rounded-2xl bg-white/65 px-4 py-3">
              <p className="font-semibold text-rose-800">4.9/5 Love</p>
              <p className="text-xs text-rose-600">From happy returning clients</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 pb-16 md:pb-20">
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {heroImages.map((card) => (
              <div
                key={card.title}
                className="overflow-hidden rounded-3xl bg-white/80 p-2 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-28 w-full rounded-2xl object-cover md:h-36"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.3 }}
            className="absolute -bottom-2 left-2 right-2 rounded-3xl border border-white/20 bg-white/70 p-4 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.04)] md:-bottom-4 md:left-4 md:right-4 md:p-5"
          >
            <p className="mb-3 text-sm font-semibold text-rose-800">Portfolio Highlights</p>
            <div className="grid grid-cols-2 gap-2 text-xs text-rose-600">
              <span className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-2 py-1">
                <Camera className="h-3 w-3" /> Client Work
              </span>
              <span className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-2 py-1">
                <Sparkles className="h-3 w-3" /> Workshops
              </span>
              <span className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-2 py-1">
                <Heart className="h-3 w-3" /> Happy Clients
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="portfolio" className="mb-16">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="font-serif text-3xl text-rose-900">Curated Portfolio</h2>
            <p className="mt-2 text-sm text-rose-600">
              A clean feed-inspired grid designed for quick browsing.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item) => (
            <article
              key={item.title}
              className="group rounded-3xl bg-[#FDF2F2] p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-64 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent p-3">
                  <p className="text-xs uppercase tracking-wide text-white/80">{item.category}</p>
                  <p className="text-sm font-medium text-white">{item.title}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <BookingCalendar />

      <footer
        id="contact"
        className="mt-16 grid gap-6 rounded-[2rem] border border-rose-100 bg-[#FDF2F2] p-6 md:grid-cols-3 md:p-8"
      >
        <div>
          <p className="mb-2 font-serif text-2xl text-rose-900">Miss Nailpolish</p>
          <p className="text-sm leading-relaxed text-rose-700">
            Premium appointment-only nail artistry, crafted for modern feminine elegance.
          </p>
        </div>
        <div className="space-y-3 text-sm text-rose-700">
          <p className="inline-flex items-center gap-2 font-semibold text-rose-800">
            <MapPin className="h-4 w-4 text-rose-500" />
            Location
          </p>
          <p>Studio 12, Rose Avenue, Pune</p>
          <p>Mon - Sat: 10:00 AM - 6:00 PM</p>
        </div>
        <div className="space-y-3 text-sm text-rose-700">
          <p className="inline-flex items-center gap-2 font-semibold text-rose-800">
            <Phone className="h-4 w-4 text-rose-500" />
            Contact
          </p>
          <p>+91 98765 43210</p>
          <p>@missnailpolish</p>
          <p>bookings@missnailpolish.com</p>
        </div>
      </footer>
    </Layout>
  );
}
