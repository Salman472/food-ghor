import AboutUs from "@/components/home/About";
import Banner from "@/components/home/Banner";
import Categories from "@/components/home/Categories";
import Contact from "@/components/home/Contact";
import FAQ from "@/components/home/FAQ";
import PopularFoods from "@/components/home/PopularFood";
import Reviews from "@/components/home/Reviews";



export default function Home() {
  return (
    <div className="space-y-20">
      <section>
  <Banner/>
</section>
<section>
  <PopularFoods/>
</section>
<section>
  <Categories/>
</section>
<section>
  <AboutUs/>
</section>
<section>
  <Reviews/>
</section>
<section>
  <FAQ/>
</section>
<section>
  <Contact/>
</section>

      
    </div>
  );
}
