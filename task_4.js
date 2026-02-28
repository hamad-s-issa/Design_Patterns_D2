// Component Interface
class Item {
    getPages() {
        throw new Error("This method must be overwritten!");
    }
}

// Leaf
class Book extends Item {
    constructor(title, pages) {
        super();
        this.title = title;
        this.pages = pages;
    }
    getPages() {
        return this.pages;
    }
}

// Composite
class Box extends Item {
    constructor(name) {
        super();
        this.name = name;
        this.items = [];
    }
    add(item) {
        this.items.push(item);
    }
    getPages() {
        let totalPages = 0;
        for (const item of this.items) {
            totalPages += item.getPages();
        }
        return totalPages;
    }
}

// Usage
const book1 = new Book("Design Patterns", 350);
const book2 = new Book("Clean Code", 400);
const book3 = new Book("JavaScript: The Good Parts", 170);

const smallBox = new Box("Web Dev Books");
smallBox.add(book3);

const bigBox = new Box("Main Box");
bigBox.add(book1);
bigBox.add(book2);
bigBox.add(smallBox); // Nesting a box inside a box

console.log(`Total pages in big box: ${bigBox.getPages()}`); 
console.log("-----------------------------");
console.log("-----------------------------");