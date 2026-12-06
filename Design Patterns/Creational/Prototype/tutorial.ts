interface UserDetails {
    name: string;
    age: number;
    email: string;
}

interface Prototype {
    clone(): Prototype;
    getUserDetails(): UserDetails;
}

class ConcretePrototype implements Prototype {
    private user: UserDetails;

    public constructor(user: UserDetails) {
        this.user = user;
    }

    public clone(): Prototype {
        const clone = Object.create(this);
        clone.user = { ...this.user };
        return clone;
    }

    public getUserDetails(): UserDetails {
        return this.user;
    }
}

// Application code

let user1 = new ConcretePrototype({
    name: "Aswath",
    age: 25,
    email: "aswath@example.com"
});

let user2 = user1.clone();

console.log("Both instances are same - ", user1 === user2);