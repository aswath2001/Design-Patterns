// GUI App : User can create Circle and Rectangle

interface ShapeProperties {
    color: string;
    x: number;
    y: number;
}

abstract class Shape {
    properties: ShapeProperties

    public constructor(properties: ShapeProperties) {
        this.properties = properties;
    }

    public abstract clone(): Shape;
}

class Rectangle extends Shape {
    width: number;
    height: number;

    public constructor({ width, height, properties }: { width: number, height: number, properties: ShapeProperties }) {
        super(properties);
        this.width = width;
        this.height = height;
    }

    public clone(): Shape {
        let clonedProperties: ShapeProperties = {
            color: this.properties.color,
            x: this.properties.x,
            y: this.properties.y
        }

        return new Rectangle({ width: this.width, height: this.height, properties: clonedProperties });
    }
}

class Circle extends Shape {
    radius: number;

    public constructor({ radius, properties }: { radius: number, properties: ShapeProperties }) {
        super(properties);
        this.radius = radius;
    }

    public clone(): Shape {
        let clonedProperties: ShapeProperties = {
            color: this.properties.color,
            x: this.properties.x,
            y: this.properties.y
        }

        return new Circle({ radius: this.radius, properties: clonedProperties });
    }
}

// Application code

let redRectange: Shape = new Rectangle({
    width: 100,
    height: 200,
    properties: {
        color: "red",
        x: 10,
        y: 20
    }
})

let anotherRectange = redRectange.clone();
anotherRectange.properties.color = "blue";

console.log("Red Rectange : ", redRectange);
console.log("Blue Rectange : ", anotherRectange);

