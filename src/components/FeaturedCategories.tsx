import { Leaf, Sparkles, Palette } from "lucide-react";

const categories = [
  { icon: Leaf, label: "حياة جديدة" },
  { icon: Sparkles, label: "عناية بالبشرة" },
  { icon: Palette, label: "مكياج" },
];

const FeaturedCategories = () => {
  return (
    <section className="container py-10">
      <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-sm mx-auto">
        {categories.map((cat) => (
          <button
            key={cat.label}
            className="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-2xl hover:bg-muted transition-colors group"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <cat.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            </div>
            <span className="text-xs sm:text-sm font-medium text-foreground">{cat.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default FeaturedCategories;
