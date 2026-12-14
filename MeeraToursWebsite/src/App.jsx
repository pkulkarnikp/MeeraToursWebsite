import { useState } from "react";

function Card({ children, className = "" }) {
  return (
    <div className={`bg-white border border-gray-100 rounded-xl shadow-sm ${className}`}>
      {children}
    </div>
  );
}

function Button({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`px-5 py-3 rounded-lg text-white font-semibold transition hover:opacity-90 ${className}`}
    >
      {children}
    </button>
  );
}

function Input(props) {
  return (
    <input
      {...props}
      className={`w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 ${props.className || ""}`}
    />
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold shadow">
        M
      </div>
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
    <span className="inline-block px-3 py-1 text-xs rounded-full bg-green-100 text-green-700 mr-2">
      {children}
    </span>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    pickup: "",
    drop: "",
    date: "",
    time: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value
    }));
  };

  const sendWhatsApp = () => {
    if (!form.name || !form.phone || !form.pickup || !form.drop) {
      alert("Please fill in your name, phone, pickup and drop locations.");
      return;
    }

    const message = `Cab Booking Request
Name: ${form.name}
Phone: ${form.phone}
Pickup: ${form.pickup}
Drop: ${form.drop}
Date: ${form.date}
Time: ${form.time}
Message: ${form.message}`;

    const url = `https://wa.me/919898762323?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-gray-800">
      <nav className="flex justify-between items-center px-5 md:px-8 py-4 shadow bg-white sticky top-0 z-50">
        <button onClick={() => setPage("home")} className="text-left">
          <Logo />
        </button>
        <div className="flex gap-3 md:gap-8 text-xs md:text-sm font-medium">
          {["services", "fleet", "reviews", "contact"].map((item) => (
            <button
              key={item}
              onClick={() => setPage(item)}
              className="capitalize hover:text-blue-600"
            >
              {item}
            </button>
          ))}
        </div>
      </nav>

      {page === "home" && (
        <>
          <section className="relative min-h-[65vh] md:h-[80vh] flex items-center justify-center text-white overflow-hidden">
            <img
              src="/Ertiga.jpg"
              alt="Meera Tours and Travels vehicle"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative text-center max-w-2xl px-5 py-12">
              <h1 className="text-4xl md:text-6xl font-bold">Meera Tours & Travels</h1>
              <p className="mt-4 text-lg md:text-xl">Reliable Cab Services</p>
              <div className="mt-6">
                <Badge>Local</Badge>
                <Badge>Airport</Badge>
                <Badge>Outstation</Badge>
              </div>
              <button
                onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
                className="mt-8 bg-green-600 hover:bg-green-700 px-7 py-3 rounded-lg font-semibold"
              >
                Book Your Ride
              </button>
            </div>
          </section>

          <section className="p-6 md:p-10">
            <SectionTitle title="Why Choose Us" subtitle="Travel with comfort and confidence" />
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
              {["24/7 Service", "Clean Cars", "Experienced Drivers", "Affordable Pricing"].map((item) => (
                <Card key={item} className="p-6 text-center hover:shadow-xl transition">
                  <p className="font-semibold">{item}</p>
                </Card>
              ))}
            </div>
          </section>

          <section id="booking" className="p-6 md:p-10 max-w-4xl mx-auto">
            <Card className="p-6 md:p-8 shadow-xl rounded-2xl">
              <h2 className="text-xl font-bold mb-6 text-center">Quick Booking</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <Input placeholder="Your Name *" name="name" value={form.name} onChange={handleChange} />
                <Input placeholder="Your Phone *" name="phone" type="tel" value={form.phone} onChange={handleChange} />
                <Input placeholder="Pickup Location *" name="pickup" value={form.pickup} onChange={handleChange} />
                <Input placeholder="Drop Location *" name="drop" value={form.drop} onChange={handleChange} />
                <Input type="date" name="date" value={form.date} onChange={handleChange} />
                <Input type="time" name="time" value={form.time} onChange={handleChange} />
              </div>
              <textarea
                placeholder="Additional Message"
                name="message"
                value={form.message}
                onChange={handleChange}
                className="mt-4 w-full border border-gray-300 rounded-lg p-3"
                rows="4"
              />
              <Button onClick={sendWhatsApp} className="mt-4 w-full bg-green-600 hover:bg-green-700">
                Send Booking Request on WhatsApp
              </Button>
            </Card>
          </section>
        </>
      )}

      {page === "services" && (
        <section className="p-6 md:p-10 min-h-[60vh]">
          <SectionTitle title="Our Services" subtitle="Comfortable and reliable travel solutions" />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Local Rides", desc: "City travel" },
              { name: "Airport Transfers", desc: "Pickup and drop" },
              { name: "Outstation Trips", desc: "Long-distance travel" }
            ].map((service) => (
              <Card key={service.name} className="p-6 hover:shadow-xl">
                <h3 className="font-bold text-lg">{service.name}</h3>
                <p className="text-sm mt-2 text-gray-500">{service.desc}</p>
              </Card>
            ))}
          </div>
        </section>
      )}

      {page === "fleet" && (
        <section className="p-6 md:p-10 min-h-[60vh]">
          <SectionTitle title="Our Fleet" subtitle="Choose a vehicle for your journey" />
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Ertiga", capacity: "6+1 Seater" },
              { name: "Swift Dzire", capacity: "4 Seater" },
              { name: "Innova Crysta", capacity: "7 Seater" },
              { name: "Tempo Traveller", capacity: "12+ Seater" }
            ].map((car) => (
              <Card key={car.name} className="p-6 text-center hover:shadow-xl">
                <h3 className="font-bold">{car.name}</h3>
                <p className="text-sm text-gray-500 mt-2">{car.capacity}</p>
              </Card>
            ))}
          </div>
        </section>
      )}

      {page === "reviews" && (
        <section className="p-6 md:p-10 min-h-[60vh]">
          <SectionTitle title="Customer Reviews" subtitle="What our customers say" />
          <div className="grid md:grid-cols-3 gap-6">
            {["Excellent service!", "Driver was very polite.", "Comfortable journey."].map((review) => (
              <Card key={review} className="p-6 hover:shadow-xl">
                <p>⭐⭐⭐⭐⭐</p>
                <p className="mt-2">{review}</p>
              </Card>
            ))}
          </div>
        </section>
      )}

      {page === "contact" && (
        <section className="p-6 md:p-10 text-center min-h-[60vh]">
          <SectionTitle title="Contact Us" subtitle="Get in touch with Meera Tours & Travels" />
          <p className="mt-4">Phone: +91 98987 62323</p>
          <a
            href="https://wa.me/919898762323"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 bg-green-600 text-white px-7 py-3 rounded-lg"
          >
            Contact us on WhatsApp
          </a>
        </section>
      )}

      <footer className="text-center p-6 bg-black text-white mt-10">
        <p>© {new Date().getFullYear()} Meera Tours & Travels</p>
        <p className="text-sm text-gray-400 mt-2">Reliable cab services</p>
      </footer>
    </div>
  );
}
