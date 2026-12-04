export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-[#EFEFEA] py-12">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row justify-between gap-8">
        <div className="space-y-2 max-w-sm">
          <div className="font-display text-lg font-semibold text-[#7D5832]">
            PT. Bahagia Sentosa
          </div>
          <p className="text-xs text-[#52524E] leading-relaxed">
            418 NW Alder Street, Portland, OR 97209 <span aria-hidden="true">·</span> Tue–Sun,
            07:00–17:00 (or until sold out)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#52524E]">
          <a href="#loaves" className="hover:text-[#161614] transition-colors">
            Daily Loaves
          </a>
          <a href="#schedule" className="hover:text-[#161614] transition-colors">
            Bake Schedule
          </a>
          <a href="#craft" className="hover:text-[#161614] transition-colors">
            Our Craft
          </a>
          <a href="#wholesale" className="hover:text-[#161614] transition-colors">
            Wholesale
          </a>
        </div>

        <div className="text-xs text-[#52524E]">
          &copy; {new Date().getFullYear()} PT. Bahagia Sentosa. All grain milled locally.
        </div>
      </div>
    </footer>
  );
}
