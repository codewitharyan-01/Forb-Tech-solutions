import React from "react";
import Link from "next/link";
import { ServiceItem } from "@/content/services";
import { Globe, MapPin, Smartphone, ShieldCheck, Palette, ShoppingBag, Bot, ChevronRight, Check } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-4 h-4 text-[#0071e3]" />,
  MapPin: <MapPin className="w-4 h-4 text-[#5e5ce6]" />,
  Smartphone: <Smartphone className="w-4 h-4 text-[#0fa37c]" />,
  ShieldCheck: <ShieldCheck className="w-4 h-4 text-[#0071e3]" />,
  Palette: <Palette className="w-4 h-4 text-[#d97706]" />,
  ShoppingBag: <ShoppingBag className="w-4 h-4 text-[#e11d48]" />,
  Bot: <Bot className="w-4 h-4 text-[#5e5ce6]" />,
};

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const icon = iconMap[service.iconName] || <Globe className="w-4 h-4 text-[#0071e3]" />;

  return (
    <div className="glass-card-strong p-6 flex flex-col justify-between gap-5">
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-2 mb-5">
          <div className="w-10 h-10 rounded-[14px] glass-subwidget flex items-center justify-center shrink-0">
            {icon}
          </div>
          <span className="text-[0.72rem] font-bold px-3 py-1 rounded-full bg-white/80 border border-white/95 text-[#0d1220] tabular-nums whitespace-nowrap">
            From {service.startingPrice}
          </span>
        </div>

        <h3 className="text-[1.18rem] font-extrabold text-[#0d1220] tracking-[-0.03em] mb-2">
          {service.title}
        </h3>
        <p className="prose-justify text-[0.84rem] text-[#374157] leading-[1.58] mb-5">
          {service.shortDescription}
        </p>

        <div className="glass-well p-3.5 space-y-2">
          {service.deliverables.slice(0, 3).map((item, idx) => (
            <div key={idx} className="flex items-start gap-2 text-[0.78rem] text-[#0d1220] font-medium">
              <Check className="w-3.5 h-3.5 text-[#0fa37c] shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-[#0d1220]/8 flex items-center justify-between gap-2">
        <span className="text-[0.74rem] font-semibold text-[#606d85] tabular-nums">
          {service.deliveryTime}
        </span>
        <Link
          href={`/services/${service.slug}`}
          className="lg-tap group inline-flex items-center gap-0.5 text-[0.78rem] font-bold text-[#0071e3] hover:text-[#0058b3]"
        >
          <span>Learn more</span>
          <ChevronRight className="w-3.5 h-3.5 lg-arrow" />
        </Link>
      </div>
    </div>
  );
}
