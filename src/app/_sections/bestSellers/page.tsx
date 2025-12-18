import Menu from "@/components/shared/menu/Menu";
import Titles from "@/components/shared/titles/Titles";
const BestSellers = () => {
  return (
    <section className="container">
      <div className="text-center mb-4">
        <Titles subTitle="checkout" title="Our Best Sellers" />
        <Menu />
      </div>
    </section>
  );
};

export default BestSellers;
