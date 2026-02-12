
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-lg hover:border-emerald-green/50 transition-colors duration-300",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
