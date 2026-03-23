import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAFAF9] text-[#453023] font-sans selection:bg-[#E7D6C4] overflow-x-hidden">
      
      {/* 🌿 Header */}
      <header className="w-full bg-white/95 backdrop-blur-md border-b border-[#E7D6C4] sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="text-3xl font-serif font-extrabold text-[#5B3E2B] tracking-widest">
            LOBBY
          </h1>
          <nav className="hidden md:flex space-x-8 text-sm font-bold text-[#8C6D54] tracking-wide uppercase">
            <a href="#menu" className="hover:text-[#5B3E2B] transition-colors">Μενού</a>
            <a href="#about" className="hover:text-[#5B3E2B] transition-colors">Το Εστιατόριο</a>
            <a href="#reservations" className="hover:text-[#5B3E2B] transition-colors">Κρατήσεις</a>
          </nav>
        </div>
      </header>

      {/* 🍽️ Hero Section (Rich Warm Brown) */}
      <section className="relative bg-[#3A2415] text-[#FDFBF7] py-32 px-6 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Subtle Background Pattern/Glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
           <div className="absolute -top-20 -right-20 w-[40rem] h-[40rem] bg-[#543621] rounded-full blur-3xl"></div>
           <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-[#2C1A0E] rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto mt-10">
          <span className="px-6 py-2 rounded-full border border-[#8C6D54] text-[#E7D6C4] text-sm font-bold tracking-[0.2em] mb-8 inline-block uppercase bg-[#5B3E2B]/50 backdrop-blur-sm">
            Αυθεντικη Ελληνικη Κουζινα
          </span>
          <h2 className="text-6xl md:text-8xl font-serif font-bold mb-6 leading-tight drop-shadow-lg text-white">
            Γεύση από <br />
            <span className="italic text-[#D4B595] font-light">Ελλάδα</span>
          </h2>
          <p className="text-lg md:text-xl text-[#E7D6C4] mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
            Καλώς ήρθατε στο Lobby. Παραδοσιακές συνταγές, φρέσκα τοπικά υλικά και ζεστή φιλοξενία σε έναν σύγχρονο, κομψό χώρο.
          </p>
          <a href="#reservations" className="inline-block bg-white text-[#3A2415] px-10 py-4 rounded-none border-2 border-white font-bold text-lg hover:bg-transparent hover:text-white transition-all duration-300 uppercase tracking-wider">
            Κρατηση Τραπεζιου
          </a>
        </div>
      </section>

      {/* 📜 Menu Highlights Section */}
      <section id="menu" className="py-24 px-6 bg-white relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#3A2415] mb-4">Επιλογές Μενού</h3>
            <div className="w-24 h-1 bg-[#8C6D54] mx-auto mb-6"></div>
            <p className="text-[#6B4F3A] text-lg max-w-2xl mx-auto">Ανακαλύψτε τα πιο αγαπημένα μας πιάτα, φτιαγμένα με μεράκι και αγνά υλικά του τόπου μας.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Menu Item 1 */}
            <div className="flex flex-col border-b border-[#E7D6C4] pb-6 group">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-2xl font-bold text-[#3A2415] group-hover:text-[#8C6D54] transition-colors">Παραδοσιακός Μουσακάς</h4>
                <span className="text-xl font-bold text-[#8C6D54]">12€</span>
              </div>
              <p className="text-[#6B4F3A] leading-relaxed">Σιγομαγειρεμένος κιμάς, ψητές μελιτζάνες και πατάτες, καλυμμένα με πλούσια, βελούδινη μπεσαμέλ.</p>
            </div>

            {/* Menu Item 2 */}
            <div className="flex flex-col border-b border-[#E7D6C4] pb-6 group">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-2xl font-bold text-[#3A2415] group-hover:text-[#8C6D54] transition-colors">Κοντοσούβλι Χοιρινό</h4>
                <span className="text-xl font-bold text-[#8C6D54]">14€</span>
              </div>
              <p className="text-[#6B4F3A] leading-relaxed">Μαριναρισμένο σε ελληνικά βότανα και μουστάρδα, σιγοψημένο στη σούβλα. Σερβίρεται με πίτες και τζατζίκι.</p>
            </div>

            {/* Menu Item 3 */}
            <div className="flex flex-col border-b border-[#E7D6C4] pb-6 group">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-2xl font-bold text-[#3A2415] group-hover:text-[#8C6D54] transition-colors">Λαβράκι Σχάρας</h4>
                <span className="text-xl font-bold text-[#8C6D54]">18€</span>
              </div>
              <p className="text-[#6B4F3A] leading-relaxed">Φρέσκο λαβράκι ψημένο στη σχάρα με λαδολέμονο και άγρια χόρτα εποχής.</p>
            </div>

            {/* Menu Item 4 */}
            <div className="flex flex-col border-b border-[#E7D6C4] pb-6 group">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-2xl font-bold text-[#3A2415] group-hover:text-[#8C6D54] transition-colors">Δροσερή Χωριάτικη</h4>
                <span className="text-xl font-bold text-[#8C6D54]">8€</span>
              </div>
              <p className="text-[#6B4F3A] leading-relaxed">Κατακόκκινες ντομάτες, αγγούρι, πιπεριές, κρεμμύδι, ελιές Καλαμών και αυθεντική φέτα με έξτρα παρθένο ελαιόλαδο.</p>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <button className="text-[#3A2415] font-bold uppercase tracking-widest border-b-2 border-[#3A2415] pb-1 hover:text-[#8C6D54] hover:border-[#8C6D54] transition-all">
              Δειτε ολο το μενου
            </button>
          </div>
        </div>
      </section>

      {/* 🛎️ Reservation System */}
      <section id="reservations" className="py-24 px-6 bg-[#F8F5F2] relative border-t border-[#E7D6C4]">
        <div className="max-w-4xl mx-auto bg-white p-10 md:p-16 rounded-sm shadow-xl border-t-4 border-[#5B3E2B]">
          <div className="text-center mb-10">
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-[#3A2415] mb-2">Κάντε Κράτηση</h3>
            <p className="text-[#6B4F3A]">Εξασφαλίστε το τραπέζι σας στο Lobby.</p>
          </div>

          <form action="ΠΑΣΤΕ_ΤΟ_LINK_ΑΠΟ_ΤΟ_FORMSPREE_ΕΔΩ" method="POST" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-[#5B3E2B] uppercase tracking-wide">Ονοματεπώνυμο</label>
                <input type="text" name="Ονομα" className="w-full p-4 bg-[#F8F5F2] border border-[#E7D6C4] focus:ring-2 focus:ring-[#8C6D54] focus:border-[#8C6D54] outline-none transition-all rounded-none" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-[#5B3E2B] uppercase tracking-wide">Τηλέφωνο</label>
                <input type="tel" name="Τηλεφωνο" className="w-full p-4 bg-[#F8F5F2] border border-[#E7D6C4] focus:ring-2 focus:ring-[#8C6D54] focus:border-[#8C6D54] outline-none transition-all rounded-none" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-[#5B3E2B] uppercase tracking-wide">Άτομα</label>
                <select name="Ατομα" className="w-full p-4 bg-[#F8F5F2] border border-[#E7D6C4] focus:ring-2 focus:ring-[#8C6D54] focus:border-[#8C6D54] outline-none transition-all rounded-none text-[#5B3E2B]">
                  <option>2 Άτομα</option>
                  <option>3 Άτομα</option>
                  <option>4 Άτομα</option>
                  <option>5 Άτομα</option>
                  <option>6+ Άτομα</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-[#5B3E2B] uppercase tracking-wide">Ημερομηνία</label>
                <input type="date" name="Ημερομηνια" className="w-full p-4 bg-[#F8F5F2] border border-[#E7D6C4] focus:ring-2 focus:ring-[#8C6D54] focus:border-[#8C6D54] outline-none transition-all rounded-none text-[#5B3E2B]" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-[#5B3E2B] uppercase tracking-wide">Ώρα</label>
                <input type="time" name="Ωρα" className="w-full p-4 bg-[#F8F5F2] border border-[#E7D6C4] focus:ring-2 focus:ring-[#8C6D54] focus:border-[#8C6D54] outline-none transition-all rounded-none text-[#5B3E2B]" required />
              </div>
            </div>

            <button type="submit" className="w-full mt-6 bg-[#3A2415] text-white font-bold text-lg py-5 hover:bg-[#5B3E2B] transition-colors duration-300 uppercase tracking-widest rounded-none">
              Αιτημα Κρατησης
            </button>
          </form>
        </div>
      </section>

      {/* 📍 Footer (Dark Brown) */}
      <footer id="contact" className="bg-[#2A180E] text-[#D4B595] py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
          
          <div>
            <h2 className="text-3xl font-serif font-bold text-white mb-4 tracking-widest">LOBBY</h2>
            <p className="text-[#A48265] font-medium leading-relaxed">
              Η αυθεντική ελληνική γαστρονομία, σερβιρισμένη με αγάπη. Σας περιμένουμε να δοκιμάσετε τις γεύσεις μας.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-white mb-4 uppercase tracking-widest border-b border-[#5B3E2B] pb-2 inline-block">Επικοινωνια</h3>
            <p className="flex justify-center md:justify-start items-center gap-3">
              <span>📍</span> Κανάρη 7, Διαβατά
            </p>
            <p className="flex justify-center md:justify-start items-center gap-3">
              <span>📞</span> 2310 784515
            </p>
            <p className="flex justify-center md:justify-start items-center gap-3">
              <span>✉️</span> info@lobbyrestaurant.gr
            </p>
          </div>
          
          <div className="space-y-3">
            <h3 className="font-bold text-white mb-4 uppercase tracking-widest border-b border-[#5B3E2B] pb-2 inline-block">Ωραριο</h3>
            <p className="flex justify-between max-w-xs mx-auto md:mx-0"><span>Καθημερινά:</span> <span>08:00 - 00:00</span></p>
          </div>

        </div>
        
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#3A2415] text-center text-sm text-[#8C6D54] tracking-wider">
          © {new Date().getFullYear()} LOBBY RESTAURANT. Με την επιφύλαξη παντός δικαιώματος.
        </div>
      </footer>
    </main>
  );
}