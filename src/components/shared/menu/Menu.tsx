import MenuItem from "./MenuItem";

const Menu = () => {
  const bestSeller = [
    {
      id: crypto.randomUUID(),
      name: "Pizza",
      description: "this is a pizza",
      basePrice: 12,
      image: "/assets/images/pizza.png",
    },
    {
      id: crypto.randomUUID(),
      name: "Pizza",
      description: "this is a pizza",
      basePrice: 12,
      image: "/assets/images/pizza.png",
    },
    {
      id: crypto.randomUUID(),
      name: "Pizza",
      description: "this is a pizza",
      basePrice: 12,
      image: "/assets/images/pizza.png",
    },
    {
      id: crypto.randomUUID(),
      name: "Pizza",
      description: "this is a pizza",
      basePrice: 12,
      image: "/assets/images/pizza.png",
    },
  ];

  return (
    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {bestSeller.map((item) => (
        <MenuItem key={item.id} item={item} />
      ))}
    </ul>
  );
};

export default Menu;
