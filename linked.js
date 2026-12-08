/**
 * Представляет узел связанного списка.
 */

class Node {
	/**
	 * Создаёт новый узел.
	 *
	 * @param {*} value - Значение узла.
	 */

	constructor(value) {
		this.value = value;
		this.next = null;
	}
}

/**
 * Реализует односвязный список.
 */

class LinkedList {
	constructor() {
		this.head = null;
	}

	/**
	 * Добавляет новый узел в конец списка.
	 *
	 * @param {*} value - Значение нового узла.
	 * @returns {void}
	 */

	append(value) {
		const newNode = new Node(value);

		if (!this.head) {
			this.head = newNode;
			return;
		}

		let current = this.head;

		while (current.next) {
			current = current.next;
		}

		current.next = newNode;
	}

	/**
	 * Выводит значения всех узлов списка в консоль.
	 *
	 * @returns {void}
	 */
  
	print() {
		let current = this.head;
		const result = [];

		while (current) {
			result.push(current.value);
			current = current.next;
		}

		console.log(result.join(' -> '));
	}
}

const list = new LinkedList();

list.append(10);
list.append(20);
list.append(30);

list.print();
// 10 -> 20 -> 30
