/**
 * Сортирует массив чисел по возрастанию методом пузырька.
 *
 * @param {number[]} array - Массив чисел для сортировки.
 * @returns {number[]} Отсортированный массив.
 */

const bubbleSort = (array) => {
	for (let i = 0; i < array.length; i++) {
		for (let j = 0; j < array.length - i - 1; j++) {
			if (array[j] > array[j + 1]) {
				[array[j], array[j + 1]] = [array[j + 1], array[j]];
			}
		}
	}

	return array;
};

console.log(bubbleSort([5, 3, 8, 1, 2]));
// [1, 2, 3, 5, 8]
