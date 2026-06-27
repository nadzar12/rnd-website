import Link from "next/link";
import { ReactNode } from "react";

type FeatureCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
};

export default function FeatureCard({
  icon,
  title,
  description,
  href,
}: FeatureCardProps) {
  return (
    <Link href={href}>
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer h-full">

        <div className="text-blue-600 mb-6">
          {icon}
        </div>

        <h2 className="text-3xl font-bold text-slate-900">
          {title}
        </h2>

        <p className="mt-4 text-slate-600 leading-8">
          {description}
        </p>

      </div>
    </Link>
  );
}