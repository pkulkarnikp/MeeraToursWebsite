"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold shadow">M</div>
      <div>
        <p className="font-bold tracking-wide">Meera Tours</p>
        <p className="text-xs text-gray-500">& Travels</p>
      </div>
    </div>
  );
}

function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-10">
      <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
      {subtitle && <p className="text-gray-500 mt-2">{subtitle}</p>}
    </div>
  );
}

function Badge({ children }) {
  return (
    <span className="inline-block px-3 py-1 text-xs rounded-full bg-green-100 text-green-700 mr-2">{children}</span>
  );
}

export default function CabTravelWebsite() {
  const [page, setPage] = useState("home");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    pickup: "",
    drop: "",
    date: "",
    time: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendWhatsApp = () => {
    const message = `Cab Booking Request\nName: ${form.name}\nPhone: ${form.phone}\nPickup: ${form.pickup}\nDrop: ${form.drop}\nDate: ${form.date}\nTime: ${form.time}\nMessage: ${form.message}`;
    const url = `https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 shadow bg-white sticky top-0 z-50">
        <div onClick={() => setPage("home")} className="cursor-pointer">
          <Logo />
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <button onClick={() => setPage("services")} className="hover:text-blue-600">Services</button>
          <button onClick={() => setPage("fleet")} className="hover:text-blue-600">Fleet</button>
          <button onClick={() => setPage("reviews")} className="hover:text-blue-600">Reviews</button>
          <button onClick={() => setPage("contact")} className="hover:text-blue-600">Contact</button>
        </div>
      </nav>

      {/* HOME */}
      {page === "home" && (
        <>
          <section className="relative h-[80vh] flex items-center justify-center text-white">
            <img src="/Ertiga.jpg" className="absolute w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative text-center max-w-2xl">
              <h1 className="text-5xl font-bold">Meera Tours & Travels</h1>
              <p className="mt-4 text-lg">Reliable Cab Services in Pune</p>
              <div className="mt-4">
                <Badge>Local</Badge>
                <Badge>Airport</Badge>
                <Badge>Outstation</Badge>
              </div>
            </div>
          </section>

          <section className="p-10">
            <SectionTitle title="Why Choose Us" subtitle="Trusted by 100+ happy customers" />
            <div className="grid md:grid-cols-4 gap-6">
              {["24/7 Service", "Clean Cars", "Verified Drivers", "Affordable Pricing"].map((item) => (
                <Card key={item} className="p-6 text-center hover:shadow-xl transition">
                  <p className="font-semibold">{item}</p>
                </Card>
              ))}
            </div>
          </section>

          <section className="p-10 max-w-4xl mx-auto">
            <Card className="p-6 shadow-xl rounded-2xl">
              <h2 className="text-xl font-bold mb-4 text-center">Quick Booking</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <Input placeholder="Name" name="name" onChange={handleChange} />
                <Input placeholder="Phone" name="phone" onChange={handleChange} />
                <Input placeholder="Pickup" name="pickup" onChange={handleChange} />
                <Input placeholder="Drop" name="drop" onChange={handleChange} />
                <Input type="date" name="date" onChange={handleChange} />
                <Input type="time" name="time" onChange={handleChange} />
              </div>
              <textarea
                placeholder="Message"
                name="message"
                onChange={handleChange}
                className="mt-4 w-full border rounded-md p-2"
              />
              <Button onClick={sendWhatsApp} className="mt-4 w-full bg-green-600">
                Send Booking Request
              </Button>
            </Card>
          </section>
        </>
      )}

      {/* SERVICES */}
      {page === "services" && (
        <section className="p-10">
          <SectionTitle title="Our Services" subtitle="Comfortable and reliable travel solutions" />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Local Rides", desc: "City travel anytime" },
              { name: "Airport Transfers", desc: "On-time pickup/drop" },
              { name: "Outstation Trips", desc: "Long distance travel" },
            ].map((s) => (
              <Card key={s.name} className="p-6 hover:shadow-xl">
                <h3 className="font-bold text-lg">{s.name}</h3>
                <p className="text-sm mt-2 text-gray-500">{s.desc}</p>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* FLEET */}
      {page === "fleet" && (
        <section className="p-10">
          <SectionTitle title="Our Fleet" subtitle="Comfortable and well-maintained cars" />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Ertiga", cap: "6+1 Seater" },
              { name: "Swift Dzire", cap: "4 Seater" },
              { name: "Innova Crysta", cap: "7 Seater" },
              { name: "Tempo Traveller", cap: "12+ Seater" },
            ].map((car) => (
              <Card key={car.name} className="p-6 text-center hover:shadow-xl">
                <h3 className="font-bold">{car.name}</h3>
                <p className="text-sm text-gray-500 mt-2">{car.cap}</p>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* REVIEWS */}
      {page === "reviews" && (
        <section className="p-10">
          <SectionTitle title="Customer Reviews" subtitle="What our customers say" />
          <div className="grid md:grid-cols-3 gap-6">
            {["Excellent service!", "Driver was very polite.", "Best cab in Pune."].map((r, i) => (
              <Card key={i} className="p-6 hover:shadow-xl">
                <p>⭐⭐⭐⭐⭐</p>
                <p className="mt-2">{r}</p>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* CONTACT */}
      {page === "contact" && (
        <section className="p-10 text-center">
          <SectionTitle title="Contact Us" subtitle="Get in touch with us" />
          <p className="mt-2">Phone: +91 XXXXX XXXXX</p>
          <p>Email: contact@meeratours.com</p>
          <div className="flex justify-center gap-6 mt-6 text-blue-600">
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">WhatsApp</a>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="text-center p-6 bg-black text-white mt-10">
        © {new Date().getFullYear()} Meera Tours & Travels
      </footer>
    </div>
  );
}
