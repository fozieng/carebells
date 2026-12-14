import Icon from "./Icon";

// The bar at the top of every CAREBELLS screen. Here it is a dummy: the buttons do nothing.
export default function TopBar() {
  const now = new Date();
  const date = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const time = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-brand/40 bg-bar px-4 py-3">
      <div className="flex items-center gap-6 text-brand">
        <p className="text-lg font-bold leading-tight">{date}<br />{time}</p>
        <p className="flex items-center gap-2">
          <Icon name="cloud" className="h-8 w-8" />
          <span className="leading-tight">
            <span className="block text-sm">Light snow</span>
            <span className="block text-xl font-bold">1°C</span>
          </span>
        </p>
      </div>

      <p className="flex flex-col items-center leading-none" aria-label="CAREBELLS">
        <span className="flex text-gold"><Icon name="heart" className="-mr-2 h-7 w-7" /><Icon name="heart" /></span>
        <span className="text-sm font-semibold tracking-widest">
          <span className="text-brand">CARE</span><span className="text-gold">BELLS</span>
        </span>
      </p>

      <div className="flex items-center gap-3">
        <button type="button" title="Dummy button" className="min-h-[60px] rounded-lg bg-logout px-5 text-xl font-bold text-white">Logout</button>
        <button type="button" title="Dummy button" aria-label="Settings" className="grid h-[60px] w-[60px] place-items-center rounded-full bg-brand text-white">
          <Icon name="gear" />
        </button>
      </div>
    </header>
  );
}
