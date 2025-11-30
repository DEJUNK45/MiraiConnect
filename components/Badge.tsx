import React from 'react';
import { ShieldCheck, CheckCircle } from 'lucide-react';

interface BadgeProps {
  level: 'Elite' | 'Verified' | 'Registered';
}

const Badge: React.FC<BadgeProps> = ({ level }) => {
  let color = "bg-gray-100 text-gray-600";
  let icon = null;

  if (level === "Elite") {
    color = "bg-blue-100 text-blue-700 border border-blue-200";
    icon = <ShieldCheck size={14} className="mr-1" />;
  } else if (level === "Verified") {
    color = "bg-green-100 text-green-700 border border-green-200";
    icon = <CheckCircle size={14} className="mr-1" />;
  }

  return (
    <span className={`flex items-center px-2 py-1 rounded-full text-xs font-semibold ${color}`}>
      {icon} {level === "Elite" ? "Trusted Partner" : "Terverifikasi"}
    </span>
  );
};

export default Badge;
