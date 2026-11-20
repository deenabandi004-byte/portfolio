import { FONTS, MONO_LABEL } from "../../styles/tokens.js";
import craigslist from "../../assets/crosspost/platforms/craigslist.png";
import facebook from "../../assets/crosspost/platforms/facebook_marketplace.png";
import offerup from "../../assets/crosspost/platforms/offerup.png";
import nextdoor from "../../assets/crosspost/platforms/nextdoor.png";
import mercari from "../../assets/crosspost/platforms/mercari.png";
import ebay from "../../assets/crosspost/platforms/ebay.png";
import poshmark from "../../assets/crosspost/platforms/poshmark.png";
import depop from "../../assets/crosspost/platforms/depop.png";
import vinted from "../../assets/crosspost/platforms/vinted.png";
import reverb from "../../assets/crosspost/platforms/reverb.png";
import chairish from "../../assets/crosspost/platforms/chairish.png";

const CROSSPOST_MARKETPLACES = [
  { name: "Craigslist", src: craigslist },
  { name: "Facebook Marketplace", src: facebook },
  { name: "OfferUp", src: offerup },
  { name: "Nextdoor", src: nextdoor },
  { name: "Mercari", src: mercari },
  { name: "eBay", src: ebay },
  { name: "Poshmark", src: poshmark },
  { name: "Depop", src: depop },
  { name: "Vinted", src: vinted },
  { name: "Reverb", src: reverb },
  { name: "Chairish", src: chairish },
];

export default function MarketplaceRow() {
  return (
    <div>
      <h3 style={{ ...MONO_LABEL, margin: "0 0 12px" }}>Posts to</h3>
      <div className="marketplace-row" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {CROSSPOST_MARKETPLACES.map((m) => (
          <div key={m.name} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 12px 6px 6px", borderRadius: 6, background: "var(--surface)", border: "1px solid var(--line)" }}>
            <span style={{ width: 24, height: 24, borderRadius: "50%", background: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
              <img src={m.src} alt="" style={{ width: 24, height: 24, objectFit: "cover" }} />
            </span>
            <span style={{ fontFamily: FONTS.sans, fontSize: 12, color: "var(--ink-2)", whiteSpace: "nowrap" }}>{m.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
