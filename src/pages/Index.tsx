import Header from "@/components/Header";
import CategoryCard from "@/components/CategoryCard";
import FeaturedCategories from "@/components/FeaturedCategories";
import LatestNews from "@/components/LatestNews";
import Footer from "@/components/Footer";
import SkinCareSection from "@/components/SkinCareSection";
import beautyAnalysis from "@/assets/beauty-analysis.svg";

const cakeImage = "https://cdn.builder.io/api/v1/image/assets%2F1bef12df81a247008521758d9f117acf%2F70ecbdc3a65e462babbfd5e693d2f7d3?format=webp&width=800&height=1200";
const lifeImage = "https://cdn.builder.io/api/v1/image/assets%2F1bef12df81a247008521758d9f117acf%2F629e42719d384d55b35201b88f444bcb?format=webp&width=800&height=1200";
const beautyHero = "https://cdn.builder.io/api/v1/image/assets%2F1bef12df81a247008521758d9f117acf%2Fc58b9dea65d1494480b7daa02162c2f4?format=webp&width=800&height=1200";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">

        {/* Category Cards */}
        <section className="container grid sm:grid-cols-2 gap-5 pb-6">
          <CategoryCard
            title="نيومارت كيك"
            description="أجود أنواع الكيك والحلويات الطازة"
            buttonText="تسوّق الآن"
            image={cakeImage}
            route="/cakes"
          />
          <CategoryCard
            title="جمال وعناية"
            description="منتجات العناية بالبشرة والمكياج"
            buttonText="تسوّق الآن"
            image={beautyHero}
            route="/beauty"
          />
        </section>

        <section className="container grid sm:grid-cols-1 gap-5 pb-6 justify-items-center">
          <div className="w-full sm:w-1/2">
            <CategoryCard
              title="حياة جديدة"
              description="منتجات الحياة الطبيعية والصحة"
              buttonText="تسوّق الآن"
              image={lifeImage}
              route="https://life.neomart.space"
              isExternal={true}
            />
          </div>
        </section>

        <FeaturedCategories />
        <SkinCareSection />
        <LatestNews />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
