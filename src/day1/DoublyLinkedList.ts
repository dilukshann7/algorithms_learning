class Node<T> {
    public value: T;
    public next?: Node<T>;
    public prev?: Node<T>;

    constructor(value: T) {
        this.value = value;
    }
}

export default class DoublyLinkedList<T> {
    public length: number;
    private head?: Node<T>;
    private tail?: Node<T>;

    constructor() {
        this.length = 0;
        this.head = undefined;
        this.tail = undefined;
    }

    prepend(item: T): void {
        const node = new Node(item);
        this.length++;

        if (!this.head) {
            this.head = this.tail = node;
            return;
        }

        node.next = this.head;
        this.head.prev = node;
        this.head = node;
    }

    append(item: T): void {
        const node = new Node(item);
        this.length++;

        if (!this.tail) {
            this.head = this.tail = node;
            return;
        }

        node.prev = this.tail;
        this.tail.next = node;
        this.tail = node;
    }

    insertAt(item: T, idx: number): void {
        if (idx < 0 || idx > this.length) {
            throw new Error("Index out of bounds");
        }

        if (idx === 0) return this.prepend(item);
        if (idx === this.length) return this.append(item);

        this.length++;
        const curr = this.getNode(idx)!;
        const node = new Node(item);

        node.next = curr;
        node.prev = curr.prev;

        if (curr.prev) curr.prev.next = node;
        curr.prev = node;
    }

    get(idx: number): T | undefined {
        return this.getNode(idx)?.value;
    }

    remove(item: T): T | undefined {
        let curr = this.head;
        for (let i = 0; curr && i < this.length; i++) {
            if (curr.value === item) {
                return this.removeNode(curr);
            }
            curr = curr.next;
        }
        return undefined;
    }

    removeAt(idx: number): T | undefined {
        const node = this.getNode(idx);
        if (!node) return undefined;
        return this.removeNode(node);
    }

    // Helper: Find the node at a specific index
    private getNode(idx: number): Node<T> | undefined {
        if (idx < 0 || idx >= this.length) return undefined;

        let curr = this.head;
        // Optimization: if index is in the second half, start from tail
        if (idx > this.length / 2) {
            curr = this.tail;
            for (let i = this.length - 1; i > idx && curr; i--) {
                curr = curr.prev;
            }
        } else {
            for (let i = 0; i < idx && curr; i++) {
                curr = curr.next;
            }
        }
        return curr;
    }

    // Helper: General logic for detaching a node
    private removeNode(node: Node<T>): T | undefined {
        this.length--;

        if (this.length === 0) {
            const out = this.head?.value;
            this.head = this.tail = undefined;
            return out;
        }

        if (node.prev) node.prev.next = node.next;
        if (node.next) node.next.prev = node.prev;

        if (node === this.head) this.head = node.next;
        if (node === this.tail) this.tail = node.prev;

        node.prev = node.next = undefined;
        return node.value;
    }
}
