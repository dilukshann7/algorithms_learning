class Node<T> {
    public value: T;
    public next?: Node<T>;

    constructor(value: T) {
        this.value = value;
    }
}

export default class SinglyLinkedList<T> {
    public length: number;
    private head?: Node<T>;
    private tail?: Node<T>;

    constructor() {
        this.head = undefined;
        this.tail = undefined;
        this.length = 0;
    }

    prepend(item: T): void {
        const node = new Node(item);
        this.length++;

        if (!this.head) {
            this.head = this.tail = node;
            return;
        }

        node.next = this.head;
        this.head = node;
    }

    append(item: T): void {
        const node = new Node(item);
        this.length++;

        if (!this.tail) {
            this.head = this.tail = node;
            return;
        }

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
        const prev = this.getNodeAt(idx - 1);
        const node = new Node(item);

        node.next = prev?.next;
        if (prev) prev.next = node;
    }

    get(idx: number): T | undefined {
        return this.getNodeAt(idx)?.value;
    }

    removeAt(idx: number): T | undefined {
        const node = this.getNodeAt(idx);
        if (!node) return undefined;

        return this.removeNode(node, idx);
    }

    remove(item: T): T | undefined {
        let curr = this.head;
        let idx = 0;

        while (curr) {
            if (curr.value === item) {
                return this.removeNode(curr, idx);
            }
            curr = curr.next;
            idx++;
        }

        return undefined;
    }

    // Helper to traverse to a specific position
    private getNodeAt(idx: number): Node<T> | undefined {
        if (idx < 0 || idx >= this.length) return undefined;

        let curr = this.head;
        for (let i = 0; i < idx && curr; i++) {
            curr = curr.next;
        }
        return curr;
    }

    // Helper to handle the actual pointer swapping during removal
    private removeNode(node: Node<T>, idx: number): T | undefined {
        this.length--;

        if (this.length === 0) {
            const out = this.head?.value;
            this.head = this.tail = undefined;
            return out;
        }

        if (idx === 0) {
            this.head = this.head?.next;
            return node.value;
        }

        const prev = this.getNodeAt(idx - 1);
        if (prev) prev.next = node.next;

        if (idx === this.length) {
            this.tail = prev;
        }

        return node.value;
    }
}
