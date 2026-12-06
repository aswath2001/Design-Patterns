class Singleton {
    private static instance: Singleton | null = null;
    private static value: number;

    private constructor() {

    }

    public static getInstance(): Singleton {
        if (Singleton.instance === null) {
            Singleton.instance = new Singleton();
        }
        return Singleton.instance
    }

    public setValue(value: number) {
        Singleton.value = value;
    }

    public getValue() {
        return Singleton.value;
    }
}

let instance1 = Singleton.getInstance();
let instance2 = Singleton.getInstance();

instance1.setValue(10);

console.log("Instance 1 value: " + instance1.getValue());
console.log("Instance 2 value: " + instance2.getValue());