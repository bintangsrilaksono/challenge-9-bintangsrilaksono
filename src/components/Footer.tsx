// src/components/Footer.tsx
export default function Footer() {
  return (
    <footer className="mt-12 h-[120px] bg-black border-t border-[#252B37]">
      <div className="mx-auto max-w-[1440px] h-full px-[44px] flex items-center justify-between text-white/80">
        <div className="flex items-center gap-2">
          <span className="inline-block h-4 w-5 rounded-[3px] bg-white/90" />
          <span className="text-white font-semibold">Movie</span>
        </div>
        <div>Copyright ©{new Date().getFullYear()} Movie Explorer</div>
      </div>
    </footer>
  );
}
