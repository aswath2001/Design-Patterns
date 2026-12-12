interface Builder {
    setPartA(): void;
    setPartB(): void;
    setPartC(): void;
}

class Product {
    private parts: string[] = [];

    public add(part: string) {
        this.parts.push(part);
    }

    public listParts(): void {
        console.log(`Product Parts: ${this.parts.join(', ')}\n`);
    }
};

class ConcreteBuilder implements Builder {
    private product!: Product;

    constructor() {
        this.reset();
    }

    public reset(): void {
        this.product = new Product();
    }

    public setPartA(): void {
        this.product.add("PartA");
    }

    public setPartB(): void {
        this.product.add("PartB");
    }

    public setPartC(): void {
        this.product.add("PartC");
    }

    public getProduct(): Product {
        const result = this.product;
        this.reset();
        return result;
    }
}

class Director {
    private builder!: Builder;

    public setBuilder(builder: Builder) {
        this.builder = builder;
    }

    public buildMinimalViableProduct(): void {
        this.builder.setPartA();
    }

    public buildFullFeaturedProduct(): void {
        this.builder.setPartA();
        this.builder.setPartB();
        this.builder.setPartC();
    }
}


// Application code

const builder = new ConcreteBuilder();

const director: Director = new Director();

director.setBuilder(builder);

console.log("Building Minimal Product:");
director.buildMinimalViableProduct();
builder.getProduct().listParts();

console.log("Building Full Featured Product:");
director.buildFullFeaturedProduct();
builder.getProduct().listParts();