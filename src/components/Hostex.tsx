import Script from "next/script";
import type { DetailedHTMLProps, HTMLAttributes } from "react";

// Hostex embeds. Script URL + widget id live here only. next/script dedupes by `id`, so rendering several widgets on one page loads it once.
// Booking widget: when the latest code from the Hostex dashboard is available, add <hostex-booking-widget id={...}> here and render it on the room page.
export const HOSTEX_SCRIPT = "https://hostex.io/app/assets/js/hostex-widget.js?version=1795512234476";
export const HOSTEX_ID = "eyJob3N0X2lkIjoiMTA1Nzk4Iiwid2lkZ2V0X2hvc3QiOiJodHRwczovL3cuaG9zdGV4Ym9va2luZy5zaXRlIn0=";

type El<P = object> = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & P;
declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "hostex-search-widget": El<{ "result-url"?: string }>;
      "hostex-search-result-widget": El;
    }
  }
}

const HostexScript = () => <Script id="hostex-widget" src={HOSTEX_SCRIPT} type="module" crossOrigin="anonymous" strategy="lazyOnload" />;

export function SearchWidget() {
  return (
    <>
      <hostex-search-widget result-url="/search" id={HOSTEX_ID} />
      <HostexScript />
    </>
  );
}

// The one frame for the search box. z-10 keeps the widget's date/guest dropdowns above the content that follows.
export function SearchCard() {
  return (
    <div className="relative z-10 rounded-[2px] border border-hairline bg-sand p-4 shadow-[0_12px_40px_-24px_rgb(18_24_43/0.35)] md:p-6">
      <SearchWidget />
    </div>
  );
}

export function SearchResultWidget() {
  return (
    <>
      {/* min-h: results grow from nothing to ~900px once Hostex responds and shift everything below (desktop CLS 0.206 before, 0.023 after). Not measured on mobile with
          working results. Cost: a blank 560px gap above the fallback when the widget is blocked or returns nothing. */}
      <div className="min-h-[560px]">
        <hostex-search-result-widget id={HOSTEX_ID} />
      </div>
      <HostexScript />
    </>
  );
}
