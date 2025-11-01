export class Stock {
  public id?: number;
  public favorite: boolean = false;

  constructor(
    public name: string,
    public code: string,
    public price: number,
    public previousPrice: number,
    public exchange: string
  ) {}

  isPositiveChange(): boolean {
    return this.price >= this.previousPrice;
  }

  static fromJson(json: any): Stock {
    const stock = new Stock(
      json.name,
      json.code,
      Number(json.price),
      Number(json.previousPrice),
      json.exchange
    );
    
    // Gán id và favorite sau khi tạo object
    if (json.id) {
      stock.id = Number(json.id);
    }
    
    if (json.favorite !== undefined) {
      stock.favorite = Boolean(json.favorite);
    }
    
    return stock;
  }

  // Method để convert sang JSON khi POST (không gửi id)
  toCreateJson(): any {
    return {
      name: this.name,
      code: this.code,
      price: this.price,
      previousPrice: this.previousPrice,
      exchange: this.exchange,
      favorite: this.favorite
      // Không gửi id để json-server tự tạo
    };
  }

  // Method để convert sang JSON khi PUT (có id)
  toUpdateJson(): any {
    return {
      id: this.id,
      name: this.name,
      code: this.code,
      price: this.price,
      previousPrice: this.previousPrice,
      exchange: this.exchange,
      favorite: this.favorite
    };
  }
}