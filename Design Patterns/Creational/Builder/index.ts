// Customer onboarding process

interface ICustomer {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
}

class Customer implements ICustomer {
    firstName: string = '';
    lastName: string = '';
    email: string = '';
    phoneNumber: string = '';

    constructor(firstName: string, lastName: string, email: string, phoneNumber: string) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.phoneNumber = phoneNumber;
    }
}

interface ICustomerBuilder {
    setFirstName(firstName: string): ICustomerBuilder;
    setLastName(lastName: string): ICustomerBuilder;
    setEmail(email: string): ICustomerBuilder;
    setPhoneNumber(phoneNumber: string): ICustomerBuilder;
    build(): ICustomer;
}

class CustomerBuilder implements ICustomerBuilder {
    private firstName!: string;
    private lastName!: string;
    private email!: string;
    private phoneNumber!: string;

    constructor() {
        this.reset();
    }

    public reset() {
        this.firstName = "";
        this.lastName = "";
        this.email = "";
        this.phoneNumber = "";
    }

    public setFirstName(firstName: string) {
        this.firstName = firstName;
        return this;
    }

    public setLastName(lastName: string) {
        this.lastName = lastName;
        return this;
    }

    public setEmail(email: string) {
        this.email = email;
        return this;
    }

    public setPhoneNumber(phoneNumber: string) {
        this.phoneNumber = phoneNumber;
        return this;
    }

    public build() {
        const result = new Customer(this.firstName, this.lastName, this.email, this.phoneNumber);
        this.reset();
        return result;
    }
}

class Director {
    private builder: ICustomerBuilder;

    constructor(builder: ICustomerBuilder) {
        this.builder = builder;
    }

    public BuildMinimal(firstName: string, lastName: string, email: string) {
        return this.builder.setFirstName(firstName).setLastName(lastName).setEmail(email).build();
    }

    public BuildFull(firstName: string, lastName: string, email: string, phoneNumber: string) {
        return this.builder.setFirstName(firstName).setLastName(lastName).setEmail(email).setPhoneNumber(phoneNumber).build();
    }
}


// Application code

const customerBuilder = new CustomerBuilder();
const director = new Director(customerBuilder);

const customer1 = director.BuildMinimal("Aswath", "Narayan", "aswathnarayan87@gmail.com");
console.log(customer1);

const customer2 = director.BuildFull("Suresh", "Chitra", "chitrasuresh@gmail.com", "1234567890");
console.log(customer2);