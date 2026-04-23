import Image from "next/image";
import { Category } from "@/types";

interface Props {
  category: Category;
  size?: "sm" | "md" | "lg";
  mode?: "auto" | "emoji" | "image";
  className?: string;
}

const sizeMap = {
  sm: "w-7 h-7 text-sm",
  md: "w-12 h-12 text-base",
  lg: "w-20 h-20 text-2xl",
};

const imagePaddingMap = {
  sm: "p-1",
  md: "p-1.5",
  lg: "p-2.5",
};

export default function CategoryMark({
  category,
  size = "md",
  mode = "auto",
  className = "",
}: Props) {
  const useImage =
    mode === "image" ||
    (mode === "auto" && (category.id === "mrezi" || category.id === "semenska-roba"));

  if (useImage) {
    return (
      <div
        className={`${sizeMap[size]} ${imagePaddingMap[size]} rounded-2xl overflow-hidden bg-white border border-white/50 shadow-sm ${className}`}
      >
        <div className="relative w-full h-full rounded-xl overflow-hidden">
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-contain"
            sizes="80px"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${sizeMap[size]} rounded-2xl bg-gray-50 flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <span>{category.icon}</span>
    </div>
  );
}
