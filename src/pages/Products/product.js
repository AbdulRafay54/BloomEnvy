
class Product {
  constructor(
    id,
    name,
    category,
    images,
    description,
    price,
    location,
    delivery,
    daysToDeliver,
    reviews
  ) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.images = images;
    this.description = description;
    this.price = price;
    this.location = location;
    this.delivery = delivery;
    this.daysToDeliver = daysToDeliver;
    this.reviews = reviews;
  }

  // Product description ke pehle 15 words return karega
  getShortDescription() {
    return this.description.split(" ").slice(0, 15).join(" ");
  }
}

export default Product;
